import assert from 'node:assert/strict';
import {test} from 'node:test';

const filter = 'csharp/linq/where/filtrar-pendientes';
const report = 'csharp/asincronia-y-concurrencia/cancelacion/informe-cancelable-de-tareas';
const json = 'csharp/biblioteca-estandar/json/serializar-y-leer-una-tarea';
Object.assign(globalThis, {__CSHARP_PRACTICE_PREVIEW__: true, __CSHARP_VERIFIED_RECIPES__: [filter, report, json,
  'csharp/biblioteca-estandar/archivos/escribir-en-directorio-temporal',
  'csharp/biblioteca-estandar/http-client/leer-respuesta-controlada',
  'csharp/asincronia-y-concurrencia/thread/esperar-fin-de-hilo']});
const {resolvePracticeEditorContext} = await import('../src/practice/context.ts');
const {createCsharpDataset} = await import('../src/practice/adapters/csharp/environment.ts');
const {editorBootstrap} = await import('../src/practice/editor-bootstrap.ts');
const {copyWorkspace} = await import('../src/practice/drafts.ts');
const {csharpWebRecipes, csharpRecipePassed} = await import('../scripts/lib/csharp-web-recipes.mjs');
const {isRuntimeContext} = await import('../src/practice/isolation/messages.ts');
const route = (id: string) => '/apuntes/lenguajes/' + id.slice(0, id.lastIndexOf('/'));

test('C# muestra la semilla original solo en recetas verificadas que la contienen', async () => {
  for (const id of [filter, report, json]) {
    const context = resolvePracticeEditorContext(route(id));
    assert.ok(context, id);
    assert.equal(context.profile.defaultExampleId, id);
    const {workspace, schema, environment} = await editorBootstrap(context);
    assert.deepEqual(copyWorkspace(workspace), workspace);
    const dataset = await createCsharpDataset().materialize(workspace.dataset, context.profile.runtimeId, new AbortController().signal);
    assert.deepEqual(dataset.schema, schema);
    assert.equal(dataset.bootstrap, '');
    const runtime = {profile: context.profile, dataset, environment};
    assert.equal(isRuntimeContext(runtime), true);
    if (id === json) {
      assert.deepEqual(dataset.schema.entities, []);
    } else {
      const [tasks, users] = dataset.schema.entities;
      assert.equal(tasks.name, 'tareas');
      assert.equal(tasks.rowCount, 6);
      assert.deepEqual(tasks.preview?.rows[3], [4, 2, 'Leer', 'Low', false, null, '0.5']);
      assert.deepEqual(users.preview?.rows, [[1, 'Ana'], [2, 'Luis'], [3, 'Eva']]);
      assert.match(workspace.files[0].content, /new\(3, "Eva"\)/);
      const incompatible = {id: 'csharp-program', version: 1};
      assert.throws(() => copyWorkspace({...workspace, dataset: incompatible,
        id: JSON.stringify([workspace.toolKey, workspace.profileId, incompatible.id, incompatible.version, id])}), /Clave de borrador/);
      assert.equal(isRuntimeContext({...runtime, profile: {...context.profile, defaultDataset: incompatible},
        dataset: {...dataset, reference: incompatible}}), false);
    }
  }
  for (const group of ['linq/group-by', 'biblioteca-estandar/archivos', 'biblioteca-estandar/http-client', 'asincronia-y-concurrencia/thread']) {
    assert.equal(resolvePracticeEditorContext('/apuntes/lenguajes/csharp/' + group), null);
  }
});

test('C# acredita resultados editados, espera real y ubicación de advertencias del bloque C', async () => {
  const recipes = await csharpWebRecipes();
  const where = recipes.find(recipe => recipe.id === filter);
  assert.equal(where?.edited.expected.stdout, 'Pendientes: 3,6\nAna: 1\nVencidas: 0\n');
  const delayed = recipes.find(recipe => recipe.id.endsWith('/encadenar-esperas'));
  assert.match(delayed?.edited.source ?? '', /await Task\.Delay\(80\)/);
  const edited = recipes.find(recipe => recipe.id === json)?.edited;
  assert.ok(edited);
  const expected = edited.expected;
  const result = {phase: 'execution', exit: 0, stderr: '', stdout: 'Nombre en JSON: titulo\nRecuperada: LEER\nJSON inválido\n'};
  assert.equal(csharpRecipePassed(result, expected), false);
  const warning = {id: 'CS8602', severity: 'warning', line: 8, column: 33, start: 1, length: 5};
  assert.equal(csharpRecipePassed({...result, diagnostics: [{...warning, column: 0}]}, expected), false);
  assert.equal(csharpRecipePassed({...result, diagnostics: [warning]}, expected), true);
});
