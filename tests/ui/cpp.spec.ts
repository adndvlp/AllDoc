import {expect, test} from '@playwright/test';

const root = '/apuntes/lenguajes/cpp';
const functions = root + '/funciones';
const references = functions + '/referencias';

test('cpp: rutas de entrada, búsqueda T& y favoritos de la ficha local', async ({page}) => {
  for (const [path, destination, heading] of [[root, root + '/introduccion/definicion', 'Introducción'],
    [functions, functions + '/definicion', 'Funciones']]) {
    await page.goto(path, {waitUntil: 'commit'});
    await expect(page).toHaveURL(destination);
    await expect(page.getByRole('heading', {level: 1, name: heading})).toBeVisible();
  }

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('T&');
  const link = search.getByRole('link').first();
  await expect(link).toHaveAttribute('href', references);
  await link.click();
  await expect(page).toHaveURL(references);
  await expect(page.getByRole('heading', {level: 1, name: 'Referencias T&'})).toBeVisible();
  const note = page.locator('[data-cpp-concept]');
  await note.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(note.locator('pre').filter({hasText: '-std=c++20'})).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  await page.getByRole('button', {name: 'Guardar en favoritos', exact: true}).click();
  await page.reload();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos', exact: true})).toHaveAttribute('aria-pressed', 'true');
});

