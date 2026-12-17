import {specializedSections} from './fixtures/content/reference.ts';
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
const secondGroups = ['funciones', 'punteros', 'arrays', 'cadenas', 'entrada-estandar'];
const thirdGroups = ['tipos-agregados', 'memoria-dinamica', 'archivos', 'biblioteca-estandar'];
const fourthGroups = ['preprocesador', 'compilacion-proyectos', 'depuracion'];
const fifthGroups = ['algoritmos', 'estructuras-datos', 'proyectos-practicos'];
const sixthGroups = ['c-moderno', 'concurrencia-plataformas'];

test('C aparece en Lenguajes y el sidebar cierra sus categorías por defecto', () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'c');
  assert.ok(topic, 'C debe aparecer en Lenguajes');
  assert.deepEqual(specializedSections(topic.sections).map(section => section.id), [...firstGroups, ...secondGroups, ...thirdGroups, ...fourthGroups, ...fifthGroups, ...sixthGroups]);
  assert.ok(topic.sections?.every(section => section.collapsed && section.concepts[0]?.id.endsWith('/definicion')));
  assert.deepEqual(topic.sections?.find(section => section.id === 'punteros')?.concepts.slice(0, 3).map(note => note.id),
    [definition, group + '/direccion', indirection]);
  assert.ok(!getTopics('analisis-de-datos').some(item => item.id === 'c'));

  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === 'C');
  assert.equal(sidebar?.collapsed, true);
  assert.equal(sidebar?.className, 'sidebar-open-active');
  const groups = sidebar?.items;
  assert.ok(Array.isArray(groups));
  assert.equal(groups.length, topic.sections?.length);
  const pointers = groups.find(item => typeof item !== 'string' && item.type === 'category' && item.label === 'Punteros');
  assert.ok(pointers && typeof pointers !== 'string' && pointers.type === 'category' && Array.isArray(pointers.items));
  assert.equal(pointers.collapsed, true);
  assert.deepEqual(pointers.items.slice(0, 3).map(item => typeof item !== 'string' && item.type === 'doc' ? item.id : undefined),
    [definition, group + '/direccion', indirection]);
});

