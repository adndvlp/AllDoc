import {specializedSections} from './fixtures/content/reference.ts';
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
const intro = root + '/introduccion/definicion';

test('Java ordena las 242 fichas de los bloques A, B y C en el menú de Lenguajes', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'java');
  assert.equal(topic?.label, 'Java', 'Falta Java en Lenguajes');
  const sections = specializedSections(topic.sections);
  assert.deepEqual(sections.map(({id, concepts}) => [id, concepts.length]), [
    ['introduccion', 10], ['sintaxis', 6], ['tipos-variables', 12], ['operadores', 11], ['consola', 7],
    ['condicionales', 7], ['bucles', 9], ['arrays', 10], ['metodos', 10], ['cadenas', 15],
    ['clases-objetos', 14], ['herencia-interfaces', 12], ['igualdad-orden', 8],
    ['genericos', 9], ['colecciones', 18], ['excepciones', 11],
    ['lambdas', 12], ['streams', 20], ['apis', 11], ['archivos', 11], ['paquetes-modulos', 10], ['pruebas', 9],
  ]);
  for (const section of sections) {
    assert.equal(section.collapsed, true);
    assert.equal(section.concepts[0].id, root + '/' + section.id + '/definicion');
  }
  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === 'Java');
  assert.equal(sidebar?.className, 'sidebar-open-active');
  assert.equal(sidebar?.collapsed, true);

  const filePath = resolve('docs', equals + '.mdx');
  const fileContent = await readFile(filePath, 'utf8');
  const {frontMatter} = await parseConceptFrontMatter({filePath, fileContent,
    defaultParseFrontMatter: async () => ({frontMatter: {}, content: fileContent})});
  assert.equal(frontMatter.slug, '/' + equals);
  assert.equal(frontMatter.pagination_prev, group + '/longitud-caracteres');
  for (const [path, target] of [[root, intro], [group, group + '/definicion']]) {
    const redirect = await readFile('static/apuntes/' + path + '/index.html', 'utf8');
    assert.ok(redirect.includes('content="0; url=/apuntes/' + target + '"'), path);
  }
  assert.equal(resolvePracticeEditorContext('/apuntes/' + equals), null);
});

test('String.equals, == y los alias llegan a la misma ficha de Java', () => {
  for (const query of ['String.equals', '==', 'comparar cadenas', 'equalsIgnoreCase']) {
    const hit = searchEntries(entries, query).find(item => item.context === 'Lenguajes / Java');
    assert.equal(hit?.href, '/apuntes/' + equals, query);
  }
});

test('los alias de consola, arrays y compilación llevan a fichas de Java', () => {
  for (const [query, id] of [
    ['foreach', 'arrays/for-each'],
    ['ArrayIndexOutOfBoundsException', 'arrays/limites'],
    ['java.util.Scanner', 'consola/scanner'],
    ['JShell', 'introduccion/jshell'],
    ['asignación definida', 'tipos-variables/inicializacion'],
  ]) {
    const hit = searchEntries(entries, query).find(item => item.context === 'Lenguajes / Java');
    assert.equal(hit?.href, '/apuntes/' + root + '/' + id, query);
  }
});

test('Java mantiene la transición entre bloques y resuelve los alias de POO y colecciones', async () => {
  const firstObject = root + '/clases-objetos/definicion';
  const filePath = resolve('docs', firstObject + '.mdx');
  const fileContent = await readFile(filePath, 'utf8');
  const {frontMatter} = await parseConceptFrontMatter({filePath, fileContent,
    defaultParseFrontMatter: async () => ({frontMatter: {}, content: fileContent})});
  assert.equal(frontMatter.pagination_prev, root + '/cadenas/regex');
  for (const [query, id] of [
    ['constructor compacto', 'clases-objetos/record'],
    ['despacho dinámico', 'herencia-interfaces/override'],
    ['PECS', 'genericos/invarianza-pecs'],
    ['SequencedMap', 'colecciones/sequenced-collections'],
    ['getSuppressed', 'excepciones/try-with-resources'],
  ]) {
    const hit = searchEntries(entries, query).find(item => item.context === 'Lenguajes / Java');
    assert.equal(hit?.href, '/apuntes/' + root + '/' + id, query);
  }
  assert.equal(resolvePracticeEditorContext('/apuntes/' + firstObject), null);
});

test('las búsquedas conservan foreach y resuelven operaciones de streams, módulos y JUnit', () => {
  for (const [query, id] of [
    ['Stream.forEach', 'streams/for-each'],
    ['Files.lines', 'archivos/files-lines'],
    ['module-info.java', 'paquetes-modulos/jpms'],
    ['CsvSource', 'pruebas/parametrizadas'],
  ]) {
    const hit = searchEntries(entries, query).find(item => item.context === 'Lenguajes / Java');
    assert.equal(hit?.href, '/apuntes/' + root + '/' + id, query);
  }
});
