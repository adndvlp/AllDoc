import {ConsoleStdout, Directory, File, OpenFile, PreopenDirectory} from './vendor/browser_wasi_shim/fs_mem.js';
import WASI from './vendor/browser_wasi_shim/wasi.js';
import {ERRNO_NOSPC, ERRNO_NOTCAPABLE, OFLAGS_CREAT} from './vendor/browser_wasi_shim/wasi_defs.js';
import {goOutput, objectLimit} from './go-browser-contract.mjs';
import {readCInput} from './c-browser-input.mjs';
import {createCVfs} from './c-browser-vfs.mjs';

const baseImports = new Set(['args_get', 'args_sizes_get', 'environ_get', 'environ_sizes_get', 'clock_time_get',
  'clock_res_get', 'poll_oneoff', 'sched_yield', 'proc_exit', 'random_get', 'fd_close', 'fd_fdstat_get', 'fd_fdstat_set_flags',
  'fd_filestat_get', 'fd_read', 'fd_write', 'fd_seek', 'fd_prestat_get', 'fd_prestat_dir_name']);
const fileImports = new Set(['fd_pread', 'fd_pwrite', 'fd_tell', 'fd_filestat_set_size', 'fd_sync', 'fd_datasync',
  'fd_readdir', 'path_open', 'path_filestat_get', 'path_readlink', 'path_unlink_file', 'path_create_directory',
  'path_remove_directory', 'path_rename', 'path_filestat_set_times', 'fd_filestat_set_times']);
const unavailable = new Set(['sock_accept', 'sock_recv', 'sock_send', 'sock_shutdown', 'path_open', 'path_filestat_get',
  'path_unlink_file', 'path_create_directory', 'path_remove_directory', 'path_rename', 'path_readlink']);

class OutputFile extends File {
  constructor() { super(new Uint8Array()); }

  path_open(...args) {
    const opened = super.path_open(...args);
    const fd = opened.fd_obj;
    if (!fd) return opened;
    const limit = BigInt(objectLimit);
    const write = fd.fd_write.bind(fd);
    const writeAt = fd.fd_pwrite.bind(fd);
    const resize = fd.fd_filestat_set_size.bind(fd);
    const rejected = {ret: ERRNO_NOSPC, nwritten: 0};
    fd.fd_write = data => fd.file_pos + BigInt(data.length) > limit ? rejected : write(data);
    fd.fd_pwrite = (data, at) => at < 0n || at + BigInt(data.length) > limit ? rejected : writeAt(data, at);
    fd.fd_filestat_set_size = amount => amount < 0n || amount > limit ? ERRNO_NOSPC : resize(amount);
    return opened;
  }
}

function filesystem(files, output) {
  const contents = new Map();
  const writable = output && new OutputFile();
  for (const [path, bytes] of files) {
    const parts = path.split('/');
    if (!parts.every(part => /^[a-z][\w.-]*$/.test(part))) throw new Error('Ruta del compilador Go inválida');
    const name = parts.pop();
    let target = contents;
    for (const part of parts) {
      if (!target.has(part)) target.set(part, new Directory(new Map()));
      target = target.get(part).contents;
    }
    target.set(name, new File(bytes, {readonly: true}));
  }
  if (writable) contents.set(output, writable);
  const root = new PreopenDirectory('/', contents);
  const open = root.path_open.bind(root);
  const outPath = path => Boolean(writable) && (path === output || path === './' + output);
  root.path_open = (flags, path, oflags, ...args) => (oflags & OFLAGS_CREAT) && !outPath(path)
    ? {ret: ERRNO_NOTCAPABLE, fd_obj: null} : open(flags, path, oflags, ...args);
  root.path_unlink_file = path => {
    if (!outPath(path)) return ERRNO_NOTCAPABLE;
    writable.data = new Uint8Array();
    return 0;
  };
  root.path_create_directory = () => ERRNO_NOTCAPABLE;
  root.path_remove_directory = () => ERRNO_NOTCAPABLE;
  return {root, writable};
}

export function runGoWasi(module, {args, files, output, stage, execution}) {
  const started = performance.now();
  const streams = goOutput();
  const encoder = new TextEncoder();
  const input = stage === 'execute' ? readCInput(execution?.input ?? {}) : {};
  const argv = [...args, ...(input.args ?? [])];
  const descriptors = [new OpenFile(new File(encoder.encode(input.stdin ?? ''), {readonly: true})),
    new ConsoleStdout(bytes => streams.write('stdout', bytes)), new ConsoleStdout(bytes => streams.write('stderr', bytes))];
  const scratch = files && filesystem(files, output);
  const guestFiles = stage === 'execute' && execution?.files !== undefined
    ? createCVfs(execution.files, descriptors, {preopen: '/'}) : undefined;
  const root = scratch?.root ?? guestFiles?.root;
  if (root) descriptors.push(root);
  const env = ['GOMAXPROCS=1', 'GOGC=70', 'PWD=/', 'GOROOT=/', 'GOOS=wasip1', 'GOARCH=wasm'];
  if (stage === 'link') env.push('GOMEMLIMIT=96MiB');
  if (stage === 'execute') env.push('GOMEMLIMIT=20MiB');
  const wasi = new WASI(argv, env, descriptors, {debug: false});
  guestFiles?.install(wasi);
  if (input.args !== undefined) {
    // El shim copia UTF-8, pero su cálculo del tamaño usa unidades UTF-16.
    const bytes = argv.reduce((total, arg) => total + encoder.encode(arg).length + 1, 0);
    wasi.wasiImport.args_sizes_get = (argc, size) => {
      const memory = new DataView(wasi.inst.exports.memory.buffer);
      memory.setUint32(argc, argv.length, true);
      memory.setUint32(size, bytes, true);
      return 0;
    };
  }
  const counted = new Set();
  const imports = Object.create(null);
  for (const {module: namespace, name, kind} of WebAssembly.Module.imports(module)) {
    if (namespace !== 'wasi_snapshot_preview1' || kind !== 'function') throw new Error('Importación ajena a WASI: ' + namespace);
    if (baseImports.has(name) || (root && fileImports.has(name))) {
      if (typeof wasi.wasiImport[name] !== 'function') throw new Error('Función WASI indisponible: ' + name);
      imports[name] = (...args) => {counted.add(name); return wasi.wasiImport[name](...args);};
    } else if (unavailable.has(name) || fileImports.has(name)) {
      imports[name] = () => {counted.add(name); return ERRNO_NOTCAPABLE;};
    } else throw new Error('Importación WASI fuera de la prueba: ' + name);
  }
  const instance = new WebAssembly.Instance(module, {wasi_snapshot_preview1: imports});
  let exit = null;
  let trap;
  try {exit = wasi.start(instance);}
  catch (error) {trap = error instanceof Error ? error.message : String(error);}
  const memoryBytes = instance.exports.memory.buffer.byteLength;
  return {...streams.read(), exit, trap, memoryBytes, ms: performance.now() - started, usedImports: [...counted].sort(),
    ...(exit === 0 && scratch?.writable && {artifact: scratch.writable.data}),
    ...(exit === 0 && guestFiles && {files: guestFiles.changes()})};
}
