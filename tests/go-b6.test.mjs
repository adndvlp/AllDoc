import assert from 'node:assert/strict';
import {test} from 'node:test';
import {goRecipeCases} from '../scripts/lib/go-browser-recipes.mjs';
import {recipeVerdict} from '../scripts/lib/go-verify-browser-recipes.mjs';

const scan = 'go/entrada-salida/scan/sumar-entrada';
const args = 'go/entrada-salida/argumentos/leer-argumentos';
const files = 'go/entrada-salida/archivos/guardar-resumen';
const json = 'go/biblioteca/json/leer-inventario-json';
const csv = 'go/biblioteca/csv/leer-inventario-csv';
const recorder = 'go/http/httptest/grabar-respuesta';

test('B6 acredita entradas, archivos y HTTP en memoria con sus resultados exactos', () => {
  const found = new Map(goRecipeCases().map(recipe => [recipe.id, recipe]));
  assert.deepEqual(found.get(scan)?.input, {stdin: '4\n7\n'});
  assert.deepEqual(found.get(args)?.input, {args: ['-id', '3']});
  assert.equal(found.get(json)?.files[0].path, 'datos/productos.json');
  assert.equal(found.get(csv)?.files[0].path, 'datos/productos.csv');
  assert.equal(found.get('go/biblioteca/json/rechazar-json')?.files[0].path, 'datos/productos-invalido.json');
  assert.equal(found.get('go/biblioteca/csv/rechazar-csv')?.files[0].path, 'datos/productos-invalido.csv');
  assert.equal(found.get(recorder)?.expected.stdout, '200 disponible\nPan 7\n404\nproducto no encontrado\n');
  const expected = found.get(files);
  const output = {phase: 'execute', exit: 0, stdout: 'Pan: 7\n', stderr: ''};
  assert.equal(recipeVerdict(output, expected), false, 'stdout por sí solo no acredita la escritura');
  assert.equal(recipeVerdict({...output, files: [{path: 'resumen.txt', bytes: Uint8Array.from(Buffer.from('Pan: 7\n'))}]}, expected), true);
  assert.ok([...found.keys()].every(id => !/^go\/(http\/(cliente|servidor|database-sql)|plataformas|entrada-salida\/fs-embed)\//.test(id)));
});

test('B6 abre el main.go acreditado y conserva la revisión de stdin y argv en el protocolo', async () => {
  Object.assign(globalThis, {__GO_PRACTICE_PREVIEW__: true, __GO_VERIFIED_RECIPES__: [
    scan, args, files, json, csv, recorder, 'go/http/servidor/servir-inventario',
  ]});
  const {resolvePracticeEditorContext} = await import('../src/practice/context.ts');
  const {editorBootstrap} = await import('../src/practice/editor-bootstrap.ts');
  const {copyWorkspace} = await import('../src/practice/drafts.ts');
  const {isRunRequest, isRuntimeContext} = await import('../src/practice/isolation/messages.ts');
  const {createGoDataset} = await import('../src/practice/adapters/go/environment.ts');
  const open = path => resolvePracticeEditorContext('/apuntes/lenguajes/go/' + path);
  const context = open('entrada-salida/scan');
  assert.ok(context, 'Falta la receta acreditada de stdin');
  const {workspace} = await editorBootstrap(context);
  assert.deepEqual(workspace.input, {stdin: '4\n7\n'});
  const edited = copyWorkspace({...workspace, revision: 1, input: {stdin: '9\n13'}});
  assert.deepEqual(edited.input, {stdin: '9\n13'});
  const request = {runId: 'run-1', generation: 1, revision: edited.revision, workspaceId: edited.id,
    entryFile: edited.activeFile, files: edited.files, input: edited.input};
  assert.equal(isRunRequest(request), true);
  assert.equal(isRunRequest({...request, input: {stdin: 'é'.repeat(16_385)}}), false);
  const cli = await editorBootstrap(open('entrada-salida/argumentos'));
  assert.deepEqual(cli.workspace.input, {args: ['-id', '3']});
  const jsonContext = open('biblioteca/json');
  const {environment} = await editorBootstrap(jsonContext);
  const dataset = await createGoDataset().materialize(jsonContext.profile.defaultDataset, jsonContext.profile.runtimeId, new AbortController().signal);
  assert.equal(dataset.files[0].path, 'datos/productos.json');
  assert.equal(JSON.parse(new TextDecoder().decode(dataset.files[0].bytes)).length, 5);
  const init = {profile: jsonContext.profile, environment, dataset};
  assert.equal(isRuntimeContext(init), true);
  assert.equal(isRuntimeContext({...init, dataset: {...dataset, files: [{...dataset.files[0], path: 'datos/otro.json'}]}}), false);
  assert.equal(open('http/servidor'), null);
  assert.equal(open('plataformas/cgo'), null);
});
