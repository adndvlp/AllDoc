import {createCsharpEngine} from './engine.mjs';

const source = document.querySelector('#source');
const run = document.querySelector('#run');
const prepareButton = document.querySelector('#prepare');
const cancel = document.querySelector('#cancel');
const status = document.querySelector('#status');
const output = document.querySelector('#result');
let loading;
let result;
let input;

const engine = createCsharpEngine();

function prepare() {
  loading ??= (async () => {
    const start = performance.now();
    prepareButton.disabled = true;
    status.textContent = 'Preparando';
    try {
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

globalThis.csharpProbe = {prepare, result: () => result, phase: engine.phase, complete: engine.complete, input(value) {input = value;},
  reset() {engine.reset(); run.disabled = true; prepareButton.disabled = false;},
  parentBlocked() {try {return window.parent.document === undefined;} catch (error) {return error.name === 'SecurityError';}}};
