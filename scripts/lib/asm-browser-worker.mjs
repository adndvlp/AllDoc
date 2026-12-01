// URLs de los módulos suministradas por el frame antes de crear este Worker.
import createBlink from 'probe:blink';
import {createEngine, limits} from 'probe:engine';

let assets;
let prepared;
let busy = false;
let blockedCalls = 0;
function denyNetwork() {
  blockedCalls++;
  throw new Error('Red deshabilitada en el Worker de ASM');
}
for (const name of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'WebTransport', 'importScripts']) {
  Object.defineProperty(globalThis, name, {value: denyNetwork, writable: false, configurable: false});
}

function newEngine() {
  const {wasm, nasm, ld} = assets;
  return createEngine(createBlink, wasm, new Uint8Array(nasm), new Uint8Array(ld));
}

self.addEventListener('message', async ({data}) => {
  if (busy || !Number.isSafeInteger(data?.id)) return;
  const {id, type, source, steps, wasm, nasm, ld} = data;
  busy = true;
  try {
    let engine;
    let result;
    if (type === 'prepare' && !assets && [wasm, nasm, ld].every(bytes => bytes instanceof ArrayBuffer)) {
      assets = {wasm, nasm, ld};
      prepared = engine = await newEngine();
      result = {initMs: engine.initMs, deniesMemoryGrowth: engine.deniesMemoryGrowth()};
    } else if (assets && type === 'execute' && [0, 2].includes(steps)
        && typeof source === 'string' && source.length <= limits.sourceBytes) {
      engine = prepared ?? await newEngine();
      prepared = undefined;
      result = await engine.execute(source, steps, phase => {
        if (data.reportPhases === true) postMessage({id, phase});
      });
    } else if (assets && type === 'versions') {
      engine = await newEngine();
      result = await engine.versions();
    } else {
      throw new Error('Mensaje inválido para el Worker de ASM');
    }
    postMessage({id, result, peakLinearBytes: engine.peakLinearBytes(), scratch: engine.scratch(), blockedCalls, notices: engine.notices()});
  } catch (error) {
    postMessage({id, error: String(error?.message ?? error).slice(0, 384)});
  } finally {
    busy = false;
  }
});
