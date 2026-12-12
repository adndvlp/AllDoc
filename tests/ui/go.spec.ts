import {expect, test} from '@playwright/test';
import {expectSelectedHeaderArea} from './header-helpers';

const root = '/apuntes/lenguajes/go';
const append = root + '/slices/append';

test('Go: las entradas cortas y el catálogo llevan a la ficha de append', async ({page}) => {
  for (const [entry, destination] of [[root, root + '/fundamentos/definicion'], [root + '/slices', root + '/slices/definicion']]) {
    await page.goto(entry, {waitUntil: 'commit'});
    await expect(page).toHaveURL(destination);
  }
  await page.goto('/apuntes/lenguajes');
  const topic = page.locator('[data-catalog-item="go"]');
  await expect(topic.locator('details[open]')).toHaveCount(0);
  await topic.getByLabel('Go', {exact: true}).press('Enter');
  await topic.getByLabel('Slices', {exact: true}).press('Space');
  await topic.getByRole('link', {name: 'append', exact: true}).click();
  await expect(page).toHaveURL(append);
  await expectSelectedHeaderArea(page, 'Lenguajes');

  const compact = page.viewportSize()!.width <= 996;
  if (compact) await page.locator('.navbar__toggle').click();
  const menu = page.locator(compact ? '.navbar-sidebar .theme-doc-sidebar-menu' : '.theme-doc-sidebar-container .theme-doc-sidebar-menu');
  await expect(menu.getByRole('button', {name: 'Go', exact: true})).toHaveAttribute('aria-expanded', 'true');
  await expect(menu.getByRole('button', {name: 'Slices', exact: true})).toHaveAttribute('aria-expanded', 'true');
  await expect(menu.getByRole('button', {name: 'Fundamentos', exact: true})).toHaveAttribute('aria-expanded', 'false');
  await expect(menu.getByRole('link', {name: 'append', exact: true})).toHaveAttribute('aria-current', 'page');
});

