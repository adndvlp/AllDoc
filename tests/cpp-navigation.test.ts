import {specializedSections} from './fixtures/content/reference.ts';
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
const references = group + '/referencias';
const route = '/apuntes/' + references;
const published = [['introduccion', 7], ['tipos-variables', 15], ['operadores', 11],
  ['entrada-salida', 9], ['control-flujo', 11], ['funciones', 13], ['tipos-compuestos', 10],
  ['cadenas', 11], ['colecciones-basicas', 9], ['punteros', 11], ['memoria', 9], ['clases', 13],
  ['copia-movimiento', 13], ['excepciones', 9], ['archivos', 9], ['preprocesador', 9], ['herencia', 8],
  ['polimorfismo', 12], ['sobrecarga-operadores', 9], ['plantillas', 10], ['contenedores', 12],
  ['iteradores', 7], ['callables', 7], ['algoritmos-stl', 14], ['utilidades', 11], ['cpp-moderno', 12],
  ['concurrencia', 8], ['interoperabilidad', 7], ['herramientas', 8], ['ejercicios', 7]] as const;

test('C++ registra Funciones en Lenguajes y cada ficha usa su ruta canónica sin asociar un motor', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'cpp');
  assert.ok(topic, 'Falta C++ en Lenguajes');
  assert.equal(topic.label, 'C++');
  assert.deepEqual(specializedSections(topic.sections).map(({id, collapsed, concepts}) => [id, collapsed, concepts.length, concepts[0].id]),
    published.map(([key, count]) => [key, true, count, `lenguajes/cpp/${key}/definicion`]));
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
  assert.equal(frontMatter.pagination_prev, group + '/por-valor');
  assert.equal(frontMatter.pagination_next, group + '/referencia-const');
  assert.equal(resolvePracticeEditorContext(route), null);
});

test('las rutas cortas llevan a Introducción y a la Definición de cada grupo', async () => {
  const paths = [['lenguajes/cpp', 'introduccion'], ...published.map(([key]) => [`lenguajes/cpp/${key}`, key])];
  for (const [root, key] of paths) {
    const id = `lenguajes/cpp/${key}/definicion`;
    const target = '/apuntes/' + id;
    const html = await readFile(resolve('static/apuntes', root, 'index.html'), 'utf8');
    assert.ok(html.includes(`http-equiv="refresh" content="0; url=${target}"`), root);
    assert.ok(html.includes(`rel="canonical" href="${target}"`), root);
    assert.equal(getConceptByDocId(id)?.slug, target);
    assert.equal(resolvePracticeEditorContext(target), null, id);
    assert.equal(entries.some(entry => entry.href === '/apuntes/' + root), false);
  }
});

test('el buscador resuelve sintaxis y términos de los grupos publicados de C++', () => {
  for (const [query, id] of [['argv', 'introduccion/argumentos-main'], ['static_cast', 'tipos-variables/static-cast'],
    ['cortocircuito', 'operadores/logicos'], ['std::cin', 'entrada-salida/cin'],
    ['resumen de mediciones', 'ejercicios/resumen-mediciones'], ['std::string_view', 'cadenas/string-view'],
    ['std::weak_ptr', 'copia-movimiento/weak-ptr'], ['stack unwinding', 'excepciones/stack-unwinding'],
    ['std::filesystem', 'archivos/filesystem'], ['one definition rule', 'preprocesador/linkage-odr'],
    ['diamond inheritance', 'herencia/herencia-virtual'], ['dynamic_cast', 'polimorfismo/dynamic-cast'],
    ['object slicing', 'polimorfismo/slicing'], ['<=>', 'sobrecarga-operadores/comparaciones'],
    ['fold expression', 'plantillas/fold'], ['std::span', 'contenedores/span'],
    ['iterator invalidation', 'iteradores/invalidacion'], ['std::invoke', 'callables/invoke'],
    ['std::lower_bound', 'algoritmos-stl/busqueda-ordenada'], ['std::format', 'utilidades/format'],
    ['requires', 'cpp-moderno/concepts'], ['co_await', 'cpp-moderno/coroutines'], ['std::expected', 'cpp-moderno/expected'],
    ['std::println', 'cpp-moderno/print'], ['export module', 'cpp-moderno/modules'],
    ['std::jthread', 'concurrencia/jthread'], ['std::condition_variable', 'concurrencia/condition-variable'],
    ['Winsock', 'interoperabilidad/sockets'], ['extern C', 'interoperabilidad/extern-c'],
    ['AddressSanitizer', 'herramientas/sanitizers'], ['CTest', 'herramientas/pruebas'],
    ['inventario persistente', 'ejercicios/inventario-archivos'], ['proyecto modular con CMake', 'ejercicios/proyecto-cmake']]) {
    const result = searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C++');
    assert.equal(result?.id, 'lenguajes/cpp/' + id, query);
  }
  assert.ok(searchEntries(entries, 'resumen de mediciones').some(entry => entry.id === 'lenguajes/cpp/control-flujo/patrones-secuencias'));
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
