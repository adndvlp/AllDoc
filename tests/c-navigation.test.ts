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

test('C aparece en Lenguajes y el sidebar cierra sus categorías por defecto', () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'c');
  assert.ok(topic, 'C debe aparecer en Lenguajes');
  assert.deepEqual(topic.sections?.map(section => [section.id, section.collapsed, section.concepts.map(note => note.id)]),
    [['punteros', true, [definition, indirection]]]);
  assert.ok(!getTopics('analisis-de-datos').some(item => item.id === 'c'));

  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === 'C');
  assert.equal(sidebar?.collapsed, true);
  assert.equal(sidebar?.className, 'sidebar-open-active');
  assert.deepEqual(sidebar?.items, [{
    type: 'category', label: 'Punteros', collapsible: true, collapsed: true, className: 'sidebar-open-active',
    items: [{type: 'doc', label: 'Definición', id: definition}, {type: 'doc', label: 'Indirección *', id: indirection}],
  }]);
});

test('las rutas directas de C usan el mismo ID en el documento y la paginación', async () => {
  for (const [id, previous, next] of [[definition, null, indirection], [indirection, definition, null]] as const) {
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
    assert.equal(resolvePracticeEditorContext(route(id)), null);
  }
});

test('el buscador encuentra Indirección por el operador y su sinónimo sin duplicar la ficha', () => {
  for (const query of ['*', 'desreferencia']) {
    const results = searchEntries(entries, query);
    assert.equal(results[0]?.id, indirection, query);
    assert.deepEqual(results.filter(result => result.id === indirection).map(result => result.href), [route(indirection)]);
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
