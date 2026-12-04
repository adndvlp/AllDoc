import assert from 'node:assert/strict';
import {test} from 'node:test';
import {resolvePracticeEditorContext} from '../src/practice/context.ts';
import {editorBootstrap} from '../src/practice/editor-bootstrap.ts';
import {isRunRequest, isRuntimeContext} from '../src/practice/isolation/messages.ts';
import {cEvents} from '../src/practice/adapters/c/events.ts';
import {eventBytes, isRuntimeEvent} from '../src/practice/protocol.ts';
import {CompletionContext} from '@codemirror/autocomplete';
import {EditorState} from '@codemirror/state';
import {cSuggestions} from '../src/practice/adapters/c/completion.ts';
import {copyWorkspace, createDraftStore} from '../src/practice/drafts.ts';
import {engineFixture, memoryRepository, until} from './fixtures/practice-session.ts';
import {createCDataset} from '../src/practice/adapters/c/environment.ts';
import {cPracticeExampleIds} from '../src/practice/adapters/c/examples.ts';
import {createPracticeRegistry} from '../src/practice/registry.ts';
import {createPracticeSessionManager} from '../src/practice/session-manager.ts';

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
  assert.ok(resolvePracticeEditorContext(root + 'punteros/indireccion'));
  assert.equal(resolvePracticeEditorContext(root + 'entrada-estandar/gets-historico'), null);
  assert.equal(resolvePracticeEditorContext(root + 'tipos-datos/cast'), null);
  const {workspace, environment} = await editorBootstrap(first!);
  assert.equal(workspace.activeFile, 'main.c');
  assert.match(workspace.files[0].content, /cantidad \* 2/);
  assert.ok(isRuntimeContext({profile: first!.profile, environment, dataset: {
    reference: first!.profile.defaultDataset, bootstrap: '', files: [], schema: {version: 0, entities: []},
  }}));
});

test('C acredita la entrada por ficha y conserva ediciones y recuperación al guardar', async () => {
  const seed = async (path: string) => (await editorBootstrap(resolvePracticeEditorContext(root + path)!)).workspace;
  const line = await seed('entrada-estandar/fgets');
  const args = await seed('funciones/argc-argv');
  assert.deepEqual(line.input, {stdin: 'hola\n'});
  assert.deepEqual(args.input, {args: ['cuaderno']});
  assert.equal(copyWorkspace(await seed('control-flujo/for')).input, undefined);
  const {repository} = memoryRepository();
  const store = createDraftStore(() => repository);
  await store.load(line);
  await store.load(args);
  const edited = store.editInput(line.id, {stdin: ''});
  assert.equal(edited.revision, 1);
  assert.equal(store.editInput(line.id, {stdin: ''}), edited);
  assert.deepEqual(store.get(args.id)?.workspace.input, {args: ['cuaderno']});
  await store.flush(line.id);
  const reopened = createDraftStore(() => repository);
  assert.deepEqual((await reopened.load(line)).workspace.input, {stdin: ''});
  reopened.replace(line.id, line);
  assert.deepEqual(reopened.restorePrevious(line.id).input, {stdin: ''});
  assert.throws(() => copyWorkspace({...line, input: {args: ['a\0b']}}), /Argumentos/);
  await reopened.close();
  await store.close();
});

test('C17 habilita ejemplos autocontenidos de estructuras, memoria y biblioteca estándar', async () => {
  for (const [path, code] of [
    ['tipos-agregados/arrays-struct', 'total_centavos'],
    ['tipos-agregados/tipos-incompletos', 'sizeof *lote'],
    ['memoria-dinamica/malloc', 'malloc(sizeof *producto)'],
    ['memoria-dinamica/realloc', '? rechazar : realloc'],
    ['memoria-dinamica/matrices-dinamicas', 'fila * columnas'],
    ['biblioteca-estandar/math', 'pow(valor, 2.0)'],
    ['biblioteca-estandar/qsort', 'qsort(datos, cantidad'],
    ['biblioteca-estandar/bsearch', 'bsearch(&consultas'],
  ]) {
    const context = resolvePracticeEditorContext(root + path);
    assert.ok(context, path);
    const {workspace} = await editorBootstrap(context);
    assert.equal(workspace.activeFile, 'main.c', path);
    assert.ok(workspace.files[0].content.includes(code), path);
    assert.equal(workspace.input, undefined, path);
  }
  const copy = await editorBootstrap(resolvePracticeEditorContext(root + 'memoria-dinamica/arrays-dinamicos')!);
  assert.deepEqual(copy.workspace.input, {args: ['dos cajas']});
  for (const path of ['archivos/archivo-formato', 'biblioteca-estandar/indice-cabeceras',
    'biblioteca-estandar/complex-tgmath', 'biblioteca-estandar/texto-localizacion']) {
    assert.equal(resolvePracticeEditorContext(root + path), null, path);
  }
});

