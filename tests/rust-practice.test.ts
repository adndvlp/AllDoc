import assert from 'node:assert/strict';
import {test} from 'node:test';
import {resolvePracticeContext} from '../src/practice/context.ts';
import {editorBootstrap} from '../src/practice/editor-bootstrap.ts';
import {isRunRequest, isRuntimeContext} from '../src/practice/isolation/messages.ts';
import {practiceRegistry} from '../src/practice/profiles.ts';
import {eventBytes, isRuntimeEvent} from '../src/practice/protocol.ts';

const path = '/apuntes/lenguajes/rust/hola-mundo/definicion';
const opened = () => resolvePracticeContext(path)!;

test('Rust resuelve un único workspace con main.rs y reutiliza su identidad en otras fichas', async () => {
  const context = opened();
  assert.equal(context?.profile.runtimeId, 'rust-wasip1');
  assert.equal(resolvePracticeContext(path.replace('definicion', 'proyecto-cargo'))?.workspaceKey, context.workspaceKey);
  const {workspace, environment} = await editorBootstrap(context);
  assert.equal(workspace.activeFile, 'main.rs');
  assert.match(workspace.files[0].content, /Inventario listo/);
  const providers = await practiceRegistry.loadProviders(context.profile.id);
  const dataset = await providers.createDataset().materialize(workspace.dataset, context.profile.runtimeId, new AbortController().signal);
  assert.ok(isRuntimeContext({profile: context.profile, environment, dataset}));
  assert.equal(dataset.files.length, 0);
});

const request = {
  runId: 'run-4', workspaceId: 'rust', generation: 2, revision: 15,
  entryFile: 'main.rs', files: [{path: 'main.rs', languageId: 'rust', content: 'fn main() {}'}],
};

test('el puente acepta main.rs completo y rechaza selecciones, archivos extra y documentos de Rust de más de 64 KiB', () => {
  assert.ok(isRunRequest(request));
  assert.equal(isRunRequest({...request, selection: {from: 0, to: 2}}), false);
  assert.equal(isRunRequest({...request, entryFile: 'lib.rs', files: [{...request.files[0], path: 'lib.rs'}]}), false);
  assert.equal(isRunRequest({...request, files: [...request.files, {...request.files[0], path: 'otro.rs'}]}), false);
  assert.equal(isRunRequest({...request, files: [{...request.files[0], content: 'é'.repeat(32_769)}]}), false);
});

test('Rust conserva los canales, acota los eventos serializados y asocia el diagnóstico al archivo y a la revisión', async () => {
  const {rustEvents} = await import('../src/practice/adapters/rust/events.ts');
  const diagnostics = [{message: 'use of moved value', code: 'E0382', level: 'error', line: 3, col: 7}];
  const failure = rustEvents(request, {ok: false, compileFailed: true, diagnostics});
  assert.deepEqual(failure.filter(event => event.type === 'error').map(({file,line,column,message}) => ({file,line,column,message})),
    [{file: 'main.rs', line: 3, column: 7, message: 'E0382: use of moved value'}]);
  const failureEnd = failure.at(-1);
  assert.equal(failureEnd?.type === 'end' && failureEnd.status, 'error');
  const output = rustEvents(request, {ok: true, stdout: '"'.repeat(1_048_576), stderr: 'último canal', truncated: true});
  assert.ok(output.every(event => isRuntimeEvent(event, request)));
  assert.ok(output.some(event => event.type === 'stream' && event.channel === 'stderr'));
  assert.ok(output.some(event => event.type === 'progress' && /Salida truncada/.test(event.phase)));
  assert.ok(output.reduce((total, event) => total + eventBytes(event, new TextEncoder()), 0) <= 1_048_576);
  const outputEnd = output.at(-1);
  assert.equal(outputEnd?.type === 'end' && outputEnd.status, 'success');
});

test('la capacidad del navegador y la verificación de cada ejemplo gobiernan la disponibilidad', async () => {
  const {supportsRustPractice} = await import('../src/practice/adapters/rust/support.ts');
  assert.equal(supportsRustPractice({userAgent: '', engineAvailable: true}), false);
  assert.equal(supportsRustPractice({userAgent: 'Mozilla/5.0 Firefox/159.0', engineAvailable: true}), true);
  assert.equal(supportsRustPractice({userAgent: 'Mozilla/5.0 AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15', engineAvailable: true}), true);
  assert.equal(supportsRustPractice({userAgent: 'Mozilla/5.0 Chrome/159.0.8154.6', engineAvailable: false}), false);
  const {notes} = await import('../src/content/notes/rust/hola-mundo.ts');
  assert.equal(notes.find(note => note.id.endsWith('/definicion'))?.examples[0].external, false);
  assert.equal(notes.find(note => note.id.endsWith('/proyecto-cargo'))?.examples[0].external, true);
});
