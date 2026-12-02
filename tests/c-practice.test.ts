import assert from 'node:assert/strict';
import {test} from 'node:test';
import {resolvePracticeEditorContext} from '../src/practice/context.ts';
import {editorBootstrap} from '../src/practice/editor-bootstrap.ts';
import {isRunRequest, isRuntimeContext} from '../src/practice/isolation/messages.ts';
import {cEvents} from '../src/practice/adapters/c/events.ts';
import {isRuntimeEvent} from '../src/practice/protocol.ts';
import {CompletionContext} from '@codemirror/autocomplete';
import {EditorState} from '@codemirror/state';
import {cSuggestions} from '../src/practice/adapters/c/completion.ts';

const root = '/apuntes/lenguajes/c/';
const compilation = root + 'introduccion/compilar-ejecutar';
const loop = root + 'control-flujo/for';

test('C17 abre workspaces independientes solo en fichas acreditadas', async () => {
  const first = resolvePracticeEditorContext(compilation);
  const second = resolvePracticeEditorContext(loop);
  assert.equal(first?.profile.languageId, 'c');
  assert.equal(first?.profile.runtimeId, 'c-browsercc');
  assert.equal(second?.profile.runtimeId, 'c-browsercc');
  assert.notEqual(first?.workspaceKey, second?.workspaceKey);
  assert.equal(resolvePracticeEditorContext(root + 'punteros/indireccion'), null);
  assert.equal(resolvePracticeEditorContext(root + 'tipos-datos/cast'), null);
  const {workspace, environment} = await editorBootstrap(first!);
  assert.equal(workspace.activeFile, 'main.c');
  assert.match(workspace.files[0].content, /cantidad \* 2/);
  assert.ok(isRuntimeContext({profile: first!.profile, environment, dataset: {
    reference: first!.profile.defaultDataset, bootstrap: '', files: [], schema: {version: 0, entities: []},
  }}));
});

test('el puente de C acepta solo main.c completo y aplica 64 KiB de fuente UTF-8', () => {
  const file = {path: 'main.c', languageId: 'c', content: 'int main(void) {return 0;}'};
  const request = {runId: 'uno', generation: 0, workspaceId: 'c-demo', revision: 0, entryFile: 'main.c', files: [file]};
  assert.ok(isRunRequest(request));
  assert.ok(!isRunRequest({...request, selection: {from: 0, to: 5}}));
  assert.ok(!isRunRequest({...request, entryFile: 'otra.c', files: [{...file, path: 'otra.c'}]}));
  assert.ok(!isRunRequest({...request, files: [file, {...file, path: 'aux.c'}]}));
  assert.ok(!isRunRequest({...request, files: [{...file, content: 'é'.repeat(32 * 1024 + 1)}]}));
});

test('C transforma la columna UTF-8 del compilador y conserva las fases y los canales', () => {
  const source = '/*😀*/ ausente';
  const request = {runId: 'uno', generation: 2, workspaceId: 'c-demo', revision: 1, entryFile: 'main.c',
    files: [{path: 'main.c', languageId: 'c', content: source}]};
  const diagnostic = cEvents(request, {phase: 'compile', diagnostic: {stderr: '/main.c:1:10: error: ausente'}});
  assert.deepEqual(diagnostic.filter(event => event.type === 'error').map(({column, file, line}) => [file, line, column]), [
    ['main.c', 1, 8],
  ]);
  assert.ok(cEvents(request, {phase: 'link', diagnostic: {stderr: 'undefined symbol'}})
    .some(event => event.type === 'error' && !event.file && event.message.startsWith('Error de enlace')));
  const execution = cEvents(request, {phase: 'execution', exit: 7, stdout: 'dato', stderr: 'aviso'});
  assert.deepEqual(execution.filter(event => event.type === 'stream').map(({channel, text}) => [channel, text]),
    [['stdout', 'dato'], ['stderr', 'aviso']]);
  assert.ok(execution.some(event => event.type === 'error' && event.message.includes('7')));
  assert.ok([...diagnostic, ...execution].every(event => isRuntimeEvent(event, request)));
});

test('las sugerencias de C17 completan el token y distinguen la cabecera de una llamada', async () => {
  const suggestions = (doc: string) => cSuggestions(new CompletionContext(EditorState.create({doc}), doc.length, true));
  const call = await suggestions('    pri');
  assert.equal(call?.from, 4);
  assert.ok(call?.options.some(option => option.label === 'printf' && option.detail?.includes('<stdio.h>')));
  assert.ok(!call?.options.some(option => ['class', 'namespace', 'std::'].includes(option.label)));
  const header = await suggestions('#include <st');
  assert.equal(header?.from, 9);
  assert.deepEqual(header?.options.map(option => option.label), ['<stdio.h>']);
});
