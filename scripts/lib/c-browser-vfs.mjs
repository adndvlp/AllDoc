import {Fd} from './vendor/browser_wasi_shim/fd.js';
import {File, OpenFile} from './vendor/browser_wasi_shim/fs_mem.js';
import * as wasi from './vendor/browser_wasi_shim/wasi_defs.js';
import {cFileBytesLimit, cFileCountLimit, cFilePath, cFilePathLimit, isCFileSeed} from './c-browser-files.mjs';

const writeRight = BigInt(wasi.RIGHTS_FD_WRITE);
const readRight = BigInt(wasi.RIGHTS_FD_READ);
const byteLimit = BigInt(cFileBytesLimit);
const fileRights = BigInt(wasi.RIGHTS_FD_READ | wasi.RIGHTS_FD_WRITE | wasi.RIGHTS_FD_SEEK | wasi.RIGHTS_FD_TELL
  | wasi.RIGHTS_FD_FDSTAT_SET_FLAGS | wasi.RIGHTS_FD_FILESTAT_GET | wasi.RIGHTS_FD_FILESTAT_SET_SIZE
  | wasi.RIGHTS_FD_SYNC | wasi.RIGHTS_FD_DATASYNC);
const directoryRights = BigInt(wasi.RIGHTS_PATH_OPEN | wasi.RIGHTS_PATH_CREATE_FILE | wasi.RIGHTS_PATH_FILESTAT_GET
  | wasi.RIGHTS_PATH_UNLINK_FILE | wasi.RIGHTS_PATH_RENAME_SOURCE | wasi.RIGHTS_PATH_RENAME_TARGET);

class VirtualFile extends OpenFile {
  constructor(file, rights, flags, canResize) {
    super(file);
    this.rights = rights;
    this.flags = flags;
    this.canResize = canResize;
  }
  fd_fdstat_get() {
    const fdstat = new wasi.Fdstat(wasi.FILETYPE_REGULAR_FILE, this.flags);
    fdstat.fs_rights_base = this.rights;
    return {ret: wasi.ERRNO_SUCCESS, fdstat};
  }
  fd_fdstat_set_flags(flags) {
    this.flags = flags;
    return wasi.ERRNO_SUCCESS;
  }
  fd_tell() {
    return {ret: wasi.ERRNO_SUCCESS, offset: this.file_pos};
  }
  fd_read(size) {
    return (this.rights & readRight) ? super.fd_read(size) : {ret: wasi.ERRNO_BADF, data: null};
  }
  fd_pread(size, offset) {
    if (!(this.rights & readRight)) return {ret: wasi.ERRNO_BADF, data: null};
    if (offset < 0n) return {ret: wasi.ERRNO_INVAL, data: null};
    return super.fd_pread(size, offset);
  }
  fd_write(data) {
    if (!(this.rights & writeRight)) return {ret: wasi.ERRNO_BADF, nwritten: 0};
    if (this.flags & wasi.FDFLAGS_APPEND) this.file_pos = this.file.size;
    if (!this.canResize(this.file, this.file_pos + BigInt(data.byteLength))) return {ret: wasi.ERRNO_NOSPC, nwritten: 0};
    return super.fd_write(data);
  }
  fd_pwrite(data, offset) {
    if (!(this.rights & writeRight)) return {ret: wasi.ERRNO_BADF, nwritten: 0};
    if (offset < 0n) return {ret: wasi.ERRNO_INVAL, nwritten: 0};
    if (!this.canResize(this.file, offset + BigInt(data.byteLength))) return {ret: wasi.ERRNO_NOSPC, nwritten: 0};
    return super.fd_pwrite(data, offset);
  }
  fd_filestat_set_size(size) {
    if (!(this.rights & writeRight)) return wasi.ERRNO_BADF;
    return this.canResize(this.file, size) ? super.fd_filestat_set_size(size) : wasi.ERRNO_NOSPC;
  }
}