test('las rutas directas de C usan el mismo ID en el documento y la paginación', async () => {
  const practiceRoutes = [indirection, 'lenguajes/c/control-flujo/for', 'lenguajes/c/memoria-dinamica/realloc',
    'lenguajes/c/archivos/fread-fwrite', 'lenguajes/c/biblioteca-estandar/qsort', 'lenguajes/c/compilacion-proyectos/compilacion-separada',
    'lenguajes/c/algoritmos/busqueda-binaria', 'lenguajes/c/estructuras-datos/definicion', 'lenguajes/c/estructuras-datos/tabla-hash',
    'lenguajes/c/proyectos-practicos/estadisticas-inventario', 'lenguajes/c/proyectos-practicos/frecuencias-palabras',
    'lenguajes/c/c-moderno/definicion', 'lenguajes/c/c-moderno/generic'];
  for (const [id, previous, next] of [
    ['lenguajes/c/introduccion/definicion', null, 'lenguajes/c/introduccion/estandares'],
    ['lenguajes/c/control-flujo/for', 'lenguajes/c/control-flujo/do-while', 'lenguajes/c/control-flujo/break'],
    [definition, 'lenguajes/c/funciones/pila-llamadas', group + '/direccion'],
    [indirection, group + '/direccion', group + '/null'],
    ['lenguajes/c/entrada-estandar/gets-historico', 'lenguajes/c/entrada-estandar/entrada-truncada', 'lenguajes/c/tipos-agregados/definicion'],
    ['lenguajes/c/memoria-dinamica/realloc', 'lenguajes/c/memoria-dinamica/calloc', 'lenguajes/c/memoria-dinamica/free'],
    ['lenguajes/c/archivos/fread-fwrite', 'lenguajes/c/archivos/archivo-formato', 'lenguajes/c/archivos/estado-flujo'],
    ['lenguajes/c/biblioteca-estandar/qsort', 'lenguajes/c/biblioteca-estandar/exit', 'lenguajes/c/biblioteca-estandar/bsearch'],
    ['lenguajes/c/preprocesador/definicion', 'lenguajes/c/biblioteca-estandar/indice-cabeceras', 'lenguajes/c/preprocesador/include'],
    ['lenguajes/c/compilacion-proyectos/make', 'lenguajes/c/compilacion-proyectos/bibliotecas-dinamicas', 'lenguajes/c/compilacion-proyectos/tipos-opacos'],
    ['lenguajes/c/compilacion-proyectos/compilacion-separada', 'lenguajes/c/compilacion-proyectos/headers-fuentes', 'lenguajes/c/compilacion-proyectos/bibliotecas-estaticas'],
    ['lenguajes/c/depuracion/sanitizers', 'lenguajes/c/depuracion/depuradores', 'lenguajes/c/depuracion/pruebas-assert'],
    ['lenguajes/c/algoritmos/busqueda-binaria', 'lenguajes/c/algoritmos/busqueda-lineal', 'lenguajes/c/algoritmos/seleccion'],
    ['lenguajes/c/estructuras-datos/definicion', 'lenguajes/c/algoritmos/operaciones-matrices', 'lenguajes/c/estructuras-datos/vector-dinamico'],
    ['lenguajes/c/estructuras-datos/tabla-hash', 'lenguajes/c/estructuras-datos/arbol-busqueda', 'lenguajes/c/estructuras-datos/conjuntos'],
    ['lenguajes/c/proyectos-practicos/estadisticas-inventario', 'lenguajes/c/proyectos-practicos/definicion', 'lenguajes/c/proyectos-practicos/inventario-persistente'],
    ['lenguajes/c/proyectos-practicos/inventario-persistente', 'lenguajes/c/proyectos-practicos/estadisticas-inventario', 'lenguajes/c/proyectos-practicos/frecuencias-palabras'],
    ['lenguajes/c/c-moderno/definicion', 'lenguajes/c/proyectos-practicos/frecuencias-palabras', 'lenguajes/c/c-moderno/c99'],
    ['lenguajes/c/c-moderno/generic', 'lenguajes/c/c-moderno/c99', 'lenguajes/c/c-moderno/static-assert'],
    ['lenguajes/c/c-moderno/c23-atributos-embed', 'lenguajes/c/c-moderno/c23-literales', 'lenguajes/c/c-moderno/c23-biblioteca'],
    ['lenguajes/c/concurrencia-plataformas/threads', 'lenguajes/c/concurrencia-plataformas/atomicos', 'lenguajes/c/concurrencia-plataformas/thread-local'],
    ['lenguajes/c/concurrencia-plataformas/webassembly', 'lenguajes/c/concurrencia-plataformas/freestanding', null],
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
      practiceRoutes.includes(id) ? 'c-browsercc' : undefined, id);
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
    ['fgets', 'entrada-estandar/fgets'], ['memmove', 'cadenas/memmove'],
    ['restrict', 'punteros/restrict'], ['argv', 'funciones/argc-argv'],
    ['offsetof', 'tipos-agregados/offsetof-alignof'], ['realloc', 'memoria-dinamica/realloc'],
    ['fread', 'archivos/fread-fwrite'], ['qsort', 'biblioteca-estandar/qsort'],
    ['guardas de inclusión', 'preprocesador/include-guards'], ['Makefile', 'compilacion-proyectos/make'],
    ['AddressSanitizer', 'depuracion/sanitizers'],
    ['búsqueda binaria', 'algoritmos/busqueda-binaria'], ['quicksort', 'algoritmos/quicksort'],
    ['tabla hash', 'estructuras-datos/tabla-hash'], ['multimapas', 'estructuras-datos/mapas'],
    ['inventario persistente modular', 'proyectos-practicos/inventario-persistente'],
    ['frecuencias de palabras', 'proyectos-practicos/frecuencias-palabras'],
    ['typeof_unqual', 'c-moderno/c23-inferencia'], ['#embed', 'c-moderno/c23-atributos-embed'],
    ['socketpair', 'concurrencia-plataformas/posix-sockets'], ['GetStdHandle', 'concurrencia-plataformas/windows-consola'],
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
