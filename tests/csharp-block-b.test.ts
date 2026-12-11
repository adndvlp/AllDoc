import assert from 'node:assert/strict';
import {test} from 'node:test';

const record = 'csharp/tipos-definidos/record-class/equivalencia-sin-identidad';
const list = 'csharp/colecciones/list/modificar-lista';
const constraint = 'csharp/genericos/restricciones/rechazar-tipo-valor';
Object.assign(globalThis, {__CSHARP_PRACTICE_PREVIEW__: true, __CSHARP_VERIFIED_RECIPES__: [record, list, constraint,
  'csharp/herencia-e-interfaces/composicion/gestionar-tareas-en-memoria']});
const {resolvePracticeEditorContext} = await import('../src/practice/context.ts');
const {editorBootstrap} = await import('../src/practice/editor-bootstrap.ts');

const route = (id: string) => '/apuntes/lenguajes/' + id.slice(0, id.lastIndexOf('/'));

test('C# habilita solo las recetas de B inscritas y verificadas y carga el código de la variante exacta', async () => {
  for (const id of [record, list, constraint]) {
    const context = resolvePracticeEditorContext(route(id));
    assert.ok(context, 'Falta habilitar la receta ' + id);
    assert.equal(context.profile.defaultExampleId, id);
    const {workspace} = await editorBootstrap(context);
    assert.match(workspace.files[0].content, id === constraint ? /Crear<int>/ : id === list ? /List<string>/ : /record class Etiqueta/);
  }
  assert.equal(resolvePracticeEditorContext('/apuntes/lenguajes/csharp/colecciones/dictionary'), null);
  assert.equal(resolvePracticeEditorContext('/apuntes/lenguajes/csharp/herencia-e-interfaces/composicion'), null);
});