export function createCVfs(seed, descriptors, {preopen = '.'} = {}) {
  if (!isCFileSeed(seed)) throw new Error('Datos de C inválidos');
  const originals = new Map(seed.map(({path, bytes}) => [path, bytes]));
  const files = new Map(seed.map(({path, bytes}) => [path, new File(bytes)]));
  const directories = new Set(['']);
  const parent = path => path.slice(0, Math.max(0, path.lastIndexOf('/')));
  for (const path of files.keys()) {
    for (let directory = parent(path); directory; directory = parent(directory)) directories.add(directory);
  }
  // Un archivo renombrado o borrado puede seguir vivo mientras exista un descriptor.
  const liveFiles = () => new Set([...files.values(), ...descriptors.flatMap(fd => fd instanceof VirtualFile ? [fd.file] : [])]);
  const canResize = (file, end) => {
    if (end < 0n || end > byteLimit) return false;
    if (end <= file.size) return true;
    let used = end - file.size;
    for (const entry of liveFiles()) used += entry.size;
    return used <= byteLimit;
  };

  const root = new class extends Fd {
    fd_prestat_get() {
      return {ret: wasi.ERRNO_SUCCESS, prestat: wasi.Prestat.dir(preopen)};
    }
    fd_fdstat_get() {
      const fdstat = new wasi.Fdstat(wasi.FILETYPE_DIRECTORY, 0);
      fdstat.fs_rights_base = directoryRights;
      fdstat.fs_rights_inherited = fileRights;
      return {ret: wasi.ERRNO_SUCCESS, fdstat};
    }
    path_filestat_get(_flags, raw) {
      const path = cFilePath(raw);
      if (raw === '.' || raw === './' || (path !== null && directories.has(path))) {
        return {ret: wasi.ERRNO_SUCCESS, filestat: new wasi.Filestat(0n, wasi.FILETYPE_DIRECTORY, 0n)};
      }
      if (path === null) return {ret: wasi.ERRNO_NOTCAPABLE, filestat: null};
      const file = files.get(path);
      return file ? {ret: wasi.ERRNO_SUCCESS, filestat: file.stat()} : {ret: wasi.ERRNO_NOENT, filestat: null};
    }
    path_open(_flags, raw, oflags, rights, _inherited, flags) {
      const deny = ret => ({ret, fd_obj: null});
      const path = cFilePath(raw);
      if (path === null) return deny(wasi.ERRNO_NOTCAPABLE);
      if (directories.has(path)) return deny(wasi.ERRNO_ISDIR);
      if (raw.endsWith('/') || (oflags & wasi.OFLAGS_DIRECTORY)) return deny(wasi.ERRNO_NOTDIR);
      if (!directories.has(parent(path))) return deny(wasi.ERRNO_NOENT);
      if (descriptors.filter(Boolean).length >= 64) return deny(wasi.ERRNO_MFILE);
      if ((oflags & wasi.OFLAGS_TRUNC) && !(rights & writeRight)) return deny(wasi.ERRNO_PERM);

      let file = files.get(path);
      if (file) {
        if ((oflags & wasi.OFLAGS_CREAT) && (oflags & wasi.OFLAGS_EXCL)) return deny(wasi.ERRNO_EXIST);
        if (oflags & wasi.OFLAGS_TRUNC) file.data = new Uint8Array();
      } else {
        if (!(oflags & wasi.OFLAGS_CREAT)) return deny(wasi.ERRNO_NOENT);
        if (liveFiles().size >= cFileCountLimit) return deny(wasi.ERRNO_NOSPC);
        file = new File(new Uint8Array());
        files.set(path, file);
      }
      return {ret: wasi.ERRNO_SUCCESS, fd_obj: new VirtualFile(file, rights, flags, canResize)};
    }
    path_unlink_file(raw) {
      const path = cFilePath(raw);
      if (path === null) return wasi.ERRNO_NOTCAPABLE;
      if (raw.endsWith('/')) return wasi.ERRNO_NOTDIR;
      if (directories.has(path)) return wasi.ERRNO_ISDIR;
      return files.delete(path) ? wasi.ERRNO_SUCCESS : wasi.ERRNO_NOENT;
    }
  };

  function rename(oldRaw, newRaw) {
    const oldPath = cFilePath(oldRaw);
    const newPath = cFilePath(newRaw);
    if (oldPath === null || newPath === null) return wasi.ERRNO_NOTCAPABLE;
    if (oldRaw.endsWith('/') || newRaw.endsWith('/')) return wasi.ERRNO_NOTDIR;
    if (directories.has(oldPath) || directories.has(newPath)) return wasi.ERRNO_ISDIR;
    const file = files.get(oldPath);
    if (!file || !directories.has(parent(newPath))) return wasi.ERRNO_NOENT;
    if (oldPath !== newPath) {
      files.set(newPath, file);
      files.delete(oldPath);
    }
    return wasi.ERRNO_SUCCESS;
  }

  return {
    root,
    install(host) {
      const resize = host.wasiImport.fd_filestat_set_size;
      host.wasiImport.fd_filestat_set_size = (fd, size) => descriptors[fd] instanceof VirtualFile
        ? resize(fd, size) : wasi.ERRNO_BADF;
      const decoder = new TextDecoder('utf-8', {fatal: true});
      host.wasiImport.path_rename = (fromFd, fromPtr, fromLength, toFd, toPtr, toLength) => {
        if (descriptors[fromFd] !== root || descriptors[toFd] !== root) return wasi.ERRNO_BADF;
        const memory = new Uint8Array(host.inst.exports.memory.buffer);
        const read = (pointer, length) => {
          const start = pointer >>> 0;
          if (length < 1 || length > cFilePathLimit * 4 || start > memory.length - length) throw new Error('Ruta inválida');
          return decoder.decode(memory.subarray(start, start + length));
        };
        try {return rename(read(fromPtr, fromLength), read(toPtr, toLength));}
        catch {return wasi.ERRNO_INVAL;}
      };
    },
    changes() {
      const changed = [];
      for (const [path, {data}] of files) {
        const previous = originals.get(path);
        if (!previous || data.length !== previous.length || data.some((byte, index) => byte !== previous[index])) {
          changed.push({path, bytes: new Uint8Array(data)});
        }
      }
      for (const path of originals.keys()) if (!files.has(path)) changed.push({path, bytes: null});
      return changed.sort((left, right) => left.path < right.path ? -1 : left.path > right.path ? 1 : 0);
    },
  };
}
