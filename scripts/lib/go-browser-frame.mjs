import {createGoEngine} from './go-browser-engine.mjs';

const editor = document.querySelector('textarea');
const execute = document.querySelector('#run');
const stop = document.querySelector('#stop');
const feedback = document.querySelector('output');
const transcript = document.querySelector('#result');
const {prepare, run, complete, cancel} = createGoEngine();

const state = {pending: undefined};
execute.addEventListener('click', () => {
  execute.disabled = true;
  stop.disabled = false;
  transcript.textContent = '';
  const execution = state.execution;
  state.execution = undefined;
  state.pending = run(editor.value, stage => {feedback.textContent = stage;}, execution).catch(error => ({phase: 'infrastructure', detail: error.message})).then(result => {
    feedback.textContent = result.phase;
    transcript.textContent = [result.stdout, result.stderr, result.trap, result.detail,
      result.truncated ? 'Salida truncada' : undefined].filter(Boolean).join('\n');
    execute.disabled = false;
    stop.disabled = true;
    return result;
  });
});
stop.addEventListener('click', cancel);

globalThis.goProbe = {prepare, complete, state};
