const encoder = new TextEncoder();
const editor = document.querySelector('textarea');
const button = document.querySelector('button');
const verdict = document.querySelector('output');
const state = {status: '', pending: null};
let compiler;
let sysroot;
let worker;
let starting;
let current;
let sequence = 0;

async function digest(bytes) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
    byte => byte.toString(16).padStart(2, '0')).join('');
}

async function loadAsset(asset) {
  const bytes = new Uint8Array(asset.bytes);
  let offset = 0;
  for (const part of asset.parts) {
    const response = await fetch(part.path, {credentials: 'omit'});
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${part.path}`);
    const chunk = await response.arrayBuffer();
    if (chunk.byteLength !== part.bytes || await digest(chunk) !== part.sha256) {
      throw new Error('Parte alterada: ' + part.path);
    }
    bytes.set(new Uint8Array(chunk), offset);
    offset += chunk.byteLength;
  }
  if (offset !== asset.bytes || await digest(bytes) !== asset.sha256) throw new Error('Asset alterado: ' + asset.name);
  return bytes.buffer;
}

function startWorker() {
  const workerPath = location.search === '?upstream' ? 'worker.js' : 'worker-bounded.js';
  const instance = new Worker('./weblings/' + workerPath, {type: 'module'});
  worker = instance;
  const ready = new Promise((resolve, reject) => {
    const timer = setTimeout(() => fail(new Error('El Worker no respondió al iniciar')), 30_000);
    function fail(error) {
      clearTimeout(timer);
      instance.terminate();
      if (worker === instance) worker = undefined;
      reject(error);
    }
    instance.onerror = event => {
      const error = new Error(event.message || 'Error del Worker');
      if (current && worker === instance) stop('error', error.message);
      else fail(error);
    };
    instance.onmessage = ({data}) => {
      if (worker !== instance || !data || typeof data !== 'object') return;
      if (data.type === 'ready') { clearTimeout(timer); resolve(); return; }
      if (data.type === 'init-error') { fail(new Error(String(data.error))); return; }
      if (!current || current.id !== data.id) return;
      if (data.type === 'status') state.status = String(data.text);
      if (data.type === 'result') settle({outcome: 'result', result: data.result});
    };
  });
  instance.postMessage({type: 'init', module: compiler, bundle: sysroot});
  return ready;
}

async function prepare() {
  const started = performance.now();
  if (!compiler) {
    const response = await fetch('manifest.json', {credentials: 'omit'});
    if (!response.ok) throw new Error('Manifiesto de la prueba indisponible');
    const {assets} = await response.json();
    compiler = await WebAssembly.compile(await loadAsset(assets[0]));
    try { sysroot = await loadAsset(assets[1]); }
    catch (error) { compiler = undefined; throw error; }
  }
  if (!worker) {
    starting ??= startWorker();
    try { await starting; } finally { starting = undefined; }
  }
  return performance.now() - started;
}

function settle(outcome) {
  const job = current;
  if (!job) return;
  current = undefined;
  state.status = '';
  clearTimeout(job.timer);
  job.resolve({...outcome, elapsedMs: Math.round(performance.now() - job.started)});
}

function stop(outcome = 'cancelled', detail) {
  worker?.terminate();
  worker = undefined;
  settle({outcome, detail});
}

async function run(source) {
  if (encoder.encode(source).length > 64 * 1024) throw new Error('Código demasiado largo para la prueba');
  await prepare();
  if (current) throw new Error('Hay otra ejecución activa');
  return new Promise(resolve => {
    const id = ++sequence;
    current = {id, resolve, started: performance.now(), timer: setTimeout(() => stop('timeout'), 10_000)};
    worker.postMessage({type: 'job', kind: 'run', id, source});
  });
}

button.addEventListener('click', () => {
  button.disabled = true;
  verdict.textContent = '';
  state.pending = run(editor.value).catch(error => ({outcome: 'error', detail: error.message}))
    .then(outcome => {
      verdict.textContent = outcome.outcome;
      button.disabled = false;
      return outcome;
    });
});

globalThis.rustProbe = {prepare, stop, state};
