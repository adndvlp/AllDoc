import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {test} from 'node:test';
import {catalog, getTopics} from '../src/content/catalog.ts';
import {entries} from '../src/content/search-index.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {parseConceptFrontMatter} from '../src/lib/concept-front-matter.ts';
import {searchEntries} from '../src/lib/search.ts';
import {resolvePracticeEditorContext} from '../src/practice/context.ts';

const root = 'lenguajes/java';
const group = root + '/cadenas';
const equals = group + '/equals';

test('Java publica la muestra de Cadenas en el menú de Lenguajes', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'java');
  assert.equal(topic?.label, 'Java', 'Falta Java en Lenguajes');
  assert.deepEqual(topic.sections?.map(({id, collapsed, concepts}) => [id, collapsed, concepts.map(({id}) => id)]),
    [['cadenas', true, [group + '/definicion', equals]]]);
  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === 'Java');
  assert.equal(sidebar?.className, 'sidebar-open-active');
  assert.equal(sidebar?.collapsed, true);

  const filePath = resolve('docs', equals + '.mdx');
  const fileContent = await readFile(filePath, 'utf8');
  const {frontMatter} = await parseConceptFrontMatter({filePath, fileContent,
    defaultParseFrontMatter: async () => ({frontMatter: {}, content: fileContent})});
  assert.equal(frontMatter.slug, '/' + equals);
  assert.equal(frontMatter.pagination_prev, group + '/definicion');
  for (const path of [root, group]) {
    const redirect = await readFile('static/apuntes/' + path + '/index.html', 'utf8');
    assert.ok(redirect.includes('content="0; url=/apuntes/' + group + '/definicion"'), path);
  }
  assert.equal(resolvePracticeEditorContext('/apuntes/' + equals), null);
});

test('String.equals, == y los alias llegan a la misma ficha de Java', () => {
  for (const query of ['String.equals', '==', 'comparar cadenas', 'equalsIgnoreCase']) {
    const hit = searchEntries(entries, query).find(item => item.context === 'Lenguajes / Java');
    assert.equal(hit?.href, '/apuntes/' + equals, query);
  }
});
