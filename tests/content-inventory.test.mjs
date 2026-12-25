import test from 'node:test';
import assert from 'node:assert/strict';
import {compareInventory, inventory} from '../scripts/content/inventory.mjs';

const catalog = inventory();
const id = 'analisis-de-datos/sql/select';
const sample = {[id]: catalog[id]};

test('una ruta sustituida o un cambio de borrador fallan incluso con el mismo total', () => {
  assert.equal(sample[id].pages.length, 2);
  const changed = structuredClone(sample);
  changed[id].pages[1].path = '/apuntes/otra';
  assert.match(compareInventory(sample, changed).join('\n'), /lenguajes\/sql\/select.*\/otra/);
  const reset = structuredClone(sample);
  reset[id].workspaceKey = 'nuevo';
  assert.match(compareInventory(sample, reset).join('\n'), /workspaceKey.*nuevo/);
  assert.deepEqual(compareInventory(sample, {...sample, nuevo: {...sample[id], group: 'otro'}}), []);
  assert.match(compareInventory(sample, {}).join('\n'), /sql\/select/);
});

test('la ubicación, el documento y el perfil pueden diferir de la ruta canónica', () => {
  assert.equal(sample[id].profile, 'sql-sqlite');
  assert.match(catalog['analisis-de-datos/sql/between'].pages[0].docId, /between\/definicion$/);
  assert.match(catalog['analisis-de-datos/pandas/dataframe'].workspaceKey, /productos-basico/);
  assert.match(catalog['analisis-de-datos/pandas/importar-datos/read-csv'].workspaceKey, /pandas-comercio/);
  assert.equal(catalog['analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion'].profile, 'excel-ironcalc');
  assert.ok(Object.entries(catalog).filter(([key]) => key.startsWith('analisis-de-datos/r/')).every(([,v]) =>
    v.pages.length === 1 && v.links.includes('lenguajes')));
  // Una ficha compartida tiene una página en cada curso que la muestra, aunque los dos estén en la misma área.
  assert.deepEqual(catalog['compartidas/base/archivo'].pages.map(page => page.path), ['excel/libro-hojas-y-celdas',
    'google-sheets/celdas-y-rangos'].map(group => '/apuntes/analisis-de-datos/' + group + '/archivo'));
});

import {getTopics, buildCatalog} from '../src/content/catalog.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {buildSearchIndex} from '../src/content/search-index.ts';
import {checkInventory} from '../scripts/content/inventory.mjs';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

test('cada identidad original conserva su ubicación y el orden relativo de su menú', () => {
  const protectedIds = JSON.parse(readFileSync('tests/fixtures/content/protegidos.json', 'utf8'));
  const order = JSON.parse(readFileSync('tests/fixtures/content/orden.json', 'utf8'));
  checkInventory();
  for (const [key, expected] of Object.entries(order)) {
    const [area, tool] = key.split('/');
    const current = getTopics(area).find(t => t.id === tool);
    assert.ok(current, key);
    const ids = current.concepts.map(c => c.id).filter(id => Object.hasOwn(protectedIds, id));
    assert.equal(createHash('sha256').update(ids.join('\n')).digest('hex'), expected, key);
  }
});

test('se puede insertar un área y ordenar dos entradas sin duplicar enlaces o resultados', () => {
  const addition = {id: 'mas', sidebarId: 'mas', items: [{kind: 'topic', id: 'curso', label: 'Curso'}]};
  const items = ['uno','dos'].map((label, i) => ({areaId: 'mas', topicId: 'curso', label, order: i+1,
    id: 'mas/curso/' + label, slug: '/apuntes/mas/curso/' + label}));
  const areas = buildCatalog([addition], [...items].reverse());
  assert.deepEqual(createSidebars(areas).mas[0].items, items.map(c => c.id));
  assert.deepEqual(buildSearchIndex(areas, {}).map(c => c.href), items.map(c => c.slug));
  assert.throws(() => buildCatalog([addition], [...items, items[0]]), /duplicados/);
  assert.throws(() => buildCatalog([addition], [{...items[0],topicId:'ausente'}]), /sin área/);
});
