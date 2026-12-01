const editor = document.querySelector('textarea');
const run = document.querySelector('#run');
const stop = document.querySelector('#stop');
const output = document.querySelector('output');
const urls = [];
let worker, assets, pending, nextId = 0;

function replaceWorker() {
  worker?.terminate();
  worker = undefined;
}

function finish(reply) {
  if (!pending) return;
  const {resolve, timer} = pending;
  pending = undefined;
  clearTimeout(timer);
  resolve(reply);
}

function send(type, payload, timeout) {
  if (!worker || pending) throw new Error('Worker ARM sin preparar u ocupado');
  const id = ++nextId;
  return new Promise(resolve => {
    const timer = setTimeout(() => {
      replaceWorker();
      finish({outcome: {kind: 'timeout'}});
    }, timeout);
    pending = {id, resolve, timer};
    worker.postMessage({type, id, ...payload});
  });
}

function moduleUrl(source) {
  const url = URL.createObjectURL(new Blob([source], {type: 'text/javascript'}));
  urls.push(url);
  return JSON.stringify(url);
}

async function asset(name, read) {
  const response = await fetch('/' + name);
  if (!response.ok) throw new Error(`No se pudo cargar ${name} (${response.status})`);
  return response[read]();
}

async function startWorker() {
  const {workerUrl, ...payload} = assets;
  worker = new Worker(workerUrl, {type: 'module'});
  worker.onmessage = ({data}) => {
    if (pending?.id !== data.id) return;
    if (data.phase === 'cpu') {
      if (probe.cancelOnCpu) stop.click();
      return;
    }
    finish(data);
  };
  worker.onerror = event => {
    replaceWorker();
    finish({error: event.message || 'Error del Worker ARM'});
  };
  const result = await send('prepare', payload, 5_000);
  if (!result.outcome?.gas) throw new Error(result.error || 'GNU as no pudo iniciarse');
  return result;
}

const probe = {
  cancelOnCpu: false,
  last: null,
  ready: null,
};
globalThis.armProbe = probe;
document.querySelector('#prepare').onclick = event => {
  event.currentTarget.disabled = true;
  probe.ready = (async () => {
    const start = performance.now();
    const [blinkWasm, asElf, unicornWasm, blink, cpu, engine, limits, contract, loader] = await Promise.all([
      ...['blinkenlib.wasm', 'as.elf', 'unicorn.wasm'].map(name => asset(name, 'arrayBuffer')),
      ...['blinkenlib.mjs', 'unicorn.mjs', 'engine.mjs', 'limits.mjs', 'contract.mjs', 'worker.mjs'].map(name => asset(name, 'text')),
    ]);
    const downloadMs = performance.now() - start;
    const modules = {
      blink: moduleUrl(blink),
      cpu: moduleUrl(cpu),
      engine: moduleUrl(engine.replace("'./asm-browser-limits.mjs'", moduleUrl(limits))),
      contract: moduleUrl(contract),
    };
    const workerSource = loader.replace(/'probe:(\w+)'/g, (_, name) => modules[name]);
    assets = {blinkWasm, asElf, unicornWasm, profile: document.querySelector('main').dataset.armProfile,
      workerUrl: JSON.parse(moduleUrl(workerSource))};
    const result = await startWorker();
    run.disabled = false;
    return {...result, downloadMs, coldMs: performance.now() - start};
  })();
};
run.onclick = () => {
  const code = editor.value;
  run.disabled = true;
  stop.disabled = false;
  const start = performance.now();
  probe.last = (async () => {
    if (!worker) await startWorker();
    const result = await send('run', {source: code}, 2_000);
    output.textContent = result.outcome?.r0 ?? result.outcome?.message ?? result.outcome?.kind ?? result.error;
    return {...result, elapsedMs: performance.now() - start};
  })().catch(error => {
    output.textContent = error.message;
    return {error: error.message};
  }).finally(() => {run.disabled = false; stop.disabled = true;});
};
stop.onclick = () => {
  replaceWorker();
  finish({outcome: {kind: 'cancelled'}});
};
window.addEventListener('pagehide', () => {
  replaceWorker();
  for (const url of urls) URL.revokeObjectURL(url);
});