test('cpp: grupos de fundamentos y reto de mediciones reproducible desde su ficha', async ({page}) => {
  await page.goto('/apuntes/lenguajes');
  const topic = page.locator('[data-catalog-item="cpp"]');
  await expect(topic).toContainText('301 conceptos');
  await topic.getByLabel('C++', {exact: true}).press('Enter');
  await expect(topic.locator('[data-cpp-group]')).toHaveCount(30);
  const flow = topic.locator('[data-cpp-group="control-flujo"]');
  await flow.getByLabel('Control de flujo', {exact: true}).press('Space');
  await flow.getByRole('link', {name: 'Validación, centinelas y acumuladores'}).click();
  await expect(page).toHaveURL(root + '/control-flujo/patrones-secuencias');

  const challenge = page.locator('[data-cpp-example="Reto de B1 · resumir mediciones"]');
  await challenge.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(challenge.locator('pre').filter({hasText: '-std=c++20'})).toContainText('4 12 0 12 4');
  await challenge.getByText('Ver salida esperada', {exact: true}).click();
  await expect(challenge.getByRole('region', {name: /^Resultado de/})).toContainText('Suma: 28');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('cpp: ruta de Polimorfismo, diagnóstico de override y reto de destrucción local', async ({page}) => {
  const group = root + '/polimorfismo';
  await page.goto(group, {waitUntil: 'commit'});
  await expect(page).toHaveURL(group + '/definicion');
  await page.goto(group + '/override-final');
  const invalid = page.locator('[data-cpp-example="Rechaza una firma que pierde const"]');
  await invalid.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(invalid.locator('pre').filter({hasText: '-fsyntax-only'})).toBeVisible();
  await invalid.getByText('Ver diagnóstico esperado', {exact: true}).click();
  const diagnostic = invalid.getByRole('region', {name: /^Resultado de/});
  await expect(diagnostic).toContainText('main.cpp, línea 5');
  await expect(diagnostic).toContainText('override');

  await page.goto(group + '/destructor-virtual');
  const challenge = page.locator('[data-cpp-example="Reto de B3 · recorrer y liberar equipos polimórficos"]');
  await challenge.getByText('Ver salida esperada', {exact: true}).click();
  await expect(challenge.getByRole('region', {name: /^Resultado de/})).toContainText(/Destruye actuador[\s\S]*Destruye sensor/);
  await expect(challenge.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
});

test('cpp: inventario multifichero y semilla de archivos disponibles desde sus rutas', async ({page}) => {
  await page.goto(root + '/colecciones-basicas', {waitUntil: 'commit'});
  await expect(page).toHaveURL(root + '/colecciones-basicas/definicion');
  const inventory = page.locator('[data-cpp-example="Reto de B2 · valorar inventario"]');
  await inventory.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const archive = inventory.getByRole('link', {name: 'Descargar proyecto ZIP'});
  await expect(archive).toHaveAttribute('href', '/practice/cpp/proyectos/colecciones-basicas/definicion/valorar-inventario.zip');
  const [download] = await Promise.all([page.waitForEvent('download'), archive.click()]);
  expect(download.suggestedFilename()).toBe('valorar-inventario.zip');
  await expect(inventory.locator('pre').filter({hasText: '-std=c++20'})).toContainText('Cable USB');
  await inventory.getByText('Ver salida esperada', {exact: true}).click();
  await expect(inventory.getByRole('region', {name: /^Resultado de/})).toContainText('35500');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);

  await page.goto(root + '/archivos/lectura-lineas');
  const products = page.locator('[data-cpp-example="Cuenta las tres filas de la semilla de productos"]');
  await products.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(products.getByRole('link', {name: 'Descargar datos/productos.csv'}))
    .toHaveAttribute('href', '/practice/cpp/datos/productos.csv');
});

test('cpp: contenedores enlaza las fichas originales y el reto genérico muestra orden y ausencia', async ({page}) => {
  const containers = root + '/contenedores';
  await page.goto(containers, {waitUntil: 'commit'});
  await expect(page).toHaveURL(containers + '/definicion');
  const note = page.locator('[data-cpp-concept]');
  await expect(note.getByRole('link', {name: 'std::vector', exact: true}))
    .toHaveAttribute('href', root + '/colecciones-basicas/vector');
  await expect(note.getByRole('link', {name: 'std::array', exact: true}))
    .toHaveAttribute('href', root + '/tipos-compuestos/std-array');

  await page.goto(root + '/algoritmos-stl/sort');
  const challenge = page.locator('[data-cpp-example="Reto de B3 · filtrar, ordenar y buscar productos"]');
  await challenge.getByText('Ver salida esperada', {exact: true}).click();
  await expect(challenge.getByRole('region', {name: /^Resultado de/}))
    .toContainText(/2 Cable USB 3500[\s\S]*1 Sensor 12500[\s\S]*99: ausente/);
  await expect(challenge.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
});

test('cpp: C++ moderno descarga el módulo y muestra C++23 con instrucciones locales', async ({page}) => {
  const group = root + '/cpp-moderno';
  await page.goto(group, {waitUntil: 'commit'});
  await expect(page).toHaveURL(group + '/definicion');
  await page.goto(group + '/modules');
  const module = page.locator('[data-cpp-example="Importa un módulo desde dos archivos"]');
  await module.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(module.locator('pre').filter({hasText: '--precompile'})).toContainText('mediciones.cppm');
  const download = page.waitForEvent('download');
  await module.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('importar-mediciones.zip');

  await page.goto(group + '/expected');
  const expected = page.locator('[data-cpp-example="Valida una cantidad sin lanzar excepciones"]');
  await expected.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(expected.locator('pre').filter({hasText: '-std=c++23'})).toBeVisible();
  await expected.getByText('Ver salida esperada', {exact: true}).click();
  await expect(expected.getByRole('region', {name: /^Resultado de/})).toContainText('Cantidad: 24');
  await expect(expected.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('cpp: concurrencia local, proyecto C y C++ y diagnóstico de ASan', async ({page}) => {
  const group = root + '/concurrencia';
  await page.goto(group, {waitUntil: 'commit'});
  await expect(page).toHaveURL(group + '/definicion');
  await page.goto(group + '/jthread');
  const thread = page.locator('[data-cpp-example="Despierta una espera al solicitar la parada"]');
  await thread.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(thread.locator('pre').filter({hasText: '-pthread'})).toBeVisible();
  await expect(thread.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);

  await page.goto(root + '/interoperabilidad/extern-c');
  const mixed = page.locator('[data-cpp-example="Enlaza una función C desde C++"]');
  await mixed.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(mixed.locator('pre').filter({hasText: '-std=c17'})).toContainText('-std=c++20');
  const download = page.waitForEvent('download');
  await mixed.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('enlazar-objeto-c.zip');

  await page.goto(root + '/herramientas/sanitizers');
  const asan = page.locator('[data-cpp-example="Detecta una lectura fuera del vector con ASan"]');
  await asan.getByText('Ver diagnóstico esperado', {exact: true}).click();
  await expect(asan.getByRole('region', {name: /^Resultado de/})).toContainText('heap-buffer-overflow');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('cpp: ejercicios enlaza los retos originales y descarga el inventario modular con su semilla', async ({page}) => {
  const group = root + '/ejercicios';
  await page.goto(group, {waitUntil: 'commit'});
  await expect(page).toHaveURL(group + '/definicion');
  const note = page.locator('[data-cpp-concept]');
  await note.getByRole('link', {name: 'Resumen de mediciones', exact: true}).click();
  await expect(note.getByRole('link', {name: 'Validación, centinelas y acumuladores', exact: true}))
    .toHaveAttribute('href', root + '/control-flujo/patrones-secuencias');

  await page.goto(group + '/inventario-archivos');
  await expect(note).toContainText('./build/app datos/productos.csv copia.csv');
  await note.getByRole('link', {name: 'Proyecto modular con CMake', exact: true}).click();
  await expect(page).toHaveURL(group + '/proyecto-cmake');
  const project = page.locator('[data-cpp-example="Construye y prueba el inventario modular"]');
  await project.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(project.locator('pre').filter({hasText: 'cmake -S . -B build'})).toContainText('ctest');
  const download = page.waitForEvent('download');
  await project.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('construir-inventario.zip');
  await project.getByText('Ver salida esperada', {exact: true}).click();
  const output = project.getByRole('region', {name: /^Resultado de/});
  await expect(output).toContainText('35500');
  await expect(output).toContainText('copia.csv');
  await expect(project.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});
