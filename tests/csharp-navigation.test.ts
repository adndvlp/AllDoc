import {specializedSections} from './fixtures/content/reference.ts';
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
  assert.deepEqual(specializedSections(topic?.sections).map(item => [item.id, item.collapsed, item.concepts.length, item.concepts[0].id]), [
    ['fundamentos', true, 9, tool + '/fundamentos/definicion'], ['tipos-y-variables', true, 19, definition],
    ['operadores', true, 13, tool + '/operadores/definicion'], ['cadenas', true, 14, tool + '/cadenas/definicion'],
    ['control-de-flujo', true, 9, tool + '/control-de-flujo/definicion'], ['metodos', true, 11, tool + '/metodos/definicion'],
    ['arrays-y-tuplas', true, 10, tool + '/arrays-y-tuplas/definicion'],
    ['clases-y-objetos', true, 16, tool + '/clases-y-objetos/definicion'],
    ['herencia-e-interfaces', true, 12, tool + '/herencia-e-interfaces/definicion'],
    ['tipos-definidos', true, 8, tool + '/tipos-definidos/definicion'], ['genericos', true, 6, tool + '/genericos/definicion'],
    ['colecciones', true, 12, tool + '/colecciones/definicion'], ['algoritmos', true, 9, tool + '/algoritmos/definicion'],
    ...[['patrones', 8], ['delegados-y-eventos', 10], ['linq', 16], ['excepciones-y-recursos', 9],
      ['biblioteca-estandar', 12], ['asincronia-y-concurrencia', 12], ['proyectos-y-paquetes', 12],
      ['metaprogramacion', 8], ['memoria-e-interoperabilidad', 9], ['pruebas', 7], ['aspnet-core', 15],
      ['acceso-a-datos', 12], ['windows-forms', 8], ['arquitectura-y-despliegue', 11], ['versiones', 8]]
      .map(([section, count]) => [section, true, count, tool + '/' + section + '/definicion']),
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
    ...['operadores', 'cadenas', 'control-de-flujo', 'metodos', 'arrays-y-tuplas', 'clases-y-objetos',
      'herencia-e-interfaces', 'tipos-definidos', 'genericos', 'colecciones', 'algoritmos', 'patrones',
      'delegados-y-eventos', 'linq', 'excepciones-y-recursos', 'biblioteca-estandar', 'asincronia-y-concurrencia',
      'proyectos-y-paquetes', 'metaprogramacion', 'memoria-e-interoperabilidad', 'pruebas', 'aspnet-core', 'acceso-a-datos',
      'windows-forms', 'arquitectura-y-despliegue', 'versiones']
      .map(key => [tool + '/' + key, tool + '/' + key + '/definicion'])]) {
    const html = await readFile(`static/apuntes/${shortcut}/index.html`, 'utf8');
    assert.ok(html.includes(`rel="canonical" href="/apuntes/${destination}"`));
    assert.ok(html.includes(`http-equiv="refresh" content="0; url=/apuntes/${destination}"`));
  }
  assert.equal(resolvePracticeEditorContext(route), null);
});

test('C# 15 aparece en búsqueda y sus ejemplos se ejecutan en el entorno local', () => {
  for (const [query, id] of [['union types', 'union-types'], ['labeled break', 'labeled-control'],
    ['static interface members', 'static-interface-members']]) {
    const path = '/apuntes/' + tool + '/versiones/' + id;
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href, path, query);
    assert.equal(resolvePracticeEditorContext(path), null);
  }
});

test('Windows Forms, Compose y DDD se encuentran en sus conceptos y se practican en el entorno local', () => {
  for (const [query, id] of [['Button PerformClick', 'windows-forms/label-button'], ['bounded context', 'arquitectura-y-despliegue/ddd'],
    ['docker compose', 'arquitectura-y-despliegue/compose']]) {
    const path = '/apuntes/' + tool + '/' + id;
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href, path, query);
    assert.equal(resolvePracticeEditorContext(path), null);
  }
});

test('seguridad web dirige las búsquedas de Identity y antiforgery a las fichas locales', () => {
  for (const [query, id] of [['SignInManager', 'identity'], ['propiedad de recursos', 'autorizacion'],
    ['X-Todo-Antiforgery', 'seguridad']]) {
    const path = '/apuntes/' + tool + '/aspnet-core/' + id;
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href, path, query);
    assert.equal(resolvePracticeEditorContext(path), null);
  }
});

