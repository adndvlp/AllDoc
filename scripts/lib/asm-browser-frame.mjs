const source = document.querySelector('#source');
const button = document.querySelector('button');
const output = document.querySelector('output');
let worker;
let prepared;
let pending;
let nextId = 0;

async function asset(name, mode) {
  const response = await fetch('/' + name);
  if (!response.ok) throw new Error(`Error al cargar ${name} (${response.status})`);
  return response[mode]();
}

function moduleURL(code) {
  return URL.createObjectURL(new Blob([code], {type: 'text/javascript'}));
}

function stopWorker() {
  worker?.terminate();
  worker = undefined;
}

function request(message, deadline) {
  if (!worker || pending) throw new Error('Worker sin preparar u ocupado');
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending = undefined;
      stopWorker();
      reject(new Error('Tiempo máximo en ' + message.type));
    }, deadline);
    pending = (reply, error) => {
      if (reply && reply.id !== id) return;
      clearTimeout(timer);
      pending = undefined;
      if (error || reply.error) reject(error ?? new Error(reply.error));
      else resolve(reply);
    };
    worker.postMessage({...message, id});
  });
}

async function createWorker() {
  stopWorker();
  const {url, wasm, nasm, ld} = prepared;
  worker = new Worker(url, {type: 'module', name: 'asm-browser-probe'});
  worker.onmessage = ({data}) => pending?.(data);
  worker.onerror = event => pending?.(null, new Error(event.message || 'Error de arranque del Worker'));
  return request({type: 'prepare', wasm, nasm, ld}, 8_000);
}

async function prepare() {
  if (prepared) throw new Error('La sesión ya está preparada');
  const start = performance.now();
  const [wasm, nasm, ld, blink, engine, limits, script] = await Promise.all([
    asset('blinkenlib.wasm', 'arrayBuffer'), asset('nasm.elf', 'arrayBuffer'), asset('ld.elf', 'arrayBuffer'),
    asset('blinkenlib.mjs', 'text'), asset('engine.mjs', 'text'), asset('limits.mjs', 'text'), asset('worker.mjs', 'text'),
  ]);
  const downloadMs = performance.now() - start;
  const engineURL = moduleURL(engine.replace("'./asm-browser-limits.mjs'", JSON.stringify(moduleURL(limits))));
  const url = moduleURL(script.replace("'probe:blink'", JSON.stringify(moduleURL(blink)))
    .replace("'probe:engine'", JSON.stringify(engineURL)));
  prepared = {url, wasm, nasm, ld};
  const ready = await createWorker();
  button.disabled = false;
  return {downloadMs, prepareMs: performance.now() - start, ...ready};
}

const probe = {
  prepare,
  createWorker,
  versions: () => request({type: 'versions'}, 12_000),
  steps: 0,
  outcome: undefined,
};
globalThis.asmProbe = probe;

button.addEventListener('click', () => {
  button.disabled = true;
  const started = performance.now();
  probe.outcome = request({type: 'execute', source: source.value, steps: probe.steps}, 9_000)
    .then(reply => {
      const {result} = reply;
      output.textContent = (result.stdout || result.stderr || result.event.kind).slice(0, 160);
      return {...reply, elapsedMs: performance.now() - started};
    })
    .catch(error => ({error: error.message}))
    .finally(() => {button.disabled = false;});
});
