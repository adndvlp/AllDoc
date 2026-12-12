import assert from 'node:assert/strict';
import {test} from 'node:test';

test('la vista previa ofrece solo recetas B2–B3 acreditadas y carga su propio capítulo', async () => {
  const ids = ['go/slices/append/agregar-elementos', 'go/interfaces/nil-tipado/detectar-nil-tipado'];
  Object.assign(globalThis, {__GO_PRACTICE_PREVIEW__: true, __GO_VERIFIED_RECIPES__: [...ids,
    'go/pruebas/testing/ajena']});
  const {resolvePracticeEditorContext} = await import('../src/practice/context.ts');
  const {editorBootstrap} = await import('../src/practice/editor-bootstrap.ts');
  const {copyWorkspace} = await import('../src/practice/drafts.ts');
  for (const id of ids) {
    const context = resolvePracticeEditorContext('/apuntes/lenguajes/' + id.slice(0, id.lastIndexOf('/')));
    assert.ok(context, 'No abre la receta acreditada ' + id);
    assert.equal(context.profile.defaultExampleId, id);
    const seed = await editorBootstrap(context);
    assert.equal(seed.workspace.activeFile, 'main.go');
    assert.equal(copyWorkspace(seed.workspace).id, context.workspaceKey);
    assert.match(seed.workspace.files[0].content, /package main/);
  }
  assert.equal(resolvePracticeEditorContext('/apuntes/lenguajes/go/arrays/definicion'), null);
  assert.equal(resolvePracticeEditorContext('/apuntes/lenguajes/go/concurrencia/goroutines'), null);
  assert.equal(resolvePracticeEditorContext('/apuntes/lenguajes/go/pruebas/testing'), null);
});

test('la acreditación comprueba cada receta y descarta evidencia ajena, desactualizada o parcial', async () => {
  const {goRecipeCases, verifiedGoRecipes, goRecipeFingerprint} = await import('../scripts/lib/go-browser-recipes.mjs');
  const recipes = goRecipeCases().filter(({id}) => /^go\/(?:texto|arrays|slices|mapas|punteros|estructuras|metodos|interfaces|errores|genericos)\//.test(id));
  assert.equal(recipes.length, 93);
  assert.equal(recipes.filter(({kind}) => kind === 'diagnostico').length, 4);
  const recipe = recipes.find(({id}) => id === 'go/genericos/metodos-genericos/transformar-caja');
  assert.ok(recipe);
  const proof = {version: '1.27.4', target: 'wasip1/wasm', fingerprint: goRecipeFingerprint(),
    engines: {chromium: 'versión', firefox: 'versión', webkit: 'versión'}, native: true,
    recipes: {[recipe.id]: recipe.sha256, 'go/concurrencia/goroutines/ajena': recipe.sha256}};
  assert.deepEqual(verifiedGoRecipes(proof, recipes), [recipe.id]);
  assert.deepEqual(verifiedGoRecipes({...proof, engines: {chromium: 'versión', webkit: 'versión'}}, recipes), []);
  assert.deepEqual(verifiedGoRecipes({...proof, fingerprint: '0'.repeat(64)}, recipes), []);
  assert.deepEqual(verifiedGoRecipes({...proof, recipes: {[recipe.id]: '0'.repeat(64)}}, recipes), []);
});
