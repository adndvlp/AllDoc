import {createCEngine} from './c-browser-engine.mjs';

const engine = createCEngine(new URL('./', location.href), 'c++20');
const source = document.querySelector('textarea');
const run = document.querySelector('#run');
const stop = document.querySelector('#stop');
const output = document.querySelector('output');
let pending;
let stage;
let input;
let ready;

function prepare() {
  ready ??= engine.prepare(AbortSignal.timeout(60_000)).catch(error => {
    ready = undefined;
    throw error;
  });
  return ready;
}

run.addEventListener('click', () => {
  run.disabled = true;
  stage = 'preparing';
  const snapshot = source.value;
  const value = input;
  input = undefined;
  output.textContent = '';
  pending = prepare().then(() => {
    stop.disabled = false;
    return engine.run(snapshot, step => {stage = step;}, value);
  })
    .catch(error => ({phase: 'infrastructure', error: error.message}))
    .then(result => {
      stage = result.phase;
      const details = [result.stdout, result.stderr, result.diagnostic?.stderr, result.error].filter(Boolean);
      if (Number.isInteger(result.exit) && result.phase === 'execution') details.push('Código de salida ' + result.exit);
      if (result.phase === 'timeout') details.push('Tiempo de ejecución agotado');
      if (result.phase === 'cancelled') details.push('Ejecución cancelada');
      output.textContent = details.join('\n');
      return result;
    }).finally(() => {
      run.disabled = false;
      stop.disabled = true;
    });
});
stop.addEventListener('click', engine.cancel);
globalThis.cppProbe = {
  prepare,
  input: value => {input = value;},
  result: () => pending,
  phase: () => stage,
};
