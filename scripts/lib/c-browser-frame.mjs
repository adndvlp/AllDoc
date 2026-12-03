import {createCEngine} from './c-browser-engine.mjs';

const engine = createCEngine(new URL('./', location.href));
let pending;
let phase;
let inputForRun;
let filesForRun;
const input = document.querySelector('textarea');
const output = document.querySelector('output');
document.querySelector('button').addEventListener('click', () => {
  if (['compiling', 'linking', 'executing'].includes(phase)) return;
  const value = inputForRun;
  const files = filesForRun;
  inputForRun = undefined;
  filesForRun = undefined;
  pending = engine.run(input.value, current => {phase = current;}, value, files)
    .catch(error => ({phase: 'infrastructure', error: error.message})).then(result => {
      phase = result.phase;
      output.textContent = result.stdout ?? result.error ?? result.diagnostic?.stderr ?? '';
      return result;
    });
});

globalThis.cProbe = {
  async prepare() {
    const start = performance.now();
    await engine.prepare(AbortSignal.timeout(60_000));
    return performance.now() - start;
  },
  result: () => pending, phase: () => phase,
  setInput: (value, files) => {inputForRun = value; filesForRun = files;},
  reserveGuest: engine.reserveGuest, stop: engine.cancel,
};
