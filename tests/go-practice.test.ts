import assert from 'node:assert/strict';
import {test} from 'node:test';
import type {RunRequest} from '../src/practice/contracts.ts';

Object.assign(globalThis, {__GO_PRACTICE_PREVIEW__: true});
const {resolvePracticeEditorContext} = await import('../src/practice/context.ts');
const {editorBootstrap} = await import('../src/practice/editor-bootstrap.ts');
const {isRunRequest} = await import('../src/practice/isolation/messages.ts');

const root = '/apuntes/lenguajes/go';
const request: RunRequest = {runId: 'go-1', generation: 2, revision: 4, workspaceId: 'go-test',
  files: [{path: 'main.go', languageId: 'go', content: 'package main\nfunc main() {}'}], entryFile: 'main.go'};

test('Go abre solo recetas B1 acreditadas y aísla el borrador por ejemplo', async () => {
  const home = resolvePracticeEditorContext(root + '/fundamentos/definicion');
  const fmt = resolvePracticeEditorContext(root + '/fundamentos/salida-fmt');
  assert.ok(home && fmt, 'faltan los contextos de práctica de Go');
  assert.equal(home.profile.runtimeId, 'go-wasip1');
  assert.notEqual(home.workspaceKey, fmt.workspaceKey);
  assert.equal(home.profile.defaultExampleId, 'go/fundamentos/definicion/mostrar-mensaje');
  assert.equal(resolvePracticeEditorContext(root + '/fundamentos/instalacion'), null);
  assert.equal(resolvePracticeEditorContext(root + '/slices/append'), null);
  const prepared = await editorBootstrap(home);
  const {copyWorkspace} = await import('../src/practice/drafts.ts');
  assert.equal(prepared.workspace.activeFile, 'main.go');
  assert.equal(prepared.workspace.files.length, 1);
  assert.match(prepared.workspace.files[0].content, /fmt.Println\("Inventario listo"\)/);
  assert.deepEqual(prepared.schema.entities, []);
  assert.deepEqual(copyWorkspace(prepared.workspace), prepared.workspace);
  const other = {path: 'otro.go', languageId: 'go', content: ''};
  assert.throws(() => copyWorkspace({...prepared.workspace, files: [other], activeFile: other.path}), /Archivo de Go/);
});

test('el protocolo Go admite solo un main.go completo y limita las entradas en bytes', () => {
  assert.equal(isRunRequest(request), true);
  assert.equal(isRunRequest({...request, selection: {from: 0, to: 1}}), false);
  assert.equal(isRunRequest({...request, input: {stdin: 'dato'}}), true);
  assert.equal(isRunRequest({...request, input: {args: ['dato\0']}}), false);
  assert.equal(isRunRequest({...request, entryFile: 'other.go', files: [{...request.files[0], path: 'other.go'}]}), false);
  assert.equal(isRunRequest({...request, files: [{...request.files[0], content: 'é'.repeat(32_769)}]}), false);
  assert.equal(isRunRequest({...request, files: [...request.files, {...request.files[0], path: 'otro.go'}]}), false);
});

test('los diagnósticos de Go conservan identidad y convierten la columna UTF-8', async () => {
  const {goEvents} = await import('../src/practice/adapters/go/events.ts');
  const content = 'package main\r\nfunc main() { /* café 🐹 */ noExiste() }';
  const line = content.split('\n')[1];
  const index = line.indexOf('noExiste');
  const bytes = Buffer.byteLength(line.slice(0, index));
  const run = {...request, files: [{...request.files[0], content}]};
  const events = goEvents(run, {phase: 'compile', exit: 2, stdout: `main.go:2:${bytes + 1}: undefined: noExiste\n`});
  assert.deepEqual(events.map(event => event.type), ['error', 'end']);
  const diagnostic = events[0];
  assert.ok(diagnostic.type === 'error');
  assert.deepEqual([diagnostic.file, diagnostic.line, diagnostic.column], ['main.go', 2, index + 1]);
  assert.ok(events.every(event => event.runId === run.runId && event.revision === run.revision && event.generation === run.generation));
});

