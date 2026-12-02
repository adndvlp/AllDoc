import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {catalog, getTopics} from '../src/content/catalog.ts';
import {concepts, getConceptByDocId} from '../src/content/concepts.ts';
import {entries} from '../src/content/search-index.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {parseConceptFrontMatter} from '../src/lib/concept-front-matter.ts';
import {createPersonalLibrary, FAVORITES_KEY, RECENTS_KEY} from '../src/lib/personal-library.ts';
import {searchEntries} from '../src/lib/search.ts';
import {resolvePracticeEditorContext} from '../src/practice/context.ts';

const group = 'lenguajes/c/punteros';
const definition = group + '/definicion';
const indirection = group + '/indireccion';
const route = (id: string) => '/apuntes/' + id;
const firstGroups = ['introduccion', 'tipos-datos', 'variables-constantes', 'operadores', 'salida-estandar', 'control-flujo'];

test('C aparece en Lenguajes y el sidebar cierra sus categorías por defecto', () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'c');
  assert.ok(topic, 'C debe aparecer en Lenguajes');
  assert.deepEqual(topic.sections?.map(section => section.id), [...firstGroups, 'punteros']);
  assert.ok(topic.sections?.every(section => section.collapsed && section.concepts[0]?.id.endsWith('/definicion')));
  assert.deepEqual(topic.sections?.at(-1)?.concepts.map(note => note.id), [definition, indirection]);
  assert.ok(!getTopics('analisis-de-datos').some(item => item.id === 'c'));

  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === 'C');
  assert.equal(sidebar?.collapsed, true);
  assert.equal(sidebar?.className, 'sidebar-open-active');
  const groups = sidebar?.items;
  assert.ok(Array.isArray(groups));
  assert.equal(groups.length, 7);
  assert.deepEqual(groups.at(-1), {
    type: 'category', label: 'Punteros', collapsible: true, collapsed: true, className: 'sidebar-open-active',
    items: [{type: 'doc', label: 'Definición', id: definition}, {type: 'doc', label: 'Indirección *', id: indirection}],
  });
});

test('las rutas directas de C usan el mismo ID en el documento y la paginación', async () => {
  for (const [id, previous, next] of [
    ['lenguajes/c/introduccion/definicion', null, 'lenguajes/c/introduccion/estandares'],
    ['lenguajes/c/control-flujo/for', 'lenguajes/c/control-flujo/do-while', 'lenguajes/c/control-flujo/break'],
    [definition, 'lenguajes/c/control-flujo/goto', indirection], [indirection, definition, null],
  ] as const) {
    const doc = getConceptByDocId(id);
    assert.equal(doc?.slug, route(id));
    const filePath = fileURLToPath(new URL(`../docs/${id}.mdx`, import.meta.url));
    const fileContent = await readFile(filePath, 'utf8');
    assert.ok(fileContent.includes(JSON.stringify(id)));
    const {frontMatter} = await parseConceptFrontMatter({filePath, fileContent,
      defaultParseFrontMatter: async () => ({frontMatter: {}, content: fileContent})});
    assert.equal(frontMatter.slug, '/' + id);
    assert.equal(frontMatter.pagination_prev, previous);
    assert.equal(frontMatter.pagination_next, next);
    assert.equal(resolvePracticeEditorContext(route(id))?.profile.runtimeId,
      id === 'lenguajes/c/control-flujo/for' ? 'c-browsercc' : undefined);
  }
});

test('el buscador encuentra Indirección por el operador y su sinónimo sin duplicar la ficha', () => {
  for (const query of ['*', 'desreferencia']) {
    const results = searchEntries(entries, query);
    assert.equal(results[0]?.id, indirection, query);
    assert.deepEqual(results.filter(result => result.id === indirection).map(result => result.href), [route(indirection)]);
  }
  assert.ok(searchEntries(entries, '*').some(result => result.id === 'lenguajes/c/operadores/aritmeticos'));
});

test('la búsqueda de C indexa palabras clave, formatos y signos completos', () => {
  for (const [query, id] of [
    ['sizeof', 'tipos-datos/sizeof'], ['%d', 'salida-estandar/formatos'],
    ['switch', 'control-flujo/switch'], ['for', 'control-flujo/for'],
    ['?:', 'operadores/condicional'], ['!=', 'operadores/comparacion'],
    ['&&', 'operadores/logicos'], ['<<', 'operadores/desplazamientos'],
  ]) {
    const results = searchEntries(entries, query).filter(result => result.context.endsWith(' / C'));
    assert.equal(results[0]?.id, 'lenguajes/c/' + id, query);
  }
});

test('los favoritos y los recientes de C sobreviven con el ID canónico', () => {
  const values = new Map<string, string>();
  const storage = {getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => {values.set(key, value);}};
  const library = createPersonalLibrary(concepts, () => 1);
  library.hydrate(storage);
  library.activateRoute('/apuntes/lenguajes');
  assert.equal(values.has(RECENTS_KEY), false);
  library.activateRoute(route(indirection));
  library.toggleFavorite(indirection);
  library.activateRoute(route(definition));
  library.activateRoute(route(indirection) + '/#ejemplo');
  const stored = values.get(FAVORITES_KEY);
  assert.ok(stored, 'el favorito debe guardarse');
  assert.deepEqual(JSON.parse(stored).conceptIds, [indirection]);
  const reloaded = createPersonalLibrary(concepts);
  reloaded.hydrate(storage);
  assert.deepEqual(reloaded.getSnapshot().favorites, [indirection]);
  assert.deepEqual(reloaded.getSnapshot().recents.map(visit => visit.conceptId), [indirection, definition]);
});
