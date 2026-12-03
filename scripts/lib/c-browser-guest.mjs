import {Fd, Inode} from './vendor/browser_wasi_shim/fd.js';
import {File, OpenFile} from './vendor/browser_wasi_shim/fs_mem.js';
import WASI from './vendor/browser_wasi_shim/wasi.js';
import {boundedOutput, memoryLimit} from './c-browser-contract.mjs';
import {readCInput} from './c-browser-input.mjs';
import {createCVfs} from './c-browser-vfs.mjs';

const permitted = new Set(['args_get', 'args_sizes_get', 'clock_time_get', 'environ_get', 'environ_sizes_get',
  'fd_close', 'fd_fdstat_get', 'fd_fdstat_set_flags', 'fd_filestat_get', 'fd_prestat_get', 'fd_prestat_dir_name', 'fd_read', 'fd_seek',
  'fd_write', 'path_open', 'proc_exit', 'random_get']);
const fileImports = new Set(['fd_tell', 'fd_filestat_set_size', 'fd_sync', 'fd_datasync',
  'path_filestat_get', 'path_rename', 'path_unlink_file', 'path_remove_directory']);

// Todos los descriptores se crean de nuevo en memoria por ejecución.
function run(guest, value, files) {
  const start = performance.now();
  const output = boundedOutput();
  class Output extends Fd {
    constructor(channel) {
      super();
      this.channel = channel;
    }
    fd_write(data) {
      output.write(this.channel, data);
      return {ret: 0, nwritten: data.byteLength};
    }
  }
  try {
    Inode.next_ino = 1n;
    const {stdin = '', args = []} = readCInput(value);
    const encoder = new TextEncoder();
    const argv = ['main.wasm', ...args];
    const descriptors = [new OpenFile(new File(encoder.encode(stdin), {readonly: true})), new Output('stdout'), new Output('stderr')];
    const vfs = files !== undefined ? createCVfs(files, descriptors) : undefined;
    if (vfs) descriptors.push(vfs.root);
    const wasi = new WASI(argv, [], descriptors, {debug: false});
    vfs?.install(wasi);
    // El shim escribe los argumentos en UTF-8, pero calcula su tamaño en UTF-16.
    wasi.wasiImport.args_sizes_get = (argc, size) => {
      const memory = new DataView(wasi.inst.exports.memory.buffer);
      memory.setUint32(argc, argv.length, true);
      memory.setUint32(size, argv.reduce((bytes, arg) => bytes + encoder.encode(arg).length + 1, 0), true);
      return 0;
    };
    const imports = Object.create(null);
    for (const {module, name, kind} of WebAssembly.Module.imports(guest)) {
      if (module !== 'wasi_snapshot_preview1' || kind !== 'function'
        || !(permitted.has(name) || (vfs && fileImports.has(name)))) {
        throw new Error('Importación WASI fuera del perfil: ' + module + '.' + name);
      }
      imports[name] = wasi.wasiImport[name];
    }
    const instance = new WebAssembly.Instance(guest, {wasi_snapshot_preview1: imports});
    self.postMessage({phase: 'executing'});
    const exit = wasi.start(instance);
    const memoryBytes = instance.exports.memory.buffer.byteLength;
    if (memoryBytes > memoryLimit) throw new Error('Memoria del programa excedida');
    return {...output.read(), phase: 'execution', exit, execMs: performance.now() - start, memoryBytes,
      ...(vfs && {files: vfs.changes()})};
  } catch (error) {
    return {...output.read(), phase: 'execution', exit: null, error: error.message, execMs: performance.now() - start};
  }
}

self.onmessage = ({data}) => {
  if (data.action === 'execute') self.postMessage(run(data.guest, data.input, data.files));
};
self.postMessage({phase: 'ready'});
