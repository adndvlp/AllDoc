import assert from 'node:assert/strict';
import test from 'node:test';
import {mkdtemp, mkdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {readContent} from '../scripts/content/validate.mjs';
import {outputs} from '../scripts/content/generate.mjs';
import {manifest, permitted} from '../scripts/content/files.mjs';
import {composeCatalog} from '../src/content/compose.ts';
import {legacy} from '../src/content/legacy/index.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {buildSearchIndex} from '../src/content/search-index.ts';
import {ficha} from './fixtures/content/desde-cero.mjs';

// Dos tecnologías de un área nueva montan la misma ficha compartida «columna».
const header = fields => '---\n' + Object.entries(fields).map(([key, value]) => key + ': ' + value).join('\n') + '\n---\n';
const shared = {
  titulo: 'Columna', ensena: 'columna', terminos: ['columna', 'columnas'], objetivo: 'Reconocer una columna.',
  idea: 'Una columna es una lista vertical de datos del mismo tipo.', ejemplo: 'Precios: 3, 5 y 8.',
  resultado: 'Los tres precios forman una columna.', recordar: 'Una columna va de arriba abajo.',
};
const base = {
  'matematicas/_area.md': header({version: 1, titulo: 'Matemáticas', orden: 50}) + '\nAprende con números.\n',
  'matematicas/hojas/_technology.md': header({titulo: 'Hojas', orden: 10}),
  'matematicas/hojas/tablas/_group.md': header({titulo: 'Tablas', orden: 10}),
  'matematicas/hojas/tablas/definicion.md': ficha({titulo: 'Tablas', orden: 10, ensena: 'tabla', terminos: ['tabla', 'tablas'],
    objetivo: 'Reconocer una tabla.', idea: 'Una tabla ordena datos en filas.', ejemplo: 'Una lista de compras.',
    resultado: 'Cada compra ocupa un renglón.', recordar: 'Una tabla ordena datos.'}),
  'matematicas/hojas/tablas/columna.md': header({monta: 'base/columna', orden: 20}),
  'matematicas/hojas/tablas/total.md': ficha({titulo: 'Total', orden: 30, ensena: 'total',
    objetivo: 'Calcular un total.', idea: 'El total de una columna de una tabla suma sus números.', ejemplo: '3 + 5 + 8.',
    resultado: 'El total es 16.', recordar: 'Un total suma.'}),
  'matematicas/cuentas/_technology.md': header({titulo: 'Cuentas', orden: 20}),
  'matematicas/cuentas/listas/_group.md': header({titulo: 'Listas', orden: 10}),
  'matematicas/cuentas/listas/definicion.md': ficha({titulo: 'Listas', orden: 10, ensena: 'lista', terminos: ['lista', 'listas'],
    objetivo: 'Reconocer una lista.', idea: 'Una lista guarda cosas en orden.', ejemplo: 'Pan, leche y fruta.',
    resultado: 'Tres cosas en orden.', recordar: 'Una lista tiene orden.'}),
  'matematicas/cuentas/listas/columna.md': header({monta: 'base/columna', orden: 20}),
  '_compartidas/base/columna.md': ficha(shared),
  '_supuestos/python-basico.md': header({titulo: 'Bases de Python', terminos: '[def, print]'}) +
    '\n- Funciones con `def` y `return`.\n- Mostrar valores con `print`.\n',
};
const hojas = 'matematicas/hojas/tablas/', cuentas = 'matematicas/cuentas/listas/';
const id = 'compartidas/base/columna';

async function build(changes = {}) {
  const root = await mkdtemp(join(tmpdir(), 'alldoc-ruta-'));
  try {
    for (const [path, text] of Object.entries({...base, ...changes})) {
      if (text === null) continue;
      await mkdir(dirname(join(root, path)), {recursive: true});
      await writeFile(join(root, path), text);
    }
    return await readContent(root, {requireViews: false});
  } finally {
    await rm(root, {recursive: true, force: true});
  }
}
const errors = content => content.errors.join('\n');
const edit = (path, from, to) => base[path].replace(from, to);

test('una ficha compartida montada sin cambios es una identidad con una ubicación por tecnología', async () => {
  const content = await build();
  assert.deepEqual(content.errors, []);
  assert.deepEqual(content.catalog.shared.map(note => note.id), [id]);
  assert.deepEqual(content.catalog.mounts.map(mount => mount.docId).sort(), [cuentas + 'columna', hojas + 'columna']);
  assert.ok(content.bodies.has(id));
  const files = outputs(content);
  assert.ok(files.has('docs/' + hojas + 'columna.mdx') && files.has('docs/' + cuentas + 'columna.mdx'));
  assert.ok(![...files.keys()].some(path => path.startsWith('docs/compartidas')));
  // content:generate solo escribe rutas administradas, también la del cuerpo compartido.
  for (const path of files.keys()) if (path !== manifest) permitted(path);
  // Está un nivel por encima de los grupos de una tecnología, así que sube un directorio menos.
  assert.match(files.get('src/content/notes/v1/compartidas/base.ts'), /from '\.\.\/\.\.\/\.\.\/authoring\/contracts\.ts'/);
  assert.match(files.get('src/content/notes/v1/' + hojas.slice(0, -1) + '.ts'), /from '\.\.\/\.\.\/\.\.\/\.\.\/authoring\/contracts\.ts'/);
  const index = composeCatalog(legacy, content.catalog);
  const [a, b] = [hojas, cuentas].map(group => index.byDocId(group + 'columna'));
  assert.equal(a.id, id);
  assert.equal(b.id, id);
  assert.equal(index.byPath('/apuntes/' + hojas + 'columna').docId, hojas + 'columna');
  assert.equal(index.neighbors(a).previous.page.id, hojas + 'definicion');
  assert.equal(index.neighbors(a).next.page.id, hojas + 'total');
  assert.equal(index.neighbors(b).previous.page.id, cuentas + 'definicion');
  const menu = createSidebars(index.catalog).matematicas.map(topic => topic.items[0].items.map(item => item.id));
  assert.deepEqual(menu, [[hojas + 'definicion', hojas + 'columna', hojas + 'total'], [cuentas + 'definicion', cuentas + 'columna']]);
  assert.equal(buildSearchIndex(index.catalog, {}).filter(entry => entry.id === id).length, 1);
});

test('un montaje que redefine un ejemplo tiene identidad propia y hereda las demás secciones', async () => {
  const mount = header({monta: 'base/columna', orden: 20}) + '\n## Ejemplo\n\nLa columna A guarda 3, 5 y 8.\n\n### Resultado\n\nA1, A2 y A3 forman la columna A.\n';
  const content = await build({[hojas + 'columna.md']: mount});
  assert.deepEqual(content.errors, []);
  const note = content.bodies.get(hojas + 'columna');
  const original = content.bodies.get(id);
  assert.equal(note.ejemplos[0].id, hojas + 'columna/ejemplo');
  assert.match(JSON.stringify(note.ejemplos[0]), /columna A/);
  assert.deepEqual(note.idea, original.idea);
  assert.equal(note.ensena, 'columna');
  assert.deepEqual(content.catalog.mounts.map(item => item.docId), [cuentas + 'columna']);
  assert.ok(content.catalog.notes.some(item => item.id === hojas + 'columna' && item.titulo === 'Columna'));
  const changed = await build({[hojas + 'columna.md']: mount, '_compartidas/base/columna.md': ficha({...shared, recordar: 'Una columna es vertical.'})});
  assert.match(JSON.stringify(changed.bodies.get(hojas + 'columna').recordar), /es vertical/);
  assert.match(JSON.stringify(changed.bodies.get(hojas + 'columna').ejemplos), /columna A/);
  assert.match(JSON.stringify(changed.bodies.get(id).recordar), /es vertical/);
  const unknown = await build({[hojas + 'columna.md']: mount.replace('## Ejemplo', '## Ejemplo [otro]')});
  assert.match(errors(unknown), /columna\.md:\d+:\d+.*no tiene.*Ejemplo \[otro\]/);
  const missing = await build({[hojas + 'columna.md']: header({monta: 'base/fila', orden: 20})});
  assert.match(errors(missing), /columna\.md:\d+:\d+.*base\/fila/);
});

test('un montaje puede enlazar la documentación oficial de su tecnología', async () => {
  const path = hojas + 'columna.md', fields = {monta: 'base/columna', orden: 20};
  const content = await build({[path]: header({...fields, referencia: 'https://example.com/columna'})});
  assert.deepEqual(content.errors, []);
  assert.equal(content.bodies.get(hojas + 'columna').referencia, 'https://example.com/columna');
  assert.deepEqual(content.bodies.get(hojas + 'columna').idea, content.bodies.get(id).idea);
  assert.notEqual(content.bodies.get(id).referencia, 'https://example.com/columna');
  // Con su propia fuente ya no es la misma ficha que en las demás tecnologías.
  assert.deepEqual(content.catalog.mounts.map(item => item.docId), [cuentas + 'columna']);
  assert.match(errors(await build({[path]: header({...fields, referencia: 'http://example.com'})})), /columna\.md:\d+:\d+.*referencia/);
});

test('requiere admite el ID local solo si el montaje tiene identidad propia', async () => {
  const path = hojas + 'total.md';
  const local = hojas + 'columna';
  const total = edit(path, 'ensena: total', 'requiere: [' + local + ']\nensena: total');
  const reference = await build({[path]: total});
  assert.match(errors(reference), /Falta la ficha «matematicas\/hojas\/tablas\/columna»/);
  const canonical = await build({[path]: total.replace(local, id)});
  assert.deepEqual(canonical.errors, []);
  const custom = await build({[path]: total, [local + '.md']: header({monta: 'base/columna', orden: 20, titulo: 'Columna de una tabla'})});
  assert.deepEqual(custom.errors, []);
  assert.deepEqual(custom.bodies.get(hojas + 'total').requiere, [local]);
});

test('un concepto sin ficha anterior en la ruta falla y sugiere qué montar y dónde', async () => {
  const content = await build({[hojas + 'columna.md']: null});
  assert.match(errors(content), /total\.md:\d+:\d+.*«columna».*monta: base\/columna.*tablas.*orden menor que 30/);
});

test('un uso adelantado falla salvo que se declare en anticipa', async () => {
  const path = hojas + 'definicion.md';
  const early = edit(path, 'ordena datos en filas.', 'ordena datos en filas. Cada columna tiene un nombre.');
  assert.match(errors(await build({[path]: early})), /definicion\.md:\d+:\d+.*«columna».*posterior/);
  const declared = await build({[path]: early.replace('ensena: tabla', 'anticipa: [columna]\nensena: tabla')});
  assert.deepEqual(declared.errors, []);
  assert.deepEqual(declared.routes.get(hojas + 'definicion').anticipa, [{titulo: 'Columna', href: '/apuntes/' + hojas + 'columna'}]);
});

test('dos fichas que se usan entre sí forman un ciclo', async () => {
  const path = hojas + 'definicion.md';
  const content = await build({[path]: edit(path, 'ordena datos en filas.', 'ordena datos en filas para sacar un total.')});
  assert.match(errors(content), /ciclo.*tabla.*total.*tabla/i);
});

test('«Antes de empezar» enlaza las fichas usadas en el orden de la ruta', async () => {
  const content = await build();
  assert.deepEqual(content.routes.get(hojas + 'total').antes.map(link => link.href),
    ['/apuntes/' + hojas + 'definicion', '/apuntes/' + hojas + 'columna']);
  assert.deepEqual(content.routes.get(hojas + 'columna').antes, []);
  const files = outputs(content);
  assert.match(files.get('docs/' + hojas + 'total.mdx'), /ruta=\{\{.*"antes"/s);
});

test('un término del paquete supuesto solo se admite si la tecnología lo declara', async () => {
  const path = cuentas + 'definicion.md';
  const code = edit(path, 'Pan, leche y fruta.', 'Pan, leche y fruta.\n\n```python\ndef compras():\n    return 3\n```');
  assert.match(errors(await build({[path]: code})), /definicion\.md:\d+:\d+.*«def».*supone: python-basico/);
  const technology = 'matematicas/cuentas/_technology.md';
  const assumed = await build({[path]: code, [technology]: header({titulo: 'Cuentas', orden: 20, supone: '[python-basico]'})});
  assert.deepEqual(assumed.errors, []);
  assert.deepEqual(assumed.routes.get(cuentas + 'definicion').supone, ['Bases de Python']);
  const unknown = await build({[technology]: header({titulo: 'Cuentas', orden: 20, supone: '[cobol-basico]'})});
  assert.match(errors(unknown), /_technology\.md:\d+:\d+.*cobol-basico/);
});

test('una ruta no enseña dos veces un concepto ni reparte un término entre dos', async () => {
  const twice = await build({[hojas + 'total.md']: edit(hojas + 'total.md', 'ensena: total', 'ensena: tabla')});
  assert.match(errors(twice), /total\.md:\d+:\d+.*«tabla».*ya se enseña/);
  const term = await build({[hojas + 'total.md']: edit(hojas + 'total.md', 'terminos: [total]', 'terminos: [total, tablas]')});
  assert.match(errors(term), /total\.md:\d+:\d+.*«tablas»/);
});

test('las fichas compartidas que prepara un grupo pueden ir antes de su definición, pero ninguna propia', async () => {
  // G5: Excel monta archivo, hoja y celda antes de la definición de «Libro, hojas y celdas».
  const before = await build({[hojas + 'columna.md']: header({monta: 'base/columna', orden: 5})});
  assert.deepEqual(before.errors, []);
  const index = composeCatalog(legacy, before.catalog);
  const menu = createSidebars(index.catalog).matematicas[0].items[0].items.map(item => item.id);
  assert.deepEqual(menu, [hojas + 'columna', hojas + 'definicion', hojas + 'total']);
  assert.equal(index.byId(hojas + 'definicion').label, 'Definición');
  const own = await build({[hojas + 'total.md']: edit(hojas + 'total.md', 'orden: 30', 'orden: 5')});
  assert.match(errors(own), /tablas\/_group\.md:\d+:\d+.*primera ficha propia del grupo debe ser definicion\.md/);
});
