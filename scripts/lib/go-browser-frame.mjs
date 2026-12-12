import {goAssets, goTarget, goVersion, readAsset, sourceLimit, stages} from './go-browser-contract.mjs';

const editor = document.querySelector('textarea');
const execute = document.querySelector('#run');
const stop = document.querySelector('#stop');
const feedback = document.querySelector('output');
const transcript = document.querySelector('#result');
const encoder = new TextEncoder();
let loading;
let active;
let job;

async function prepare() {
  const started = performance.now();
  loading ??= (async () => {
    const signal = AbortSignal.timeout(30_000);
    const fetchResource = path => fetch(new URL(path, import.meta.url), {credentials: 'omit', redirect: 'error', signal});
    const response = await fetchResource('manifest.json');
    if (!response.ok) throw new Error('No se pudo abrir el manifiesto de Go');
    const manifest = await response.json();
    if (manifest.versionTag !== 'go' + goVersion || manifest.target !== goTarget
      || manifest.assets.map(asset => asset.name).join() !== goAssets.join()) throw new Error('Manifiesto Go incompatible');
    const binaries = {};
    for (const asset of manifest.assets) {
      const bytes = await readAsset(asset, fetchResource);
      binaries[asset.name] = asset.name === 'library' ? bytes : await WebAssembly.compile(bytes);
    }
    return binaries;
  })().catch(error => {loading = undefined; throw error;});
  await loading;
  return performance.now() - started;
}

function runStage(stage, input, timeout) {
  feedback.textContent = stage;
  return new Promise(resolve => {
    let timer;
    const worker = new Worker(new URL('go-browser-worker.mjs', import.meta.url), {type: 'module'});
    const finish = result => {
      clearTimeout(timer);
      worker.terminate();
      if (active === finish) active = undefined;
      resolve(result);
    };
    active = finish;
    timer = setTimeout(() => finish({timeout: true}), timeout);
    worker.onmessage = ({data}) => finish(data);
    worker.onerror = event => {
      event.preventDefault();
      finish({infrastructure: event.message || 'No se pudo iniciar el Worker de Go'});
    };
    try {worker.postMessage({stage, ...input});}
    catch (error) {finish({infrastructure: error.message});}
  });
}

async function run(source) {
  if (encoder.encode(source).length > sourceLimit) return {phase: 'rejected', detail: 'main.go supera 64 KiB'};
  const task = {cancelled: false};
  job = task;
  const preparationMs = await prepare();
  const binaries = await loading;
  const deadline = performance.now() + stages.compile.timeout;
  let object;
  const measurements = {};
  for (const [stage, name] of [['check', 'checker'], ['compile', 'compile'], ['link', 'link'], ['execute']]) {
    if (task.cancelled) return {phase: 'cancelled', stage, measurements};
    const timeout = stage === 'execute' ? stages.execute.timeout : Math.min(stages[stage].timeout, deadline - performance.now());
    if (timeout <= 0) return {phase: 'timeout', stage, measurements};
    const library = stage === 'compile' || stage === 'link' ? binaries.library : undefined;
    const {artifact, ...result} = await runStage(stage, {module: binaries[name], source, library, object}, timeout);
    if (task.cancelled || result.cancelled) return {phase: 'cancelled', stage, measurements};
    const {ms, memoryBytes} = result;
    if (ms !== undefined) measurements[stage] = {ms, memoryBytes};
    if (result.timeout) return {phase: 'timeout', stage, measurements};
    if (result.infrastructure) return {phase: 'infrastructure', stage, detail: result.infrastructure, measurements};
    if (result.exit !== 0 || stage === 'execute') {
      return {phase: stage, preparationMs, measurements, ...result};
    }
    if ((stage === 'compile' || stage === 'link') && !artifact) {
      return {phase: 'infrastructure', stage, detail: 'Go no produjo el archivo previsto', measurements};
    }
    object = artifact;
  }
}

const state = {pending: undefined};
execute.addEventListener('click', () => {
  execute.disabled = true;
  stop.disabled = false;
  transcript.textContent = '';
  state.pending = run(editor.value).catch(error => ({phase: 'infrastructure', detail: error.message})).then(result => {
    feedback.textContent = result.phase;
    transcript.textContent = [result.stdout, result.stderr, result.trap, result.detail,
      result.truncated ? 'Salida truncada' : undefined].filter(Boolean).join('\n');
    job = undefined;
    execute.disabled = false;
    stop.disabled = true;
    return result;
  });
});
stop.addEventListener('click', () => {
  if (job) job.cancelled = true;
  active?.({cancelled: true});
});

globalThis.goProbe = {prepare, state};
