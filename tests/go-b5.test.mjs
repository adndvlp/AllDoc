import assert from 'node:assert/strict';
import {test} from 'node:test';

const pool = 'go/canales/worker-pool/procesar-inventario';
const cancelled = 'go/tiempo-cancelacion/with-cancel/confirmar-cancelacion';
const blocked = 'go/concurrencia/deadlocks/reproducir-bloqueo';

test('B5 abre el main.go acreditado del inventario y conserva el detector de carreras en terminal', async () => {
  Object.assign(globalThis, {__GO_PRACTICE_PREVIEW__: true, __GO_VERIFIED_RECIPES__: [
    pool, cancelled, 'go/concurrencia/race/corregir-race',
  ]});
  const {resolvePracticeEditorContext} = await import('../src/practice/context.ts');
  const {editorBootstrap} = await import('../src/practice/editor-bootstrap.ts');
  const {copyWorkspace} = await import('../src/practice/drafts.ts');
  const context = resolvePracticeEditorContext('/apuntes/lenguajes/go/canales/worker-pool');
  assert.ok(context, 'Falta la receta acreditada del inventario B5');
  assert.equal(context.profile.defaultExampleId, pool);
  const {workspace} = await editorBootstrap(context);
  assert.deepEqual(workspace.files.map(file => file.path), ['main.go']);
  assert.match(workspace.files[0].content, /grupo\.Go\(func\(\)\s*\{/);
  assert.equal(copyWorkspace(workspace).id, context.workspaceKey);
  assert.equal(resolvePracticeEditorContext('/apuntes/lenguajes/go/tiempo-cancelacion/with-cancel')?.profile.defaultExampleId, cancelled);
  assert.equal(resolvePracticeEditorContext('/apuntes/lenguajes/go/concurrencia/race'), null);
});

test('la matriz B5 acredita recetas finitas y distingue un deadlock real del plazo del supervisor', async () => {
  const {goRecipeCases} = await import('../scripts/lib/go-browser-recipes.mjs');
  const {recipeVerdict} = await import('../scripts/lib/go-verify-browser-recipes.mjs');
  const b5 = goRecipeCases().filter(({id}) => /^go\/(?:concurrencia|canales|tiempo-cancelacion)\//.test(id));
  assert.equal(b5.length, 28);
  assert.ok(b5.some(({id}) => id === pool));
  assert.ok(b5.some(({id}) => id === 'go/tiempo-cancelacion/timers/recibir-timer-y-ticks'));
  assert.ok(b5.every(({id}) => !id.startsWith('go/concurrencia/race/')));
  const deadlock = b5.find(({id}) => id === blocked);
  assert.ok(deadlock);
  const fatal = 'fatal error: all goroutines are asleep - deadlock!\n';
  assert.equal(recipeVerdict({phase: 'execute', exit: 2, stdout: '', stderr: fatal}, deadlock,
    {stdout: '', stderr: fatal}), true);
  assert.equal(recipeVerdict({phase: 'timeout', stage: 'execute'}, deadlock), false);
  assert.equal(recipeVerdict({phase: 'execute', exit: 2, stdout: '', stderr: 'panic: all goroutines are asleep - deadlock!\n'}, deadlock), false);
});
