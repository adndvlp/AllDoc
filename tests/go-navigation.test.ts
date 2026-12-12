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

test('Go publica el bloque B1 en Lenguajes y conserva la ficha canónica de append', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'go');
  assert.equal(topic?.label, 'Go', 'Falta Go en Lenguajes');
  assert.deepEqual(topic.sections?.map(({id, collapsed, concepts}) => [id, collapsed, concepts.length, concepts[0].id]), [
    ['fundamentos', true, 9, root + '/fundamentos/definicion'],
    ['variables-constantes', true, 9, root + '/variables-constantes/definicion'],
    ['tipos', true, 9, root + '/tipos/definicion'],
    ['operadores', true, 7, root + '/operadores/definicion'],
    ['control-flujo', true, 11, root + '/control-flujo/definicion'],
    ['funciones', true, 10, root + '/funciones/definicion'],
    ['slices', true, 2, root + '/slices/definicion'],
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

test('la sintaxis y los diagnósticos llevan a sus fichas del bloque B1', () => {
  for (const [query, path] of [
    ['gofmt', 'fundamentos/formato'],
    [':=', 'variables-constantes/declaracion-corta'],
    ['no new variables on left side of :=', 'variables-constantes/declaracion-corta'],
    ['byte rune Go', 'tipos/tipos-texto'],
    ['división entera go', 'operadores/aritmeticos'],
    ['&& ||', 'operadores/logicos'], ['&^', 'operadores/bits'],
    ['fallthrough', 'control-flujo/fallthrough'], ['range sobre entero', 'control-flujo/range-entero'],
    ['función variádica Go', 'funciones/variadicas'],
  ]) {
    const hit = searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
    assert.equal(hit?.id, root + '/' + path, query);
  }
});

test('la búsqueda localiza Go por nombre y encuentra append por su propósito', () => {
  const go = (query: string) => searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
  assert.equal(go('Golang')?.id, root + '/fundamentos/definicion');
  assert.equal(go('[]T')?.id, root + '/slices/definicion');
  assert.equal(searchEntries(entries, 'append go')[0]?.href, href);
  for (const query of ['append', 'agregar elementos al final']) assert.equal(go(query)?.href, href, query);
});
