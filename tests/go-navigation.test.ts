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

const root = 'lenguajes/go';
const append = root + '/slices/append';
const href = '/apuntes/' + append;

test('Go publica su muestra en Lenguajes y abre la ficha canónica de append', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'go');
  assert.equal(topic?.label, 'Go', 'Falta Go en Lenguajes');
  assert.deepEqual(topic.sections?.map(({id, collapsed, concepts}) => [id, collapsed, concepts.map(item => item.id)]), [
    ['fundamentos', true, [root + '/fundamentos/definicion']],
    ['slices', true, [root + '/slices/definicion', append]],
  ]);
  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === 'Go');
  assert.equal(sidebar?.className, 'sidebar-open-active');
  assert.equal(sidebar?.collapsed, true);

  const filePath = resolve('docs', append + '.mdx');
  const fileContent = await readFile(filePath, 'utf8');
  const {frontMatter} = await parseConceptFrontMatter({filePath, fileContent,
    defaultParseFrontMatter: async () => ({frontMatter: {}, content: fileContent})});
  assert.equal(frontMatter.slug, '/' + append);
  assert.equal(frontMatter.pagination_prev, root + '/slices/definicion');
  const shortcuts = [[root, root + '/fundamentos/definicion'], [root + '/fundamentos', root + '/fundamentos/definicion'],
    [root + '/slices', root + '/slices/definicion']];
  for (const [shortcut, destination] of shortcuts) {
    const html = await readFile('static/apuntes/' + shortcut + '/index.html', 'utf8');
    assert.ok(html.includes(`http-equiv="refresh" content="0; url=/apuntes/${destination}"`));
  }
  assert.equal(resolvePracticeEditorContext(href), null);
});

test('la búsqueda localiza Go por nombre y encuentra append por su propósito', () => {
  const go = (query: string) => searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
  assert.equal(go('Golang')?.id, root + '/fundamentos/definicion');
  assert.equal(go('[]T')?.id, root + '/slices/definicion');
  assert.equal(searchEntries(entries, 'append go')[0]?.href, href);
  for (const query of ['append', 'agregar elementos al final']) assert.equal(go(query)?.href, href, query);
});
