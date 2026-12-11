import assert from 'node:assert/strict';
import {test} from 'node:test';
import {CompletionContext} from '@codemirror/autocomplete';
import {EditorState} from '@codemirror/state';
import {cppDataset, cppEnvironment, cppPracticeExampleIds, cppProfile, cppSchema} from '../src/practice/adapters/cpp/environment.ts';
import {bootstrapCpp} from '../src/practice/adapters/cpp/notes.ts';
import {cppSuggestions} from '../src/practice/adapters/cpp/completion.ts';
import {cEvents} from '../src/practice/adapters/c/events.ts';
import {copyWorkspace} from '../src/practice/drafts.ts';
import {isBridgeReply, isRunRequest, isRuntimeContext} from '../src/practice/isolation/messages.ts';
import {encodeWorkspaceKey} from '../src/practice/workspace-key.ts';

test('C++ ejecuta main.cpp completo con stdin y argumentos y conserva el alcance de un archivo', () => {
  const request = {runId: 'cpp-1', workspaceId: 'cpp-test', generation: 1, revision: 1,
    entryFile: 'main.cpp', files: [{path: 'main.cpp', languageId: 'cpp', content: 'int main() { return 0; }'}],
    input: {stdin: '2 4\n', args: ['dos palabras', '']}};
  assert.equal(isRunRequest(request), true);
  assert.equal(isRunRequest({...request, selection: {from: 0, to: 8}}), false);
  assert.equal(isRunRequest({...request, files: [...request.files, {path: 'aux.cpp', languageId: 'cpp', content: ''}]}), false);
  assert.equal(isRunRequest({...request, input: {args: ['a\0b']}}), false);
  assert.equal(isRunRequest({...request, files: [{...request.files[0], content: 'á'.repeat(32_769)}]}), false);
});

test('cada ejemplo de C++ prepara su propio borrador y el frame exige el entorno fijado', async () => {
  const ids = new Set<string>();
  for (const id of cppPracticeExampleIds) {
    const conceptId = 'lenguajes/' + id.slice(0, id.lastIndexOf('/'));
    const profile = {...cppProfile, defaultExampleId: id};
    const workspaceKey = encodeWorkspaceKey(profile.toolKey, profile.id, cppDataset, id);
    const {workspace} = await bootstrapCpp({conceptId, conceptSlug: '/apuntes/' + conceptId,
      toolKey: profile.toolKey, profile, workspaceKey});
    assert.equal(workspace.files[0].path, 'main.cpp');
    assert.ok(workspace.files[0].content.includes('main('));
    assert.deepEqual(copyWorkspace(workspace).input, workspace.input);
    assert.throws(() => copyWorkspace({...workspace, id: encodeWorkspaceKey(profile.toolKey, profile.id, cppDataset)}), /Clave/);
    ids.add(workspace.id);
    const context = {profile, environment: cppEnvironment, dataset: {reference: cppDataset, bootstrap: '', files: [], schema: cppSchema}};
    assert.equal(isRuntimeContext(context), true);
    assert.equal(isRuntimeContext({...context, environment: {...cppEnvironment, version: 'otra'}}), false);
    assert.equal(isRuntimeContext({...context, profile: {...profile, defaultExampleId: 'cpp/excepciones/throw/prueba'}}), false);
  }
  assert.equal(ids.size, cppPracticeExampleIds.length);
});

test('las sugerencias C++ sustituyen el token completo y respetan los delimitadores y el espacio de nombres', async () => {
  const complete = (doc: string, pos: number) => cppSuggestions(new CompletionContext(EditorState.create({doc}), pos, true));
  const include = await complete('#include <iostrom>', 14);
  assert.equal(include?.from, 9);
  assert.equal(include?.to, 18);
  assert.ok(include?.options.some(option => option.label === '<iostream>'));
  const text = '/* 🧪 */ std::vecto';
  const options = await complete(text + 'r;', text.length);
  assert.equal(options?.from, text.indexOf('vecto'));
  assert.equal(options?.to, text.length + 1);
  assert.deepEqual(options?.options.map(option => option.label), ['vector']);
  assert.equal(await complete('otra::cout', 9), null);
});

test('el diagnóstico de Clang apunta a la posición UTF-16 del editor de C++', () => {
  const prefix = '/*ñ🧪*/ ';
  const request = {runId: 'cpp-1', generation: 4, revision: 7, workspaceId: 'cpp-test', entryFile: 'main.cpp',
    files: [{path: 'main.cpp', languageId: 'cpp', content: prefix + 'desconocido'}]};
  const stderr = '/main.cpp:1:' + (Buffer.byteLength(prefix) + 1) + ': error: use of undeclared identifier';
  const events = cEvents(request, {phase: 'compile', diagnostic: {stderr}});
  assert.deepEqual(events[0], {protocolVersion: 1, runId: 'cpp-1', generation: 4, revision: 7,
    type: 'error', message: 'Error de compilación. use of undeclared identifier', file: 'main.cpp', line: 1, column: prefix.length + 1});
  assert.equal(events.at(-1)?.type, 'end');
});

test('el progreso de preparación solo acepta bytes acotados de la sesión autorizada', () => {
  const event = {version: 1, session: 'activa', id: 1, kind: 'preparation', progress: {loaded: 5, total: 20}};
  assert.equal(isBridgeReply(event, 'activa'), true);
  assert.equal(isBridgeReply(event, 'otra'), false);
  for (const progress of [{loaded: 5, total: 4}, {loaded: -1, total: 20}, {loaded: 3, total: Infinity}]) {
    assert.equal(isBridgeReply({...event, progress}, 'activa'), false);
  }
});
