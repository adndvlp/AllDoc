import {Fd} from './vendor/browser_wasi_shim/fd.js';
import {File, OpenFile} from './vendor/browser_wasi_shim/fs_mem.js';
import WASI from './vendor/browser_wasi_shim/wasi.js';
import {boundedOutput, memoryLimit} from './c-browser-contract.mjs';

const permitted = new Set(['args_get', 'args_sizes_get', 'clock_time_get', 'environ_get', 'environ_sizes_get',
  'fd_close', 'fd_fdstat_get', 'fd_fdstat_set_flags', 'fd_filestat_get', 'fd_prestat_get', 'fd_prestat_dir_name', 'fd_read', 'fd_seek',
  'fd_write', 'path_open', 'proc_exit', 'random_get']);

// Sin preopen directory y con stdin finito. Todos los descriptores son memoria del Worker.
function run(guest) {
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
    const descriptors = [new OpenFile(new File(new Uint8Array(0))), new Output('stdout'), new Output('stderr')];
    const wasi = new WASI(['main.wasm'], [], descriptors, {debug: false});
    const imports = Object.create(null);
    for (const {module, name, kind} of WebAssembly.Module.imports(guest)) {
      if (module !== 'wasi_snapshot_preview1' || kind !== 'function' || !permitted.has(name)) {
        throw new Error('Importación WASI fuera del perfil: ' + module + '.' + name);
      }
      imports[name] = wasi.wasiImport[name];
    }
    const instance = new WebAssembly.Instance(guest, {wasi_snapshot_preview1: imports});
    self.postMessage({phase: 'executing'});
    const exit = wasi.start(instance);
    const memoryBytes = instance.exports.memory.buffer.byteLength;
    if (memoryBytes > memoryLimit) throw new Error('Memoria del programa excedida');
    return {...output.read(), phase: 'execution', exit, execMs: performance.now() - start, memoryBytes};
  } catch (error) {
    return {...output.read(), phase: 'execution', exit: null, error: error.message, execMs: performance.now() - start};
  }
}

self.onmessage = ({data}) => {
  if (data.action === 'execute') self.postMessage(run(data.guest));
};
self.postMessage({phase: 'ready'});
