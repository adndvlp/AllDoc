import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {test} from 'node:test';
import {catalog, getTopics} from '../src/content/catalog.ts';
import {concepts, getConceptByDocId} from '../src/content/concepts.ts';
import {entries} from '../src/content/search-index.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {parseConceptFrontMatter} from '../src/lib/concept-front-matter.ts';
import {createPersonalLibrary} from '../src/lib/personal-library.ts';
import {searchEntries} from '../src/lib/search.ts';
import {resolvePracticeEditorContext} from '../src/practice/context.ts';

const group = 'lenguajes/cpp/funciones';
const definition = group + '/definicion';
const references = group + '/referencias';
const route = '/apuntes/' + references;

test('C++ registra Funciones en Lenguajes y cada ficha usa su ruta canónica sin asociar un motor', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'cpp');
  assert.ok(topic, 'Falta C++ en Lenguajes');
  assert.equal(topic.label, 'C++');
  assert.deepEqual(topic.sections?.map(({id, collapsed, concepts}) => [id, collapsed, concepts.map(note => note.id)]),
    [['funciones', true, [definition, references]]]);
  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === 'C++');
  assert.equal(sidebar?.className, 'sidebar-open-active');
  assert.equal(sidebar?.collapsed, true);
  const note = getConceptByDocId(references);
  assert.equal(note?.slug, route);
  const filePath = resolve('docs', references + '.mdx');
  const fileContent = await readFile(filePath, 'utf8');
  const {frontMatter} = await parseConceptFrontMatter({filePath, fileContent,
    defaultParseFrontMatter: async () => ({frontMatter: {}, content: fileContent})});
  assert.ok(fileContent.includes(JSON.stringify(references)));
  assert.equal(frontMatter.slug, '/' + references);
  assert.equal(frontMatter.pagination_prev, definition);
  assert.equal(frontMatter.pagination_next, null);
  assert.equal(resolvePracticeEditorContext(route), null);
});

test('las rutas cortas de C++ y Funciones llevan a la misma Definición', async () => {
  const target = '/apuntes/' + definition;
  for (const root of ['lenguajes/cpp', group]) {
    const html = await readFile(resolve('static/apuntes', root, 'index.html'), 'utf8');
    assert.ok(html.includes(`http-equiv="refresh" content="0; url=${target}"`), root);
    assert.ok(html.includes(`rel="canonical" href="${target}"`), root);
    assert.equal(entries.some(entry => entry.href === '/apuntes/' + root), false);
  }
  assert.equal(getConceptByDocId(definition)?.slug, target);
});

test('buscar T& y visitar la ficha mantienen un único ID en favoritos y recientes', () => {
  const results = searchEntries(entries, 'T&');
  assert.equal(results[0]?.id, references);
  assert.deepEqual(results.filter(entry => entry.id === references).map(entry => entry.href), [route]);
  const values = new Map<string, string>();
  const storage = {getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {values.set(key, value);}};
  const library = createPersonalLibrary(concepts);
  library.hydrate(storage);
  library.activateRoute(route);
  library.toggleFavorite(references);
  library.activateRoute(route + '/#ejemplo');
  const reloaded = createPersonalLibrary(concepts);
  reloaded.hydrate(storage);
  assert.deepEqual(reloaded.getSnapshot().favorites, [references]);
  assert.deepEqual(reloaded.getSnapshot().recents.map(visit => visit.conceptId), [references]);
});