test('el puerto de Go ignora sesiones y solicitudes obsoletas, cancela y acepta otra revisión', {timeout: 3_000}, async t => {
  const {once} = await import('node:events');
  const {connectGoBridge} = await import('../src/practice/adapters/go/bridge.ts');
  const ctx = resolvePracticeEditorContext(root + '/fundamentos/definicion')!;
  const {workspace, environment, schema} = await editorBootstrap(ctx);
  const channel = new MessageChannel();
  const received: string[] = [];
  let stop: (() => void) | undefined;
  const close = connectGoBridge(channel.port2, 'go-session', async () => ({
    async prepare() {return 0;},
    async complete(document, position) {
      assert.equal(document, 'sto');
      return {from: 0, to: position, items: [{label: 'stock', insertText: 'stock', detail: 'int'}]};
    },
    async run(source, phase) {
      received.push(source);
      phase('execute');
      if (received.length === 1) {
        await new Promise<void>(resolve => {stop = resolve;});
        return {phase: 'cancelled'};
      }
      return {phase: 'execute', stdout: '10\n', exit: 0};
    },
    cancel() {stop?.();},
  }));
  t.after(() => {close(); channel.port1.close();});
  const next = async () => (await once(channel.port1, 'message'))[0];
  const send = (id: number, command: string, payload: unknown, session = 'go-session') =>
    channel.port1.postMessage({version: 1, session, id, command, payload});
  const init = {profile: ctx.profile, environment, dataset: {reference: workspace.dataset, schema, files: [], bootstrap: ''}};
  send(100, 'init', init, 'otro');
  send(1, 'init', init);
  assert.equal((await next()).id, 1);
  send(1, 'inspect', undefined);
  const run = {...request, workspaceId: workspace.id};
  send(2, 'run', {...run, workspaceId: 'ajeno'});
  assert.equal((await next()).kind, 'failure');
  send(3, 'run', {...run, input: {stdin: 'dato'}});
  assert.equal((await next()).kind, 'failure');
  send(4, 'run', run);
  assert.equal((await next()).event.phase, 'Ejecutando Go en WASI…');
  send(5, 'cancel', run.runId);
  const cancelled = [];
  for (let message = await next(); message.id !== 5; message = await next()) cancelled.push(message);
  assert.ok(cancelled.some(item => item.event?.status === 'cancelled'));
  const following = {...run, runId: 'go-2', revision: 5, files: [{...run.files[0], content: 'package main\nfunc main() { println(10) }'}]};
  send(6, 'run', following);
  const events = [];
  for (let message = await next(); message.kind === 'event'; message = await next()) events.push(message.event);
  assert.ok(events.every(event => event.runId === 'go-2' && event.revision === 5));
  assert.ok(events.some(event => event.text === '10\n'));
  assert.deepEqual(received, [run.files[0].content, following.files[0].content]);
  const completion = {requestId: 'go-comp-1', workspaceId: run.workspaceId, file: 'main.go',
    generation: run.generation, revision: following.revision, document: 'sto', position: 3, schema};
  send(7, 'complete', {...completion, workspaceId: 'ajeno'});
  assert.equal((await next()).kind, 'failure');
  send(8, 'complete', completion);
  assert.deepEqual((await next()).value, {requestId: completion.requestId, workspaceId: run.workspaceId, file: 'main.go',
    generation: run.generation, revision: following.revision, from: 0, to: 3,
    items: [{label: 'stock', insertText: 'stock', detail: 'int'}]});
});

test('las sugerencias de Go completan fmt sin duplicar el sufijo ni analizar comentarios', async () => {
  const {goSuggestions} = await import('../src/practice/adapters/go/completion.ts');
  const {CompletionContext} = await import('@codemirror/autocomplete');
  const {EditorState} = await import('@codemirror/state');
  const {StreamLanguage} = await import('@codemirror/language');
  const {go} = await import('@codemirror/legacy-modes/mode/go');
  const doc = 'package main\nimport "fmt"\nfunc main() { fmt.Prntln() }';
  const from = doc.indexOf('Prntln');
  const state = EditorState.create({doc, extensions: [StreamLanguage.define(go)]});
  const suggestion = await goSuggestions(new CompletionContext(state, from + 2, true));
  assert.equal(suggestion?.from, from);
  assert.equal(suggestion?.to, from + 'Prntln'.length);
  assert.ok(suggestion?.options.some(option => option.label === 'Println'));
  const commented = EditorState.create({doc: doc + '\n// fmt.Pr', extensions: [StreamLanguage.define(go)]});
  assert.equal(await goSuggestions(new CompletionContext(commented, commented.doc.length, true)), null);
  const fragment = EditorState.create({doc: 'package main\nfunc', extensions: [StreamLanguage.define(go)]});
  const choices = await goSuggestions(new CompletionContext(fragment, fragment.doc.length, true));
  assert.ok(choices?.options.some(option => option.label === 'func main' && typeof option.apply === 'function'));
});
