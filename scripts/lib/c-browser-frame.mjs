import {createCEngine} from './c-browser-engine.mjs';

const engine = createCEngine(new URL('./', location.href));
let pending;
let phase;
let inputForRun;
let filesForRun;
let projectForRun;
const input = document.querySelector('textarea');
const output = document.querySelector('output');
document.querySelector('button').addEventListener('click', () => {
  if (['compiling', 'linking', 'executing'].includes(phase)) return;
  const value = inputForRun;
  const files = filesForRun;
  const project = projectForRun;
  inputForRun = undefined;
  filesForRun = undefined;
  projectForRun = undefined;
  pending = engine.run(project ?? input.value, current => {phase = current;}, value, files)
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
  setInput: (value, files, project) => {inputForRun = value; filesForRun = files; projectForRun = project;},
  reserveGuest: engine.reserveGuest, stop: engine.cancel,
};
