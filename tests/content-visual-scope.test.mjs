import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {readContent} from '../scripts/content/validate.mjs';
import {rewritten, visualScope} from '../scripts/content/visual-scope.mjs';

const content = await readContent('content');
const notes = rewritten(content);
const excel = 'analisis-de-datos/excel/';
const ids = scope => scope.fichas.map(note => note.id);

test('revisión visual: reúne las fichas reescritas con el identificador que muestra cada página', async () => {
  assert.ok(notes.length >= 130);
  assert.ok(notes.every(note => note.titulo && note.ejemplos.length > 0));
  const initial = new Set(content.tree.files.filter(file => file.meta.plantilla === 'curso').map(file => file.id));
  assert.ok(notes.every(note => !initial.has(note.id)));
  for (const slug of ['archivo', 'hoja']) {
    const {id, nota} = notes.find(note => note.id === excel + 'libro-hojas-y-celdas/' + slug);
    const page = await readFile('docs/' + id + '.mdx', 'utf8');
    assert.match(page, new RegExp('notes\\["' + nota + '"\\]'));
  }
  assert.equal(notes.find(note => note.id === 'lenguajes/java/introduccion/definicion').practica, null);
  assert.deepEqual(notes.flatMap(note => (note.practica ?? []).map(({id}) => id)).sort(), [...content.outputs.keys()].sort());
});

test('revisión visual: sin una revisión anterior o con un cambio de presentación recorre todas las fichas', () => {
  assert.equal(visualScope(notes).fichas.length, notes.length);
  for (const file of ['src/components/ContentBlock/index.tsx', 'src/content/blocks/interfaz/View.tsx', 'src/css/custom.css',
    'scripts/content/generate.mjs', 'package-lock.json', 'tests/ui/content-review.spec.ts', '.github/workflows/content-review.yml']) {
    const scope = visualScope(notes, [file]);
    assert.equal(scope.fichas.length, notes.length, file);
    assert.ok(scope.motivo.includes(file));
  }
});

test('revisión visual: una ficha cambiada no arrastra a las demás', () => {
  const file = 'content/' + excel + 'matrices-dinamicas/filter.md';
  assert.deepEqual(ids(visualScope(notes, [file, 'src/content/generated/files.json',
    'src/content/notes/v1/analisis-de-datos/excel/matrices-dinamicas.ts'])), [excel + 'matrices-dinamicas/filter']);
  assert.deepEqual(ids(visualScope(notes, ['content/_compartidas/base/archivo.md'])),
    [excel + 'libro-hojas-y-celdas/archivo', 'analisis-de-datos/google-sheets/celdas-y-rangos/archivo', 'lenguajes/java/introduccion/archivo']);
  assert.deepEqual(ids(visualScope(notes, ['content/' + excel + 'graficos/ficha-sin-reescribir.md', 'specs/excel.md', 'README.md'])), []);
});

test('revisión visual: un resultado guardado que cambia vuelve a revisar solo su ficha', async () => {
  const file = 'content/' + excel + '_salidas.json';
  const text = await readFile(file, 'utf8');
  assert.deepEqual(ids(visualScope(notes, [file], () => text)), []);
  const before = JSON.parse(text);
  before.salidas['agregaciones/sum/1'].salida = '2000';
  delete before.salidas['matrices-dinamicas/unique/1'];
  assert.deepEqual(ids(visualScope(notes, [file], () => JSON.stringify(before))).sort(),
    [excel + 'agregaciones/sum', excel + 'matrices-dinamicas/unique']);
});