test('cada práctica de archivos abre su semilla de C, separada del código y del resto de fichas', async () => {
  const binary = resolvePracticeEditorContext(root + 'archivos/fread-fwrite');
  const text = resolvePracticeEditorContext(root + 'archivos/texto-lineas');
  assert.ok(binary && text);
  assert.notEqual(binary.profile.defaultDataset.id, text.profile.defaultDataset.id);
  const {workspace, environment} = await editorBootstrap(binary);
  assert.deepEqual(workspace.files.map(({path}) => path), ['main.c']);
  assert.deepEqual(copyWorkspace(workspace).dataset, binary.profile.defaultDataset);
  const adapter = createCDataset();
  const materialize = () => adapter.materialize(binary.profile.defaultDataset, 'c-browsercc', new AbortController().signal);
  const dataset = await materialize();
  assert.deepEqual(dataset.files, [{path: 'datos/medidas.bin', bytes: Uint8Array.of(0, 15, 1, 44)}]);
  assert.ok(isRuntimeContext({profile: binary.profile, environment, dataset}));
  dataset.files[0].bytes[0] = 255;
  assert.equal((await materialize()).files[0].bytes[0], 0);
  assert.equal(isRuntimeContext({profile: binary.profile, environment,
    dataset: {...dataset, files: [{path: '../medidas.bin', bytes: Uint8Array.of(1)}]}}), false);
});

