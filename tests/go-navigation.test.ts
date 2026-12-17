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

const root = 'lenguajes/go';
const append = root + '/slices/append';
const href = '/apuntes/' + append;

test('Go publica B1 a B7 en Lenguajes y conserva la ficha canónica de append', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'go');
  assert.equal(topic?.label, 'Go', 'Falta Go en Lenguajes');
  assert.deepEqual(specializedSections(topic.sections).map(({id, collapsed, concepts}) => [id, collapsed, concepts.length, concepts[0].id]), [
    ['fundamentos', true, 9, root + '/fundamentos/definicion'],
    ['variables-constantes', true, 9, root + '/variables-constantes/definicion'],
    ['tipos', true, 9, root + '/tipos/definicion'],
    ['operadores', true, 7, root + '/operadores/definicion'],
    ['control-flujo', true, 11, root + '/control-flujo/definicion'],
    ['funciones', true, 10, root + '/funciones/definicion'],
    ['texto', true, 9, root + '/texto/definicion'],
    ['arrays', true, 6, root + '/arrays/definicion'],
    ['slices', true, 10, root + '/slices/definicion'],
    ['mapas', true, 9, root + '/mapas/definicion'],
    ['punteros', true, 6, root + '/punteros/definicion'],
    ['estructuras', true, 9, root + '/estructuras/definicion'],
    ['metodos', true, 6, root + '/metodos/definicion'],
    ['interfaces', true, 11, root + '/interfaces/definicion'],
    ['errores', true, 11, root + '/errores/definicion'],
    ['genericos', true, 11, root + '/genericos/definicion'],
    ['paquetes-modulos', true, 14, root + '/paquetes-modulos/definicion'],
    ['pruebas', true, 11, root + '/pruebas/definicion'],
    ['concurrencia', true, 11, root + '/concurrencia/definicion'],
    ['canales', true, 9, root + '/canales/definicion'],
    ['tiempo-cancelacion', true, 8, root + '/tiempo-cancelacion/definicion'],
    ['entrada-salida', true, 10, root + '/entrada-salida/definicion'],
    ['biblioteca', true, 8, root + '/biblioteca/definicion'],
    ['http', true, 7, root + '/http/definicion'],
    ['plataformas', true, 6, root + '/plataformas/definicion'],
    ['ejercicios', true, 5, root + '/ejercicios/definicion'],
  ]);
  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === 'Go');
  assert.equal(sidebar?.className, 'sidebar-open-active');
  assert.equal(sidebar?.collapsed, true);

  const filePath = resolve('docs', append + '.mdx');
  const fileContent = await readFile(filePath, 'utf8');
  const {frontMatter} = await parseConceptFrontMatter({filePath, fileContent,
    defaultParseFrontMatter: async () => ({frontMatter: {}, content: fileContent})});
  assert.equal(frontMatter.slug, '/' + append);
  assert.equal(frontMatter.pagination_prev, root + '/slices/slicing');
  assert.equal(frontMatter.pagination_next, root + '/slices/copy');
  const shortcuts = [[root, root + '/fundamentos/definicion'],
    ...topic.sections!.map(({id}) => [root + '/' + id, root + '/' + id + '/definicion'])];
  for (const [shortcut, destination] of shortcuts) {
    const html = await readFile('static/apuntes/' + shortcut + '/index.html', 'utf8');
    assert.ok(html.includes(`http-equiv="refresh" content="0; url=/apuntes/${destination}"`));
  }
  assert.equal(resolvePracticeEditorContext(href), null);
});

test('B7 lleva del buscador a cada ejercicio con rutas y navegación propias', async () => {
  for (const [query, key] of [
    ['25000 centavos inventario', 'inventario'],
    ['CLI modular inventario Go', 'cli-inventario'],
    ['procesamiento concurrente inventario Go', 'procesamiento-concurrente'],
    ['API local inventario Go', 'api-inventario'],
  ]) {
    const id = root + '/ejercicios/' + key;
    const hit = searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
    assert.equal(hit?.href, '/apuntes/' + id, query);
    assert.equal(resolvePracticeEditorContext(hit.href), null);
  }
  const filePath = resolve('docs', root + '/ejercicios/api-inventario.mdx');
  const fileContent = await readFile(filePath, 'utf8');
  const {frontMatter} = await parseConceptFrontMatter({filePath, fileContent,
    defaultParseFrontMatter: async () => ({frontMatter: {}, content: fileContent})});
  assert.equal(frontMatter.pagination_prev, root + '/ejercicios/procesamiento-concurrente');
  assert.equal(frontMatter.pagination_next, null);
});

