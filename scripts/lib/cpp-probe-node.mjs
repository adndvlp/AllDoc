import {readFile} from 'node:fs/promises';
import {Worker} from 'node:worker_threads';

// Ejecuta los mismos módulos Worker y binarios Wasm sin Chromium ni puertos.
export function useNodeWorkers(base, requests) {
  const original = {Worker: globalThis.Worker, fetch: globalThis.fetch};
  let offline = false;
  globalThis.fetch = async url => {
    if (!(url instanceof URL) || url.protocol !== 'file:' || !url.href.startsWith(base.href)) {
      throw new Error('Recurso del prototipo fuera del directorio');
    }
    requests.push(url.pathname.split('/').at(-1));
    if (offline) throw new Error('La preparación quedó sin red');
    return new Response(await readFile(url));
  };
  globalThis.Worker = class {
    constructor(url) {
      this.worker = new Worker(`
        import {parentPort, workerData} from 'node:worker_threads';
        globalThis.self = {postMessage: message => parentPort.postMessage(message)};
        await import(workerData);
        parentPort.on('message', data => self.onmessage({data}));
      `, {eval: true, workerData: url.href});
      this.worker.on('message', data => this.onmessage?.({data}));
      this.worker.on('error', error => this.onerror?.({message: error.message, preventDefault() {}}));
    }
    postMessage(message) {this.worker.postMessage(message);}
    terminate() {this.worker.terminate();}
  };
  return {
    offline() {offline = true;},
    close() {Object.assign(globalThis, original);},
  };
}
