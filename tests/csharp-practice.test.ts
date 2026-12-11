import assert from 'node:assert/strict';
import {once} from 'node:events';
import {test} from 'node:test';
import type {RunRequest} from '../src/practice/contracts.ts';

Object.assign(globalThis, {__CSHARP_PRACTICE_PREVIEW__: true, __CSHARP_SEMANTIC_COMPLETION__: true});
const {resolvePracticeEditorContext} = await import('../src/practice/context.ts');
const {editorBootstrap} = await import('../src/practice/editor-bootstrap.ts');
const {isBridgeRequest, isRunRequest, isRuntimeContext} = await import('../src/practice/isolation/messages.ts');
const {copyWorkspace} = await import('../src/practice/drafts.ts');
const {connectCsharpBridge} = await import('../src/practice/adapters/csharp/bridge.ts');
const {csharpEvents} = await import('../src/practice/adapters/csharp/events.ts');

const root = '/apuntes/lenguajes/csharp';
const first = root + '/fundamentos/definicion';
const input = root + '/fundamentos/entrada-consola';

test('C# prepara solo los ejemplos inscritos y guarda entrada y código por ficha', async () => {
  const context = resolvePracticeEditorContext(input);
  assert.ok(context, 'Falta el perfil contextual de C#');
  const other = resolvePracticeEditorContext(first);
  assert.ok(other);
  assert.notEqual(context.workspaceKey, other.workspaceKey);
  assert.equal(resolvePracticeEditorContext(root + '/herencia-e-interfaces/composicion'), null);
  const {workspace} = await editorBootstrap(context);
  assert.deepEqual(workspace.input, {stdin: 'Ana\n', args: ['aula norte']});
  assert.equal(workspace.activeFile, 'Program.cs');
  assert.match(workspace.files[0].content, /Console\.ReadLine/);
  assert.deepEqual(copyWorkspace(workspace), workspace);
  assert.throws(() => copyWorkspace({...workspace, activeFile: 'Otro.cs'}), /Archivo/);
});

test('el puente de C# valida sesión, archivo completo y límites de entrada antes de ejecutar', () => {
  const request: RunRequest = {runId: 'run-1', generation: 1, revision: 3, workspaceId: 'csharp-prueba',
    files: [{path: 'Program.cs', languageId: 'csharp', content: 'System.Console.WriteLine(5);'}], entryFile: 'Program.cs'};
  assert.equal(isRunRequest(request), true);
  assert.equal(isRunRequest({...request, selection: {from: 0, to: 2}}), false);
  assert.equal(isRunRequest({...request, input: {stdin: 'á'.repeat(4097)}}), false);
  assert.equal(isRunRequest({...request, input: {args: ['a'.repeat(257)]}}), false);
  assert.equal(isRunRequest({...request, files: [...request.files, {path: 'Otro.cs', languageId: 'csharp', content: ''}]}), false);
  const bridge = {version: 1, session: 'a', id: 1, command: 'run', payload: request};
  assert.equal(isBridgeRequest(bridge, 'a'), true);
  assert.equal(isBridgeRequest(bridge, 'b'), false);
});

test('la inicialización de C# exige el entorno inscrito y un dataset vacío', async () => {
  const context = resolvePracticeEditorContext(first);
  assert.ok(context?.profile.availability === 'enabled');
  const {environment, schema} = await editorBootstrap(context);
  const value = {profile: context.profile, environment,
    dataset: {reference: context.profile.defaultDataset, bootstrap: '', files: [], schema}};
  assert.ok(isRuntimeContext(value));
  assert.equal(isRuntimeContext({...value, environment: {...environment, version: 'otra'}}), false);
  assert.equal(isRuntimeContext({...value, profile: {...value.profile, defaultExampleId: 'csharp/externo'}}), false);
});

test('el puente descarta otra sesión y rechaza la ejecución para otro borrador', async t => {
  const context = resolvePracticeEditorContext(first);
  assert.ok(context?.profile.availability === 'enabled');
  const {environment, workspace, schema} = await editorBootstrap(context);
  const channel = new MessageChannel();
  const received: string[] = [];
  const analyzed: string[] = [];
  const close = connectCsharpBridge(channel.port2, 'session', async () => ({
    async prepare() {return {roslyn: '5.0.0.0', runtime: '.NET 10.0.16', networkBlocked: true};},
    async run(source) {received.push(source); return {phase: 'execution', stdout: 'Hola', exit: 0};},
    async complete(source, position) {
      analyzed.push(source);
      return {suggestions: {from: position - 3, to: position, items: [{label: 'WriteLine', insertText: 'WriteLine'}]}};
    },
    cancel: () => true, reset() {},
  }));
  t.after(() => {close(); channel.port1.close();});
  const send = (id: number, command: string, payload: unknown, session = 'session') =>
    channel.port1.postMessage({version: 1, session, id, command, payload});
  const result = async () => (await once(channel.port1, 'message'))[0];
  const init = {profile: context.profile, environment, dataset: {reference: workspace.dataset, files: [], schema, bootstrap: ''}};
  send(8, 'init', init, 'otra');
  send(1, 'init', init);
  assert.equal((await result()).id, 1);
  const job = {runId: 'run-1', generation: 2, revision: 4, files: workspace.files, entryFile: workspace.activeFile};
  send(2, 'run', {...job, workspaceId: 'ajeno'});
  assert.equal((await result()).kind, 'failure');
  send(3, 'run', {...job, workspaceId: workspace.id});
  const events = [];
  let message = await result();
  while (message.kind === 'event') {events.push(message.event); message = await result();}
  assert.equal(message.kind, 'result');
  assert.deepEqual(received, [workspace.files[0].content]);
  assert.ok(events.every(event => event.generation === 2 && event.revision === 4 && event.runId === 'run-1'));
  assert.ok(events.some(event => event.type === 'stream' && event.text === 'Hola'));
  const document = 'Console.Wri';
  const completion = {requestId: 's1', workspaceId: workspace.id, file: workspace.activeFile, document,
    position: document.length, generation: job.generation, revision: job.revision, schema};
  send(4, 'complete', {...completion, workspaceId: 'ajeno'});
  assert.equal((await result()).kind, 'failure');
  send(5, 'complete', completion);
  const reply = await result();
  assert.equal(reply.id, 5);
  assert.deepEqual(reply.value, {requestId: 's1', workspaceId: workspace.id, file: 'Program.cs', generation: 2,
    revision: 4, from: 8, to: 11, items: [{label: 'WriteLine', insertText: 'WriteLine'}]});
  assert.deepEqual(analyzed, [document]);
});

test('el rango de Roslyn apunta a Program.cs con CRLF, tabulador, Unicode y #line', () => {
  const source = '#line 900 "otro.cs"\r\n\t/* 🧪 */ int n = "x";';
  const request: RunRequest = {runId: 'run-2', generation: 1, revision: 2, workspaceId: 'a',
    files: [{path: 'Program.cs', languageId: 'csharp', content: source}], entryFile: 'Program.cs'};
  const start = source.lastIndexOf('"x"');
  const [error, end] = csharpEvents(request, {phase: 'compilation',
    diagnostics: [{id: 'CS0029', severity: 'error', message: 'Conversión', line: 900, start, length: 3}]});
  assert.ok(error.type === 'error');
  assert.deepEqual([error.file, error.line, error.column, error.endColumn],
    ['Program.cs', 2, source.split('\r\n')[1].indexOf('"x"') + 1, source.split('\r\n')[1].indexOf('"x"') + 4]);
  assert.ok(end.type === 'end' && end.status === 'error');
});