test('B6 se encuentra por sintaxis y conserva las recetas locales', () => {
  for (const [query, path] of [
    ['fmt.Fscan', 'entrada-salida/scan'],
    ['DisallowUnknownFields', 'biblioteca/json'],
    ['httptest.NewRecorder', 'http/httptest'],
    ['database/sql', 'http/database-sql'],
    ['GOOS=wasip1', 'plataformas/wasi'],
    ['import "C"', 'plataformas/cgo'],
  ]) {
    const hit = searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
    assert.equal(hit?.href, '/apuntes/' + root + '/' + path, query);
    assert.equal(resolvePracticeEditorContext(hit.href), null);
  }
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

test('el buscador encuentra cada familia de B2 y conserva sus rutas', () => {
  for (const [query, path] of [
    ['utf-8 range Go', 'texto/utf8-range'],
    ['array multidimensional Go', 'arrays/multidimensionales'],
    ['capacidad slice Go', 'slices/make-len-cap'],
    ['comma-ok', 'mapas/comma-ok'],
    ['new(expr) Go', 'punteros/new'],
    ['selectores en literales Go 1.27', 'estructuras/literales-selectores'],
  ]) {
    const hit = searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
    assert.equal(hit?.href, '/apuntes/' + root + '/' + path, query);
  }
});

test('la búsqueda de B3 encuentra métodos, tipos dinámicos y diagnósticos', () => {
  for (const [query, path] of [
    ['method Reponer has pointer receiver', 'metodos/method-set'],
    ['typed nil', 'interfaces/nil-tipado'],
    ['interface conversion: interface {} is int, not string', 'interfaces/type-assertion'],
    ['errors.Is errors.As', 'errores/is-as'],
    ['defer LIFO', 'errores/defer'],
    ['panic: estado de inventario inválido', 'errores/panic'],
  ]) {
    const hit = searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
    assert.equal(hit?.href, '/apuntes/' + root + '/' + path, query);
  }
});

test('la búsqueda encuentra genéricos e iteradores por sintaxis, diagnóstico y versión', () => {
  for (const [query, path] of [
    ['float64 does not satisfy Cuenta', 'genericos/constraints'],
    ['~int | ~int64', 'genericos/uniones'],
    ['alias genérico Go 1.24', 'genericos/alias-genericos'],
    ['receptor genérico Go', 'genericos/receptor-generico'],
    ['métodos genéricos Go 1.27', 'genericos/metodos-genericos'],
    ['range sobre función Go 1.23', 'genericos/iteradores'],
  ]) {
    const hit = searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
    assert.equal(hit?.href, '/apuntes/' + root + '/' + path, query);
  }
});

test('la búsqueda de B4 encuentra proyectos, ciclos y herramientas de Go', () => {
  for (const [query, path] of [
    ['import cycle not allowed', 'paquetes-modulos/ciclos'],
    ['inventario modular go', 'paquetes-modulos/internal-cmd'],
    ['go.work', 'paquetes-modulos/go-work'],
    ['go mod tidy', 'paquetes-modulos/mod-tidy'],
    ['pruebas de tabla Go', 'pruebas/table-driven'],
    ['go tool pprof', 'pruebas/depuracion-perfilado'],
  ]) {
    const hit = searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
    assert.equal(hit?.href, '/apuntes/' + root + '/' + path, query);
  }
});

test('la búsqueda de B5 encuentra concurrencia, canales y cancelación', () => {
  for (const [query, path] of [
    ['goroutine Go', 'concurrencia/goroutines'],
    ['sync.WaitGroup', 'concurrencia/waitgroup'],
    ['WARNING: DATA RACE', 'concurrencia/race'],
    ['all goroutines are asleep - deadlock!', 'concurrencia/deadlocks'],
    ['<-', 'canales/envio-recepcion'],
    ['worker pool Go', 'canales/worker-pool'],
    ['context.WithCancel', 'tiempo-cancelacion/with-cancel'],
    ['context.WithDeadline', 'tiempo-cancelacion/deadline'],
  ]) {
    const hit = searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
    assert.equal(hit?.href, '/apuntes/' + root + '/' + path, query);
  }
});

test('la búsqueda localiza Go por nombre y encuentra append por su propósito', () => {
  const go = (query: string) => searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / Go');
  assert.equal(go('Golang')?.id, root + '/fundamentos/definicion');
  assert.equal(go('[]T')?.id, root + '/slices/definicion');
  assert.equal(searchEntries(entries, 'append go')[0]?.href, href);
  for (const query of ['append', 'agregar elementos al final']) assert.equal(go(query)?.href, href, query);
});
