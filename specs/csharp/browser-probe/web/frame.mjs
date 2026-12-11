import {controlProbe} from './controller.mjs';

const source = document.querySelector('#source');
const run = document.querySelector('#run');
const prepareButton = document.querySelector('#prepare');
const cancel = document.querySelector('#cancel');
const status = document.querySelector('#status');
const output = document.querySelector('#result');
let resources;
let loading;
let result;
let input;

async function preload() {
  const signal = AbortSignal.timeout(45_000);
  const response = await fetch('./manifest.json', {credentials: 'omit', signal});
  if (!response.ok) throw new Error('Manifiesto de C# no disponible');
  const {assets} = await response.json();
  const binaries = assets.filter(asset => !/\.[cm]?js$/.test(asset.path));
  const entries = [];
  for (let index = 0; index < binaries.length; index += 6) {
    entries.push(...await Promise.all(binaries.slice(index, index + 6).map(async asset => {
      if (!/^_framework\/[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_.-]+)*$/.test(asset.path)
        || asset.path.split('/').includes('..')) throw new Error('Ruta de recurso inválida');
      const transfer = await fetch('./' + asset.path, {credentials: 'omit', signal});
      if (!transfer.ok) throw new Error('Descarga incompleta: ' + asset.path);
      const bytes = await transfer.arrayBuffer();
      const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), byte => byte.toString(16).padStart(2, '0')).join('');
      if (bytes.byteLength !== asset.bytes || hash !== asset.sha256) throw new Error('Integridad incorrecta: ' + asset.path);
      return [asset.path, bytes];
    })));
  }
  return entries;
}

const engine = controlProbe(() => {
  const worker = new Worker('./worker.mjs', {type: 'module'});
  worker.postMessage({type: 'resources', entries: resources});
  return worker;
});

function prepare() {
  loading ??= (async () => {
    const start = performance.now();
    prepareButton.disabled = true;
    status.textContent = 'Preparando';
    try {
      resources ??= await preload();
      const worker = await engine.prepare();
      status.textContent = 'Listo';
      run.disabled = false;
      return {...worker, readyMs: performance.now() - start};
    } catch (error) {
      status.textContent = 'Error de preparación. ' + error.message;
      prepareButton.disabled = false;
      throw error;
    } finally {loading = undefined;}
  })();
  return loading;
}

prepareButton.addEventListener('click', () => {void prepare().catch(() => {});});
run.addEventListener('click', () => {
  run.disabled = true;
  cancel.disabled = false;
  status.textContent = 'En ejecución';
  output.textContent = '';
  const draft = source.value;
  const args = input;
  input = undefined;
  result = Promise.resolve().then(() => engine.run(draft, args)).catch(error => ({phase: 'infrastructure', error: error.message}))
    .then(outcome => {
      const message = outcome.error ?? outcome.exception ?? outcome.stdout ?? outcome.phase;
      output.textContent = [message, ...(outcome.diagnostics ?? []).map(item => `${item.id} ${item.line}:${item.column} ${item.message}`)].join('\n');
      status.textContent = outcome.phase;
      const retry = ['infrastructure', 'timeout', 'cancelled'].includes(outcome.phase);
      run.disabled = retry;
      prepareButton.disabled = !retry;
      cancel.disabled = true;
      return outcome;
    });
});
cancel.addEventListener('click', engine.cancel);

globalThis.csharpProbe = {prepare, result: () => result, phase: engine.phase, input(value) {input = value;},
  reset() {engine.reset(); run.disabled = true; prepareButton.disabled = false;},
  parentBlocked() {try {return window.parent.document === undefined;} catch (error) {return error.name === 'SecurityError';}}};
