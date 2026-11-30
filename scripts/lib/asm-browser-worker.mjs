// URLs de los módulos suministradas por el frame antes de crear este Worker.
import createBlink from 'probe:blink';
import {createEngine, limits} from 'probe:engine';

let engine;
let busy = false;
let blockedCalls = 0;
function denyNetwork() {
  blockedCalls++;
  throw new Error('Red deshabilitada en el Worker de ASM');
}
for (const name of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'WebTransport', 'importScripts']) {
  Object.defineProperty(globalThis, name, {value: denyNetwork, writable: false, configurable: false});
}

self.addEventListener('message', async ({data}) => {
  if (busy || !Number.isSafeInteger(data?.id)) return;
  const {id, type, source, steps, wasm, nasm, ld} = data;
  busy = true;
  try {
    let result;
    if (type === 'prepare' && !engine && [wasm, nasm, ld].every(bytes => bytes instanceof ArrayBuffer)) {
      engine = await createEngine(createBlink, wasm, new Uint8Array(nasm), new Uint8Array(ld));
      result = {initMs: engine.initMs};
    } else if (engine && type === 'execute' && [0, 2].includes(steps)
        && typeof source === 'string' && source.length <= limits.sourceBytes) {
      result = await engine.execute(source, steps);
    } else if (engine && type === 'versions') {
      result = await engine.versions();
    } else {
      throw new Error('Mensaje inválido para el Worker de ASM');
    }
    postMessage({id, result, peakLinearBytes: engine.peakLinearBytes(), blockedCalls, notices: engine.notices()});
  } catch (error) {
    postMessage({id, error: String(error?.message ?? error).slice(0, 384)});
  } finally {
    busy = false;
  }
});