test('E2 dirige migraciones, SQL parametrizado y tracking a sus fichas de C#', () => {
  for (const [query, id] of [['dotnet ef database update', 'migraciones'], ['SqlParameter', 'parametros-sql'],
    ['AsNoTracking', 'consultas'], ['SaveChangesAsync', 'guardar']]) {
    const path = '/apuntes/' + tool + '/acceso-a-datos/' + id;
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href, path, query);
    assert.equal(resolvePracticeEditorContext(path), null);
  }
});

test('E1 dirige la búsqueda de ASP.NET Core a las fichas del proyecto local', () => {
  for (const [query, id] of [['Kestrel', 'hosting'], ['MapGroup', 'minimal-apis'],
    ['CreateTodoDto', 'model-binding'], ['WebApplicationFactory', 'pruebas-http']]) {
    const path = '/apuntes/' + tool + '/aspnet-core/' + id;
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href, path, query);
    assert.equal(resolvePracticeEditorContext(path), null);
  }
});

test('D2 dirige las consultas sobre Roslyn, memoria e interoperabilidad a las fichas locales', () => {
  for (const [query, id] of [['CSharpSyntaxTree', 'metaprogramacion/roslyn'], ['Span<T>', 'memoria-e-interoperabilidad/span'],
    ['P/Invoke', 'memoria-e-interoperabilidad/p-invoke'], ['Native AOT', 'memoria-e-interoperabilidad/trimming-aot']]) {
    const path = '/apuntes/' + tool + '/' + id;
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href, path, query);
    assert.equal(resolvePracticeEditorContext(path), null);
  }
});

test('D1 encuentra la solución, el bloqueo de paquetes y las pruebas locales', () => {
  for (const [query, id] of [['todo-console', 'proyectos-y-paquetes/definicion'], ['packages.lock.json', 'proyectos-y-paquetes/versionado'],
    ['xunit fact theory', 'pruebas/xunit'], ['dotnet test', 'pruebas/dotnet-test']]) {
    const path = '/apuntes/' + tool + '/' + id;
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href, path, query);
    assert.equal(resolvePracticeEditorContext(path), null);
  }
});

test('C encuentra LINQ y el informe cancelable en sus rutas locales', () => {
  for (const [query, id] of [['Where', 'linq/where'], ['ejecución diferida', 'linq/ejecucion-diferida'],
    ['IAsyncDisposable', 'excepciones-y-recursos/await-using'], ['informe cancelable de tareas', 'asincronia-y-concurrencia/cancelacion']]) {
    const path = '/apuntes/' + tool + '/' + id;
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href, path, query);
    assert.equal(resolvePracticeEditorContext(path), null);
  }
  assert.equal(searchEntries(entries, 'informe cancelable de tareas')[0]?.href,
    '/apuntes/' + tool + '/asincronia-y-concurrencia/cancelacion');
});

test('B enlaza modelo, restricciones y árbol a sus fichas canónicas', () => {
  for (const [query, id] of [['gestor de tareas en memoria', 'herencia-e-interfaces/composicion'],
    ['CS0452', 'genericos/restricciones'], ['virtual override', 'herencia-e-interfaces/virtual-override'],
    ['recorrido inorden', 'algoritmos/recorrido-arbol'], ['colecciones inmutables', 'colecciones/inmutables']]) {
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href,
      '/apuntes/' + tool + '/' + id, query);
  }
  assert.equal(resolvePracticeEditorContext('/apuntes/' + tool + '/herencia-e-interfaces/composicion'), null);
});

test('el buscador enlaza los diagnósticos y las operaciones de A1 a su ficha C#', () => {
  for (const [query, id] of [['CS0029', 'fundamentos/errores'], ['Console.ReadLine', 'fundamentos/entrada-consola'],
    ['división entera', 'operadores/division-y-resto'], ['conversiones implícitas', 'tipos-y-variables/conversiones'],
    ['TryParse', 'tipos-y-variables/parse-y-tryparse'], ['cortocircuito', 'operadores/logicos']]) {
    assert.equal(searchEntries(entries, query).find(entry => entry.context === 'Lenguajes / C#')?.href,
      '/apuntes/' + tool + '/' + id, query);
  }
});

test('A2 indexa operaciones y el ejercicio de tareas en su ruta canónica', () => {
  for (const [query, id] of [['raw strings', 'cadenas/literales-multilinea'], ['StringComparison.Ordinal', 'cadenas/comparacion'],
    ['ref out in', 'metodos/parametros-referencia'], ['recursividad', 'metodos/recursividad'],
    ['collection expressions', 'arrays-y-tuplas/collection-expressions'], ['conteo de tareas', 'arrays-y-tuplas/recorrido']]) {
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