test('el editor carga los ejemplos acreditados de algoritmos y estructuras', async () => {
  const ids = cPracticeExampleIds.filter(id => /^c\/(algoritmos|estructuras-datos)\//.test(id));
  assert.equal(ids.length, 24);
  for (const id of ids) {
    const context = resolvePracticeEditorContext(root + id.slice(2, id.lastIndexOf('/')));
    assert.ok(context, id);
    const {workspace} = await editorBootstrap(context);
    assert.match(workspace.files[0].content, /int main\(/, id);
  }
});

test('los proyectos cortos de C abren código y datos propios, y el proyecto Make tiene descarga local', async () => {
  const stats = resolvePracticeEditorContext(root + 'proyectos-practicos/estadisticas-inventario');
  const words = resolvePracticeEditorContext(root + 'proyectos-practicos/frecuencias-palabras');
  assert.ok(stats && words);
  assert.equal(resolvePracticeEditorContext(root + 'proyectos-practicos/inventario-persistente'), null);
  assert.notEqual(stats.workspaceKey, words.workspaceKey);
  assert.match((await editorBootstrap(stats)).workspace.files[0].content, /precio_centavos/);
  const {workspace, environment} = await editorBootstrap(words);
  assert.match(workspace.files[0].content, /datos\/palabras\.txt/);
  const dataset = await createCDataset().materialize(workspace.dataset, 'c-browsercc', new AbortController().signal);
  assert.deepEqual(dataset.files, [{
    path: 'datos/palabras.txt', bytes: new TextEncoder().encode('c memoria c\narray memoria\n'),
  }]);
  assert.ok(isRuntimeContext({profile: words.profile, environment, dataset}));
});

test('el editor de C habilita las recetas compatibles y remite C23 y las APIs nativas al entorno local', async () => {
  for (const [path, token] of [
    ['c-moderno/definicion', '__STDC_VERSION__'], ['c-moderno/c99', '[3] = 5'],
    ['c-moderno/generic', '_Generic'], ['c-moderno/static-assert', '_Static_assert'],
    ['c-moderno/alignas', '_Alignas'], ['c-moderno/version-deteccion', '__STDC_VERSION__'],
    ['concurrencia-plataformas/definicion', 'struct Trabajo'], ['concurrencia-plataformas/atomicos', 'atomic_fetch_add_explicit'],
  ]) {
    const context = resolvePracticeEditorContext(root + path);
    assert.ok(context, path);
    const {workspace} = await editorBootstrap(context);
    assert.ok(workspace.files[0].content.includes(token), path);
  }
  for (const path of [
    'c-moderno/c23-bool-nullptr', 'c-moderno/c23-inferencia', 'c-moderno/c23-constantes',
    'c-moderno/c23-literales', 'c-moderno/c23-atributos-embed', 'c-moderno/c23-biblioteca',
    'concurrencia-plataformas/threads', 'concurrencia-plataformas/thread-local',
    'concurrencia-plataformas/senales-saltos', 'concurrencia-plataformas/posix-sockets',
    'concurrencia-plataformas/windows-consola', 'concurrencia-plataformas/bibliotecas-externas',
    'concurrencia-plataformas/freestanding', 'concurrencia-plataformas/webassembly',
  ]) {
    assert.equal(resolvePracticeEditorContext(root + path), null, path);
  }
});

test('C17 comunica resultados binarios y eliminaciones con la identidad de la ejecución', () => {
  const request = {runId: 'archivos', generation: 4, workspaceId: 'c-demo', revision: 6, entryFile: 'main.c',
    files: [{path: 'main.c', languageId: 'c', content: 'int main(void) {return 0;}'}]};
  const files = [{path: 'copia.bin', bytes: Uint8Array.of(0, 15, 1, 44)}, {path: 'datos/origen.bin', bytes: null}];
  const events = cEvents(request, {phase: 'execution', exit: 0, files});
  const event = events.find(item => item.type === 'c-files');
  assert.ok(event);
  assert.deepEqual(event.files, files);
  assert.ok(isRuntimeEvent(event, request));
  assert.ok(!isRuntimeEvent({...event, revision: 5}, request));
  for (const invalid of [[...files, files[0]], [{path: '/datos/a', bytes: null}], [{path: 'datos/../a', bytes: null}],
    [{path: 'copia.bin', bytes: new Uint8Array(1_048_577)}], [{path: 'foo', bytes: [1, 2]}]]) {
    assert.ok(!isRuntimeEvent({...event, files: invalid}, request));
  }
  assert.ok(eventBytes({...event, files: [{path: 'dato.bin', bytes: new Uint8Array(1_048_576)}]}, new TextEncoder()) < 1_049_600);
});

test('la sesión C conserva la edición al reiniciar y descarta archivos al cambiar de ficha', async () => {
  const binary = resolvePracticeEditorContext(root + 'archivos/fread-fwrite')!;
  const lines = resolvePracticeEditorContext(root + 'archivos/texto-lineas')!;
  assert.ok(binary.profile.availability === 'enabled');
  const engine = engineFixture();
  const drafts = createDraftStore(() => memoryRepository().repository);
  const registry = createPracticeRegistry([{profile: binary.profile, loaders: {
    runtime: async () => engine.factories.createRuntime,
    completion: async () => engine.factories.createCompletion,
    dataset: async () => createCDataset,
  }}]);
  const manager = createPracticeSessionManager({registry, drafts, bootstrap: editorBootstrap});
  try {
    await manager.setContext(binary);
    await manager.open();
    const seed = manager.getSnapshot().dataFiles;
    assert.deepEqual(seed?.map(file => file.path), ['datos/medidas.bin']);
    const run = manager.execute();
    await until(() => engine.calls.runs.length === 1);
    engine.emit(0, {type: 'c-files', files: [{path: 'copia.bin', bytes: Uint8Array.of(0, 15, 1, 44)}]});
    engine.emit(0, {type: 'end', status: 'success', environmentReset: false});
    await run;
    assert.ok(manager.getSnapshot().events.some(event => event.type === 'c-files'));
    const edited = 'int main(void) { return 5; }';
    manager.edit('main.c', edited);
    await manager.resetEnvironment();
    assert.equal(manager.getSnapshot().draft?.workspace.files[0].content, edited);
    assert.deepEqual(manager.getSnapshot().dataFiles, seed);
    assert.deepEqual(manager.getSnapshot().events, []);
    await manager.setContext(lines);
    assert.deepEqual(manager.getSnapshot().dataFiles?.map(file => file.path), ['datos/palabras.txt']);
    assert.deepEqual(manager.getSnapshot().events, []);
    await manager.setContext(binary);
    assert.equal(manager.getSnapshot().draft?.workspace.files[0].content, edited);
    assert.deepEqual(manager.getSnapshot().dataFiles, seed);
  } finally {
    await manager.dispose();
    await drafts.close();
  }
});

test('el puente de C valida unidades completas, rutas y cuotas UTF-8 del proyecto', () => {
  const file = {path: 'main.c', languageId: 'c', content: 'int main(void) {return 0;}'};
  const request = {runId: 'uno', generation: 0, workspaceId: 'c-demo', revision: 0, entryFile: 'main.c', files: [file]};
  assert.ok(isRunRequest(request));
  assert.ok(!isRunRequest({...request, selection: {from: 0, to: 5}}));
  assert.ok(!isRunRequest({...request, entryFile: 'otra.c', files: [{...file, path: 'otra.c'}]}));
  const header = {...file, path: 'datos/ajuste.h', content: '#define AJUSTE 3'};
  const implementation = {...file, path: 'src/aux.c', content: 'int ajuste(void) {return 3;}'};
  const project = [file, header, implementation];
  assert.ok(isRunRequest({...request, files: project}));
  for (const path of ['../aux.c', 'x/../aux.c', '/aux.c', 'src\\aux.c', '@ajuste.c', 'aux.cpp', 'Makefile', 'bin.o']) {
    assert.ok(!isRunRequest({...request, files: [file, {...implementation, path}]}), path);
  }
  assert.ok(!isRunRequest({...request, files: project, entryFile: header.path}));
  assert.ok(!isRunRequest({...request, files: [file, header, header]}));
  assert.ok(!isRunRequest({...request, files: [file, {...header, content: 'é'.repeat(32 * 1024 + 1)}]}));
  const full = Array.from({length: 4}, (_, index) => ({...file,
    path: index === 0 ? 'main.c' : 'extra' + index + '.h', content: 'x'.repeat(64 * 1024)}));
  assert.ok(isRunRequest({...request, files: full}));
  assert.ok(!isRunRequest({...request, files: [...full, header]}));
  assert.ok(!isRunRequest({...request, files: [file, ...Array.from({length: 4}, (_, i) => ({...file, path: 'unit' + i + '.c'}))]}));
  assert.ok(!isRunRequest({...request, files: [{...file, content: 'é'.repeat(32 * 1024 + 1)}]}));
  assert.ok(isRunRequest({...request, input: {stdin: '', args: ['', 'más de uno']}}));
  for (const input of [null, [], {stdin: 'é'.repeat(16 * 1024 + 1)}, {args: ['é'.repeat(4096)]},
    {args: Array(33).fill('')}, {args: ['a\0b']}, {args: Array(1)}, {ruta: 'externa'}]) {
    assert.equal(isRunRequest({...request, input}), false, JSON.stringify(input));
  }
  assert.ok(!isRunRequest({...request, files: [{...file, languageId: 'sql'}], input: {stdin: 'texto'}}));
});

test('el editor de C carga sus cabeceras y conserva las revisiones al cambiar de archivo', async () => {
  const context = resolvePracticeEditorContext(root + 'compilacion-proyectos/compilacion-separada');
  assert.ok(context?.profile.availability === 'enabled' && context.profile.capabilities.multipleFiles);
  const {workspace, environment} = await editorBootstrap(context);
  assert.deepEqual(workspace.files.map(file => file.path), ['main.c', 'subtotal.h', 'subtotal.c']);
  assert.equal(workspace.activeFile, 'main.c');
  const drafts = createDraftStore(() => memoryRepository().repository);
  const engine = engineFixture();
  const registry = createPracticeRegistry([{profile: context.profile, loaders: {
    runtime: async () => engine.factories.createRuntime,
    completion: async () => engine.factories.createCompletion,
    dataset: async () => createCDataset,
  }}]);
  const manager = createPracticeSessionManager({registry, drafts, bootstrap: editorBootstrap});
  try {
    await manager.setContext(context);
    await manager.open();
    const edited = manager.edit('subtotal.c', 'int subtotal(int a, int b) { return a * b + 1; }');
    const selected = manager.selectFile('subtotal.h');
    assert.ok(selected);
    assert.notEqual(edited.revision, workspace.revision);
    assert.equal(selected.revision, edited.revision);
    assert.equal(selected.activeFile, 'subtotal.h');
    assert.equal(selected.files[2].content, edited.files[2].content);
    const run = manager.execute({from: 0, to: 2});
    await until(() => engine.calls.runs.length === 1);
    const request = engine.calls.runs[0];
    engine.emit(0, {type: 'end', status: 'success', environmentReset: false});
    await run;
    assert.equal(request.entryFile, 'main.c');
    assert.equal(request.selection, undefined);
    assert.deepEqual(request.files, edited.files);
    const dataset = await createCDataset().materialize(context.profile.defaultDataset, 'c-browsercc', AbortSignal.timeout(2_000));
    assert.ok(isRuntimeContext({profile: context.profile, dataset, environment}));
    const legacy = resolvePracticeEditorContext(compilation)!;
    const {workspace: single} = await editorBootstrap(legacy);
    assert.deepEqual(copyWorkspace(single).files.map(file => file.path), ['main.c']);
    assert.equal(legacy.profile.capabilities.multipleFiles, false);
    assert.equal(isRuntimeContext({profile: {...legacy.profile, capabilities: {...legacy.profile.capabilities, multipleFiles: true}},
      dataset, environment}), false);
  } finally {
    await manager.dispose();
    await drafts.close();
  }
});

test('los diagnósticos de C se ubican en el archivo real de la unidad o de la cabecera', () => {
  const request = {runId: 'proyecto', generation: 1, revision: 2, workspaceId: 'c-demo', entryFile: 'main.c',
    files: [{path: 'main.c', languageId: 'c', content: 'int main(void) {return 0;}'},
      {path: 'src/subtotal.c', languageId: 'c', content: '/*😀*/ ausente'},
      {path: 'subtotal.h', languageId: 'c', content: '#error Cabecera incorrecta'}]};
  const log = '/project/src/subtotal.c:1:10:{1:10-1:17}: error: ausente\n'
    + '/project/subtotal.h:1:2: error: Cabecera incorrecta\n/include/subtotal.h:1:2: error: otro';
  const events = cEvents(request, {phase: 'compile', diagnostic: {stderr: log}});
  assert.deepEqual(events.flatMap(event => event.type === 'error' ? [[event.file, event.column]] : []),
    [['src/subtotal.c', 8], ['subtotal.h', 2]]);
  assert.ok(events.every(event => isRuntimeEvent(event, request)));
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
  const warning = cEvents(request, {phase: 'execution', exit: 0,
    diagnostic: {stderr: '/main.c:1:10:{1:10-1:17}: warning: prueba'}});
  assert.deepEqual(warning.find(event => event.type === 'warning'), {
    protocolVersion: 1, runId: 'uno', generation: 2, revision: 1,
    type: 'warning', message: 'Advertencia de compilación. prueba', file: 'main.c', line: 1, column: 8, endColumn: 15,
  });
  assert.ok(warning.every(event => isRuntimeEvent(event, request)));
  const end = warning.at(-1);
  assert.equal(end?.type === 'end' && end.status, 'success');
});

test('las sugerencias de C17 completan el token y distinguen la cabecera de una llamada', async () => {
  const suggestions = (doc: string, at = doc.length) => cSuggestions(new CompletionContext(EditorState.create({doc}), at, true));
  const call = await suggestions('    pri');
  assert.equal(call?.from, 4);
  assert.ok(call?.options.some(option => option.label === 'printf' && option.detail?.includes('<stdio.h>')));
  assert.ok(!call?.options.some(option => ['class', 'namespace', 'std::'].includes(option.label)));
  const header = await suggestions('#include <st');
  assert.equal(header?.from, 9);
  assert.ok(header?.options.some(option => option.label === '<string.h>'));
  const middle = await suggestions('  strl_borrador(texto)', 6);
  assert.equal(middle?.from, 2);
  assert.equal(middle?.to, 15);
  assert.equal(middle?.filter, false);
  assert.ok(middle?.options.every(option => option.label.startsWith('strl')));
  assert.ok(middle?.options.some(option => option.label === 'strlen' && option.detail?.includes('<string.h>')));
  const completeHeader = await suggestions('#include <string.h> // cabecera', 12);
  assert.equal(completeHeader?.to, 19);

  const prefix = '#include <stri';
  const source = prefix + '_borrador.h> // cabecera';
  const partialHeader = await suggestions(source, prefix.length);
  const match = partialHeader?.options.find(option => option.label === '<string.h>');
  assert.ok(partialHeader && match);
  assert.equal(source.slice(0, partialHeader.from) + match.label + source.slice(partialHeader.to),
    '#include <string.h> // cabecera');
});

test('C17 sugiere cabeceras y firmas comprobadas del bloque C', async () => {
  const suggestions = (doc: string) => cSuggestions(new CompletionContext(EditorState.create({doc}), doc.length, true));
  const functions = await suggestions('');
  for (const [label, header] of [['realloc', 'stdlib.h'], ['qsort', 'stdlib.h'], ['bsearch', 'stdlib.h'],
    ['sqrt', 'math.h'], ['offsetof', 'stddef.h'], ['SIZE_MAX', 'stdint.h'], ['va_arg', 'stdarg.h']]) {
    assert.ok(functions?.options.some(option => option.label === label && option.detail?.includes(`<${header}>`)), label);
  }
  assert.ok(!functions?.options.some(option => ['fopen', 'tmpfile', 'csqrt'].includes(option.label)));
  const headers = await suggestions('#include <');
  for (const label of ['<math.h>', '<stddef.h>', '<stdint.h>', '<stdarg.h>']) {
    assert.ok(headers?.options.some(option => option.label === label), label);
  }
});
