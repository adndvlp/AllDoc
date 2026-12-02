import {readAsset, validateSource} from './c-browser-contract.mjs';

function openWorker(path, ping = false) {
  const worker = new Worker(path, {type: 'module'});
  let active;
  function stop(phase) {
    worker.terminate();
    active?.finish({phase});
  }
  function exchange(message, timeout, onExecuting) {
    if (active) throw new Error('Worker ocupado');
    return new Promise(resolve => {
      let timer;
      function setTimeoutFor(ms) {
        clearTimeout(timer);
        timer = setTimeout(() => stop('timeout'), ms);
      }
      active = {finish(result) {
        clearTimeout(timer);
        active = null;
        resolve(result);
      }, setTimeoutFor, onExecuting};
      setTimeoutFor(timeout);
      if (message) worker.postMessage(message);
    });
  }
  worker.onmessage = ({data}) => {
    if (data.phase === 'executing') {
      active?.onExecuting?.();
      active?.setTimeoutFor(2000);
    } else active?.finish(data);
  };
  worker.onerror = event => {
    active?.finish({phase: 'infrastructure', error: event.message});
  };
  return {stop, exchange, ready: ping ? exchange(null, 10_000) : null};
}

let compiler;
let guests;
let guest;
let pending;
let phase;

async function prepare() {
  const start = performance.now();
  const response = await fetch('manifest.json', {signal: AbortSignal.timeout(60_000)});
  if (!response.ok) throw new Error('HTTP ' + response.status + ' al preparar C');
  const manifest = await response.json();
  const assets = manifest.assets;
  if (manifest.standard !== 'c17' || assets.map(asset => asset.name).join(',') !== 'clang,lld,sysroot') {
    throw new Error('Manifiesto de C incompatible');
  }
  const bytes = {};
  const fetchPart = path => fetch(path, {credentials: 'omit', signal: AbortSignal.timeout(60_000)});
  for (const asset of assets) {
    const source = await readAsset(asset, fetchPart);
    bytes[asset.name] = asset.name === 'sysroot' ? source : await WebAssembly.compile(source);
  }
  compiler = openWorker('c-browser-compiler.mjs');
  guests = [openWorker('c-browser-guest.mjs', true)];
  const results = await Promise.all([compiler.exchange({action: 'prepare', ...bytes}, 15_000), ...guests.map(item => item.ready)]);
  for (const result of results) {
    if (result.phase !== 'ready') throw new Error(result.error ?? result.phase);
  }
  if (results[0].version !== manifest.clang) throw new Error('Versión observada de Clang incompatible: ' + results[0].version);
  return performance.now() - start;
}

async function execute(source) {
  validateSource(source);
  phase = 'compiling';
  const {guest: wasm, ...compiled} = await compiler.exchange({action: 'compile', source}, 15_000);
  if (!wasm) return compiled;
  guest = guests[0];
  const result = await guest.exchange({action: 'execute', guest: wasm}, 4000, () => {phase = 'executing';});
  if (result.phase === 'timeout' || result.phase === 'cancelled') guests.shift();
  guest = null;
  phase = result.phase;
  return {...compiled, ...result};
}

const input = document.querySelector('textarea');
const output = document.querySelector('output');
document.querySelector('button').addEventListener('click', () => {
  if (phase === 'compiling' || phase === 'executing') return;
  pending = execute(input.value).catch(error => ({phase: 'infrastructure', error: error.message})).then(result => {
    phase = result.phase;
    output.textContent = result.stdout ?? result.error ?? result.diagnostic?.stderr ?? '';
    return result;
  });
});

globalThis.cProbe = {prepare, result: () => pending, phase: () => phase,
  async reserveGuest() {
    const next = openWorker('c-browser-guest.mjs', true);
    const answer = await next.ready;
    if (answer.phase !== 'ready') throw new Error(answer.error ?? answer.phase);
    guests.push(next);
  },
  stop() {guest?.stop('cancelled');}};
