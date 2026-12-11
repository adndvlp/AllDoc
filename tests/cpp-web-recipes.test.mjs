import assert from 'node:assert/strict';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import docusaurusUtils from '@docusaurus/utils';
import {cppBrowserConfigurations, cppWebRecipes, verifiedCppRecipes} from '../scripts/lib/cpp-web-recipes.mjs';

const promoted = 'cpp/algoritmos-stl/sort/biblioteca-generica';
const recipes = cppWebRecipes();
globalThis.__CPP_VERIFIED_RECIPES__ = recipes.map(({id}) => id);

test('solo la receta acreditada de la ficha abre el editor con la semilla del inventario', async () => {
  const {cppPracticeExample, cppProfile} = await import('../src/practice/adapters/cpp/environment.ts');
  const {bootstrapCpp} = await import('../src/practice/adapters/cpp/notes.ts');
  const conceptId = 'lenguajes/cpp/algoritmos-stl/sort';
  assert.equal(cppPracticeExample(conceptId), promoted);
  const {workspace} = await bootstrapCpp({conceptId, conceptSlug: '/apuntes/' + conceptId,
    toolKey: cppProfile.toolKey, profile: {...cppProfile, defaultExampleId: promoted}, workspaceKey: 'reto'});
  assert.equal(workspace.activeFile, 'main.cpp');
  assert.equal(workspace.input.stdin, '1 "Sensor" 12500 2\n2 "Cable USB" 3500 3\n3 "Adaptador" 12500 0\n');
  assert.match(workspace.files[0].content, /std::sort/);
  await assert.rejects(bootstrapCpp({conceptId, conceptSlug: '/apuntes/' + conceptId, toolKey: cppProfile.toolKey,
    profile: {...cppProfile, defaultExampleId: 'cpp/algoritmos-stl/sort/ordenar-con-empates'}, workspaceKey: 'otro'}), /incompatible/);
  assert.equal(cppPracticeExample('lenguajes/cpp/ejemplo-ausente/definicion'), undefined);
  assert.equal(cppPracticeExample('lenguajes/cpp/excepciones/throw'), undefined);
  assert.equal(cppPracticeExample('lenguajes/cpp/archivos/fstream'), undefined);
  assert.equal(cppPracticeExample('lenguajes/cpp/colecciones-basicas/definicion'), undefined);
});

test('cada candidata carga su código publicado y el frame acepta su contexto', async () => {
  const {cppProfile, cppSchema, cppEnvironment, cppDataset} = await import('../src/practice/adapters/cpp/environment.ts');
  const {bootstrapCpp} = await import('../src/practice/adapters/cpp/notes.ts');
  const {isRuntimeContext} = await import('../src/practice/isolation/messages.ts');
  assert.equal(new Set(recipes.map(({id}) => id.slice(0, id.lastIndexOf('/')))).size, recipes.length);
  for (const {id, code, input} of recipes) {
    const conceptId = 'lenguajes/' + id.slice(0, id.lastIndexOf('/'));
    const profile = {...cppProfile, defaultExampleId: id};
    const {workspace} = await bootstrapCpp({conceptId, conceptSlug: '/apuntes/' + conceptId,
      toolKey: cppProfile.toolKey, profile, workspaceKey: id});
    assert.deepEqual(workspace.files, [{path: 'main.cpp', languageId: 'cpp', content: code}], id);
    assert.deepEqual(workspace.input, input, id);
    assert.equal(isRuntimeContext({profile, environment: cppEnvironment,
      dataset: {reference: cppDataset, bootstrap: '', files: [], schema: cppSchema}}), true, id);
  }
});

test('una salida fallida, una matriz incompleta o un hash anterior impiden habilitar la receta', () => {
  const selected = recipes.slice(0, 2);
  const rows = Object.fromEntries(selected.map(({id, hash, expected: {stdout, stderr, status}}) => [id, {hash,
    result: {phase: 'execution', stdout, stderr, exit: status, memoryBytes: 65536, wasmSha256: 'a'.repeat(64), imports: []}}]));
  const browsers = cppBrowserConfigurations.map(configuration => {
    const [engine, profile] = configuration.split('/');
    return {engine, profile, version: 'fixture', toolchain: {clang: '20.1.2', lld: '20.1.2'}, results: structuredClone(rows)};
  });
  const report = {runtime: 'actual', browsers};
  const [first, second] = Object.keys(rows);
  assert.deepEqual(verifiedCppRecipes(report, selected, 'actual'), [first, second]);
  assert.deepEqual(verifiedCppRecipes({...report, browsers: browsers.slice(1)}, selected, 'actual'), []);
  assert.deepEqual(verifiedCppRecipes({...report, browsers: [...browsers, browsers[0]]}, selected, 'actual'), []);
  assert.deepEqual(verifiedCppRecipes(report, selected, 'anterior'), []);
  browsers[0].results[second].result.exit = 7;
  assert.deepEqual(verifiedCppRecipes(report, selected, 'actual'), [first]);
  browsers[1].results[first].hash = 'anterior';
  assert.deepEqual(verifiedCppRecipes(report, selected, 'actual'), []);
});

test('Docusaurus incorpora la misma lista verificada al servidor y al cliente', async () => {
  const {plugins} = await docusaurusUtils.loadFreshModule(fileURLToPath(new URL('../docusaurus.config.ts', import.meta.url)));
  const plugin = plugins.find(entry => typeof entry === 'function' && entry.name === 'noteBodyChunks')();
  const definitions = [true, false].map(isServer => plugin.configureWebpack({}, isServer).plugins[0].definitions);
  const recipes = JSON.parse(definitions[0].__CPP_VERIFIED_RECIPES__);
  assert.ok(Array.isArray(recipes));
  assert.equal(definitions[0].__CPP_VERIFIED_RECIPES__, definitions[1].__CPP_VERIFIED_RECIPES__);
});
