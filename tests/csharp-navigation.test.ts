import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {test} from 'node:test';
import {catalog, getTopics} from '../src/content/catalog.ts';
import {concepts} from '../src/content/concepts.ts';
import {entries} from '../src/content/search-index.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {parseConceptFrontMatter} from '../src/lib/concept-front-matter.ts';
import {createPersonalLibrary} from '../src/lib/personal-library.ts';
import {searchEntries} from '../src/lib/search.ts';
import {resolvePracticeEditorContext} from '../src/practice/context.ts';

const tool = 'lenguajes/csharp';
const group = tool + '/tipos-y-variables';
const definition = group + '/definicion';
const nullable = group + '/nullable-referencia';
const route = '/apuntes/' + nullable;

test('Lenguajes incluye C# y su ficha nullable bajo una ruta canónica', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'csharp');
  assert.equal(topic?.label, 'C#', 'Falta C# en Lenguajes');
  assert.deepEqual(topic?.sections?.map(item => [item.id, item.collapsed, item.concepts.length, item.concepts[0].id]), [
    ['fundamentos', true, 9, tool + '/fundamentos/definicion'], ['tipos-y-variables', true, 19, definition],
    ['operadores', true, 13, tool + '/operadores/definicion'],
  ]);
  const item = createSidebars(catalog).lenguajes.find(entry => entry.label === 'C#');
  assert.equal(item?.collapsed, true);
  assert.equal(item?.className, 'sidebar-open-active');

  const filePath = resolve('docs', nullable + '.mdx');
  const fileContent = await readFile(filePath, 'utf8');
  const {frontMatter} = await parseConceptFrontMatter({filePath, fileContent,
    defaultParseFrontMatter: async () => ({frontMatter: {}, content: fileContent})});
  assert.equal(frontMatter.slug, '/' + nullable);
  assert.equal(frontMatter.pagination_prev, group + '/nullable-valor');
  assert.equal(frontMatter.pagination_next, group + '/dynamic');
  for (const [shortcut, destination] of [[tool, tool + '/fundamentos/definicion'], [group, definition],
    [tool + '/operadores', tool + '/operadores/definicion']]) {
    const html = await readFile(`static/apuntes/${shortcut}/index.html`, 'utf8');
    assert.ok(html.includes(`rel="canonical" href="/apuntes/${destination}"`));
    assert.ok(html.includes(`http-equiv="refresh" content="0; url=/apuntes/${destination}"`));
  }
  assert.equal(resolvePracticeEditorContext(route), null);
});

test('el buscador enlaza los diagnósticos y las operaciones de A1 a su ficha C#', () => {
  for (const [query, id] of [['CS0029', 'fundamentos/errores'], ['Console.ReadLine', 'fundamentos/entrada-consola'],
    ['división entera', 'operadores/division-y-resto'], ['conversiones implícitas', 'tipos-y-variables/conversiones'],
    ['TryParse', 'tipos-y-variables/parse-y-tryparse'], ['cortocircuito', 'operadores/logicos']]) {
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href,
      '/apuntes/' + tool + '/' + id, query);
  }
});

test('la búsqueda distingue C# de C y C++ y conserva la misma ficha en la biblioteca', () => {
  for (const query of ['CS8602', 'string?', '?.', '??']) {
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.id, nullable, query);
  }
  assert.equal(searchEntries(entries, 'CS8602')[0]?.href, route);
  assert.equal(searchEntries(entries, 'string').find(entry => entry.context === 'Lenguajes / C#')?.id, group + '/string');
  assert.equal(searchEntries(entries, 'int?').find(entry => entry.context === 'Lenguajes / C#')?.id, group + '/nullable-valor');
  for (const query of ['C#', 'C Sharp', 'CSharp']) {
    assert.equal(searchEntries(entries, query)[0]?.context, 'Lenguajes / C#', query);
  }
  assert.deepEqual(entries.filter(entry => entry.id === nullable).map(entry => entry.href), [route]);
  const values = new Map<string, string>();
  const storage = {getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {values.set(key, value);}};
  const library = createPersonalLibrary(concepts);
  library.hydrate(storage);
  library.activateRoute(route);
  library.toggleFavorite(nullable);
  library.activateRoute(route + '/#ejemplo');
  const reloaded = createPersonalLibrary(concepts);
  reloaded.hydrate(storage);
  assert.deepEqual(reloaded.getSnapshot().favorites, [nullable]);
  assert.deepEqual(reloaded.getSnapshot().recents.map(item => item.conceptId), [nullable]);
});