test('Go: búsqueda de append, receta local y favorito con la misma identidad', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('append go');
  await search.getByRole('link', {name: /append/}).and(search.locator(`[href="${append}"]`)).click();
  await expect(page.getByRole('heading', {level: 1, name: 'append', exact: true})).toBeVisible();
  const recipe = page.locator('[data-go-example="Añadir dos cantidades a un slice vacío"]');
  await expect(recipe.locator('pre').first()).toContainText('append(existencias, 4, 7)');
  await recipe.getByText('Ver salida esperada', {exact: true}).click();
  await expect(recipe.getByRole('region', {name: /^Resultado de/})).toContainText('[4 7] 2 3');
  await recipe.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(recipe).toContainText('go run main.go');
  await expect(page.getByRole('button', {name: /^Probar este ejemplo:|^Practicar Go$/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  await page.getByRole('button', {name: 'Guardar en favoritos', exact: true}).click();
  await page.reload();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos', exact: true})).toHaveAttribute('aria-pressed', 'true');
});

test('Go: := muestra el diagnóstico local y el programa corregido', async ({page}) => {
  const short = root + '/variables-constantes/declaracion-corta';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill(':=');
  await search.locator(`a[href="${short}"]`).click();
  await expect(page).toHaveURL(short);

  const rejected = page.locator('[data-go-example="Provocar una declaración sin nombres nuevos"]');
  await rejected.getByText('Ver diagnóstico esperado', {exact: true}).click();
  const diagnostic = rejected.getByRole('region', {name: /^Resultado de/});
  await expect(diagnostic).toContainText('main.go, línea 7');
  await expect(diagnostic).toContainText('no new variables on left side of :=');

  const corrected = page.locator('[data-go-example="Actualizar una variable existente con igual"]');
  await expect(corrected.locator('pre').first()).toContainText('existencias = 7');
  await corrected.getByText('Ver salida esperada', {exact: true}).click();
  await expect(corrected.getByRole('region', {name: /^Resultado de/})).toContainText('stdout "7\\n"');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('Go: UTF-8 muestra bytes y runas y el selector de estructuras indica la versión', async ({page}) => {
  const utf8 = root + '/texto/utf8-range';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('utf-8 range Go');
  await search.locator(`a[href="${utf8}"]`).click();
  await expect(page).toHaveURL(utf8);

  const count = page.locator('[data-go-example="Contar bytes y recorrer runas de Café"]');
  await count.getByText('Ver salida esperada', {exact: true}).click();
  const result = count.getByRole('region', {name: /^Resultado de/});
  await expect(result).toContainText('5 bytes, 4 runas');
  await expect(result).toContainText('0:C 1:a 2:f 3:é');

  const selectors = root + '/estructuras/literales-selectores';
  await page.goto(selectors);
  const example = page.locator('[data-go-example="Inicializar el stock con una clave promovida"]');
  await expect(example.locator('pre').first()).toContainText('Producto{Nombre: "Café", Stock: 4}');
  await example.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(example).toContainText('Go 1.27 o posterior');
  await expect(example).toContainText('go run main.go');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('Go: búsqueda diagnóstica, receptor puntero y assertion corregida', async ({page}) => {
  const methodSet = root + '/metodos/method-set';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('method Reponer has pointer receiver');
  await search.locator(`a[href="${methodSet}"]`).click();
  await expect(page).toHaveURL(methodSet);

  const wrongReceiver = page.locator('[data-go-example="Rechazar un valor con un método de puntero"]');
  await wrongReceiver.getByText('Ver diagnóstico esperado', {exact: true}).click();
  const compileDiagnostic = wrongReceiver.getByRole('region', {name: /^Resultado de/});
  await expect(compileDiagnostic).toContainText('Error de compilación');
  await expect(compileDiagnostic).toContainText('method Reponer has pointer receiver');
  const rightReceiver = page.locator('[data-go-example="Satisfacer la interfaz con un puntero"]');
  await expect(rightReceiver.locator('pre').first()).toContainText('var reponedor Reponedor = &producto');

  const typeAssertion = root + '/interfaces/type-assertion';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await search.getByRole('searchbox').fill('interface conversion: interface {} is int, not string');
  await search.locator(`a[href="${typeAssertion}"]`).click();
  await expect(page).toHaveURL(typeAssertion);
  const wrongAssertion = page.locator('[data-go-example="Provocar un panic por una assertion incorrecta"]');
  await wrongAssertion.getByText('Ver diagnóstico esperado', {exact: true}).click();
  const runtimeDiagnostic = wrongAssertion.getByRole('region', {name: /^Resultado de/});
  await expect(runtimeDiagnostic).toContainText('Diagnóstico de ejecución');
  await expect(runtimeDiagnostic).toContainText('interface conversion: interface {} is int, not string');
  const rightAssertion = page.locator('[data-go-example="Comprobar una assertion con dos resultados"]');
  await rightAssertion.getByText('Ver salida esperada', {exact: true}).click();
  await expect(rightAssertion.getByRole('region', {name: /^Resultado de/})).toContainText('false');
});

test('Go: constraint rechazado y versión del método genérico', async ({page}) => {
  const constraints = root + '/genericos/constraints';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('float64 does not satisfy Cuenta');
  await search.locator(`a[href="${constraints}"]`).click();
  await expect(page).toHaveURL(constraints);

  const invalid = page.locator('[data-go-example="Rechazar un flotante con una restricción de enteros"]');
  await invalid.getByText('Ver diagnóstico esperado', {exact: true}).click();
  await expect(invalid.getByRole('region', {name: /^Resultado de/})).toContainText('float64 does not satisfy Cuenta');
  const corrected = page.locator('[data-go-example="Sumar valores de un tipo admitido"]');
  await corrected.getByText('Ver salida esperada', {exact: true}).click();
  await expect(corrected.getByRole('region', {name: /^Resultado de/})).toContainText('stdout "7\\n"');

  await page.goto(root + '/genericos/metodos-genericos');
  const method = page.locator('[data-go-example="Transformar el contenido con un parámetro del método"]');
  await expect(method.locator('pre').first()).toContainText('Transformar[U any]');
  await method.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(method).toContainText('Go 1.27 o posterior.');
  const compatible = page.locator('[data-go-example="Transformar el contenido con una función compatible"]');
  await compatible.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(compatible).toContainText('Go 1.18 o posterior.');
});

test('Go: inventario modular con manifiesto, pruebas y descarga del proyecto', async ({page}) => {
  const inventory = root + '/paquetes-modulos/internal-cmd';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('inventario modular go');
  await search.locator(`a[href="${inventory}"]`).click();
  await expect(page).toHaveURL(inventory);

  const recipe = page.locator('[data-go-example="Construir y probar el inventario modular"]');
  await recipe.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(recipe).toContainText('go test ./...');
  await expect(recipe).toContainText('go vet ./...');
  await recipe.locator('summary').filter({hasText: /^go\.mod$/}).click();
  await expect(recipe.locator('pre').filter({hasText: 'module example.com/alldoc/inventario'})).toBeVisible();

  await recipe.getByText('Ver salida esperada', {exact: true}).click();
  await expect(recipe.getByRole('region', {name: /^Resultado de/})).toContainText('stdout "16\\n"');
  const download = page.waitForEvent('download');
  await recipe.getByRole('link', {name: 'Descargar proyecto ZIP', exact: true}).click();
  expect((await download).suggestedFilename()).toBe('inventario-modular.zip');
});

test('Go: inventario concurrente y diagnóstico de carrera con corrección', async ({page}) => {
  const poolRoute = root + '/canales/worker-pool';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('worker pool Go');
  await search.locator(`a[href="${poolRoute}"]`).click();
  await expect(page).toHaveURL(poolRoute);

  const pool = page.locator('[data-go-example="Procesar un inventario con dos workers"]');
  await pool.getByText('Ver salida esperada', {exact: true}).click();
  const result = pool.getByRole('region', {name: /^Resultado de/});
  await expect(result).toContainText('IDs: [1 2 3 4 5]');
  await expect(result).toContainText('Unidades: 16');
  await pool.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const download = page.waitForEvent('download');
  await pool.getByRole('link', {name: 'Descargar proyecto ZIP', exact: true}).click();
  expect((await download).suggestedFilename()).toBe('procesar-inventario.zip');

  const raceRoute = root + '/concurrencia/race';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await search.getByRole('searchbox').fill('WARNING: DATA RACE');
  await search.locator(`a[href="${raceRoute}"]`).click();
  await expect(page).toHaveURL(raceRoute);
  const unsafe = page.locator('[data-go-example="Detectar dos escrituras sin sincronización"]');
  await unsafe.getByText('Ver diagnóstico esperado', {exact: true}).click();
  await expect(unsafe.getByRole('region', {name: /^Resultado de/})).toContainText('WARNING: DATA RACE');
  const fixed = page.locator('[data-go-example="Proteger el mismo contador con un mutex"]');
  await expect(fixed.locator('pre').first()).toContainText('mu.Lock()');
});

test('Go: busca HTTP, descarga sus datos y abre una receta de CGO para ejecución local', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('servidor local Go');
  const route = root + '/http/servidor';
  await search.locator(`a[href="${route}"]`).click();
  await expect(page).toHaveURL(route);
  const server = page.locator('[data-go-example="Servir el inventario y comprobar dos rutas"]');
  await server.getByText('Ver salida esperada', {exact: true}).click();
  const output = server.getByRole('region', {name: /^Resultado de/});
  await expect(output).toContainText('404 producto no encontrado');
  await expect(output).toContainText('Pan');
  await server.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(server).toContainText('go run ./cmd/servidor -comprobar');
  const [json] = await Promise.all([
    page.waitForEvent('download'),
    server.getByRole('link', {name: 'Descargar datos/productos.json', exact: true}).click(),
  ]);
  expect(json.suggestedFilename()).toBe('productos.json');

  await page.goto(root + '/plataformas/cgo');
  const cgo = page.locator('[data-go-example="Llamar una función definida en C"]');
  await cgo.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await cgo.locator('summary').filter({hasText: /^sum\.h$/}).click();
  await expect(cgo.locator('pre').filter({hasText: 'int sumar(int a, int b);'})).toBeVisible();
  const [project] = await Promise.all([
    page.waitForEvent('download'),
    cgo.getByRole('link', {name: 'Descargar proyecto ZIP', exact: true}).click(),
  ]);
  expect(project.suggestedFilename()).toBe('sumar-desde-c.zip');
  await expect(page.getByRole('button', {name: /^Probar este ejemplo:|^Practicar Go$/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('Go: ejercicios integradores en catálogo, búsqueda, favoritos y descarga de la API', async ({page}) => {
  const exercises = root + '/ejercicios';
  await page.goto(exercises, {waitUntil: 'commit'});
  await expect(page).toHaveURL(exercises + '/definicion');
  await expect(page.getByRole('heading', {name: 'Ejercicios integradores', exact: true, level: 1})).toBeVisible();

  await page.goto('/apuntes/lenguajes');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const topic = page.locator('[data-catalog-item="go"]');
  await topic.getByLabel('Go', {exact: true}).press('Enter');
  await topic.getByLabel('Ejercicios integradores', {exact: true}).press('Space');
  await topic.getByRole('link', {name: 'Inventario en memoria', exact: true}).click();
  await expect(page).toHaveURL(exercises + '/inventario');
  const memory = page.locator('[data-go-example="Agrupar el inventario y comprobar sus invariantes"]');
  await memory.getByText('Ver salida esperada', {exact: true}).press('Enter');
  await expect(memory.getByRole('region', {name: /^Resultado de/})).toContainText('16 unidades, 25000 centavos');
  const favorite = page.getByRole('button', {name: 'Guardar en favoritos', exact: true});
  await favorite.press('Enter');
  await expect(page.getByRole('button', {name: 'Quitar de favoritos', exact: true})).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos', exact: true})).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('API local inventario Go');
  await search.locator(`a[href="${exercises}/api-inventario"]`).click();
  await expect(page).toHaveURL(exercises + '/api-inventario');
  const api = page.locator('[data-go-example="Listar productos y comprobar un 404 en JSON"]');
  await api.getByText('Ver salida esperada', {exact: true}).press('Enter');
  await expect(api.getByRole('region', {name: /^Resultado de/})).toContainText('404 producto no encontrado');
  await api.getByText('Ejecutar en tu entorno', {exact: true}).press('Enter');
  await api.locator('summary').filter({hasText: /^internal\/httpapi\/httpapi_test\.go$/}).press('Enter');
  await expect(api.locator('pre').filter({hasText: 'TestAPIEnLoopback'})).toBeVisible();
  const [project] = await Promise.all([
    page.waitForEvent('download'),
    api.getByRole('link', {name: 'Descargar proyecto ZIP', exact: true}).click(),
  ]);
  expect(project.suggestedFilename()).toBe('servir-api-de-inventario.zip');
  await expect(page.getByRole('button', {name: /^Probar este ejemplo:|^Practicar Go$/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
});
