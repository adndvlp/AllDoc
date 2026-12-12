import {expect, test} from '@playwright/test';
import {expectSelectedHeaderArea} from './header-helpers';

const root = '/apuntes/lenguajes/csharp';
const group = root + '/tipos-y-variables';
const definition = group + '/definicion';
const nullable = group + '/nullable-referencia';

test('csharp: enlaces de entrada y catálogo por teclado abren la ficha canónica', async ({page}) => {
  for (const [path, destination, heading] of [[root, root + '/fundamentos/definicion', 'Fundamentos'],
    [group, definition, 'Tipos y variables'], [root + '/operadores', root + '/operadores/definicion', 'Operadores'],
    [root + '/arrays-y-tuplas', root + '/arrays-y-tuplas/definicion', 'Arrays y tuplas']]) {
    await page.goto(path, {waitUntil: 'commit'});
    await expect(page).toHaveURL(destination);
    await expect(page.getByRole('heading', {level: 1, name: heading})).toBeVisible();
  }
  await page.goto('/apuntes/lenguajes');
  const topic = page.locator('[data-catalog-item="csharp"]');
  await expect(topic.locator('details[open]')).toHaveCount(0);
  await expect(topic).toContainText('305 conceptos');
  await topic.getByLabel('C#', {exact: true}).press('Enter');
  await topic.getByLabel('Tipos y variables', {exact: true}).press('Space');
  await topic.getByRole('link', {name: 'Referencias anulables', exact: true}).click();
  await expect(page).toHaveURL(nullable);
  await expectSelectedHeaderArea(page, 'Lenguajes');
  const compact = page.viewportSize()!.width <= 996;
  if (compact) await page.locator('.navbar__toggle').click();
  const menu = page.locator(compact ? '.navbar-sidebar .theme-doc-sidebar-menu' : '.theme-doc-sidebar-container .theme-doc-sidebar-menu');
  await expect(menu.getByRole('button', {name: 'C#', exact: true})).toHaveAttribute('aria-expanded', 'true');
  await expect(menu.getByRole('button', {name: 'Tipos y variables', exact: true})).toHaveAttribute('aria-expanded', 'true');
  await expect(menu.getByRole('link', {name: 'Referencias anulables', exact: true})).toHaveAttribute('aria-current', 'page');
});

test('csharp: C# 15 muestra el destino .NET 11, la salida y la descarga local', async ({page}) => {
  await page.goto(root + '/versiones/union-types');
  await expect(page.getByRole('heading', {level: 1, name: 'C# 15 — union types'})).toBeVisible();
  const recipe = page.locator('[data-csharp-example="Representar una lectura o un error"]');
  await expect(recipe.locator('pre').first()).toContainText('union Resultado');
  await recipe.getByText('Ver salida esperada', {exact: true}).click();
  await expect(recipe.getByRole('region', {name: /^Resultado de/})).toContainText('Lectura 24');
  await recipe.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(recipe).toContainText('C# 15.0');
  await expect(recipe).toContainText('net11.0');
  const download = page.waitForEvent('download');
  await recipe.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('representar-lectura.zip');
  await expect(recipe.getByRole('button', {name: /^Probar este ejemplo/})).toHaveCount(0);

  await page.goto(root + '/versiones/static-interface-members');
  const compatibility = page.locator('[data-csharp-example="Consumir un método estático de una biblioteca netstandard2.0"]');
  await compatibility.getByText('Ver resultado esperado', {exact: true}).click();
  await expect(compatibility.getByRole('region', {name: /^Resultado de/})).toContainText('CS8652');
  await compatibility.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(compatibility).toContainText('C# 15.0');
  await expect(compatibility.getByRole('link', {name: 'Descargar proyecto ZIP'})).toHaveAttribute(
    'href', '/practice/csharp/proyectos/interfaces-estaticas.zip');
});

test('csharp: Windows Forms y Compose muestran las recetas locales y descargan sus proyectos', async ({page}) => {
  for (const [path, heading, title, archive, output] of [
    ['/windows-forms/label-button', 'Label y Button', 'Actualizar la etiqueta desde un botón', 'windows-forms.zip', 'Tarea: Revisar'],
    ['/arquitectura-y-despliegue/compose', 'Compose y configuración', 'Recrear el contenedor y conservar SQLite', 'todo-deploy.zip', '200'],
  ]) {
    await page.goto(root + path);
    await expect(page.getByRole('heading', {level: 1, name: heading})).toBeVisible();
    const recipe = page.locator(`[data-csharp-example="${title}"]`);
    await recipe.getByText('Ver resultado esperado', {exact: true}).click();
    await expect(recipe.getByRole('region', {name: /^Resultado de/})).toContainText(output);
    await recipe.getByText('Ejecutar en tu entorno', {exact: true}).click();
    const download = page.waitForEvent('download');
    await recipe.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
    expect((await download).suggestedFilename()).toBe(archive);
  }
});

test('csharp: Identity enlaza el inicio de sesión local y la descarga con las pruebas de seguridad', async ({page}) => {
  await page.goto(root + '/aspnet-core/identity');
  await expect(page.getByRole('heading', {level: 1, name: 'Autenticación e Identity'})).toBeVisible();
  const recipe = page.locator('[data-csharp-example="Iniciar sesión con una cuenta del ejercicio"]');
  await expect(recipe.locator('pre').first()).toContainText('PasswordSignInAsync');
  await recipe.getByText('Ver resultado esperado', {exact: true}).click();
  await expect(recipe.getByRole('region', {name: /^Resultado de/})).toContainText('/todo');
  await recipe.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const download = page.waitForEvent('download');
  await recipe.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('todo-web.zip');
});

test('csharp: acceso a datos enlaza la migración y los proyectos de SQLite y SQL Server', async ({page}) => {
  await page.goto(root + '/acceso-a-datos');
  await expect(page).toHaveURL(root + '/acceso-a-datos/definicion');
  await expect(page.getByRole('heading', {level: 1, name: 'Acceso a datos'})).toBeVisible();
  const sqlite = page.locator('[data-csharp-example="Preparar todo-web con SQLite"]');
  await expect(sqlite.locator('pre').first()).toContainText('dotnet ef database update');
  await sqlite.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const download = page.waitForEvent('download');
  await sqlite.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('todo-web.zip');
  await page.goto(root + '/acceso-a-datos/parametros-sql');
  const ado = page.locator('[data-csharp-example="Enviar un título como parámetro"]');
  await expect(ado.locator('pre').first()).toContainText('SqlDbType.NVarChar');
  await ado.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(ado.getByRole('link', {name: 'Descargar proyecto ZIP'})).toHaveAttribute('href', '/practice/csharp/proyectos/ado-sqlserver.zip');
});

test('csharp: ASP.NET Core explica el servidor local y descarga todo-web', async ({page}) => {
  await page.goto(root + '/aspnet-core');
  await expect(page).toHaveURL(root + '/aspnet-core/definicion');
  await expect(page.getByRole('heading', {level: 1, name: 'ASP.NET Core'})).toBeVisible();
  const recipe = page.locator('[data-csharp-example="Abrir el proyecto todo-web"]');
  await expect(recipe.locator('pre').first()).toContainText('dotnet restore Todo.Web.slnx --locked-mode');
  await recipe.getByText('Ver resultado esperado', {exact: true}).click();
  await expect(recipe.getByRole('region', {name: /^Resultado de/})).toContainText('/api/todo');
  await recipe.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const download = page.waitForEvent('download');
  await recipe.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('todo-web.zip');
  await expect(recipe.getByRole('button', {name: /^Probar este ejemplo/})).toHaveCount(0);
});

test('csharp: P/Invoke ofrece el proyecto local con la biblioteca C y la salida esperada', async ({page}) => {
  await page.goto(root + '/memoria-e-interoperabilidad/p-invoke');
  await expect(page.getByRole('heading', {level: 1, name: 'P/Invoke'})).toBeVisible();
  const recipe = page.locator('[data-csharp-example="Sumar desde C con DllImport"]');
  await expect(recipe.locator('pre').first()).toContainText('DllImport');
  await recipe.getByText('Ver resultado esperado', {exact: true}).click();
  await expect(recipe.getByRole('region', {name: /^Resultado de/})).toContainText('2 + 3 = 5');
  await recipe.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(recipe).toContainText('native-interop');
  const download = page.waitForEvent('download');
  await recipe.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('native-interop.zip');
  await expect(recipe.getByRole('button', {name: /^Probar este ejemplo/})).toHaveCount(0);
});

test('csharp: todo-console muestra el flujo local y descarga la solución', async ({page}) => {
  await page.goto(root + '/proyectos-y-paquetes');
  await expect(page).toHaveURL(root + '/proyectos-y-paquetes/definicion');
  await expect(page.getByRole('heading', {level: 1, name: 'Proyectos y paquetes'})).toBeVisible();
  const example = page.locator('[data-csharp-example="Ejecutar la solución todo-console"]');
  await expect(example.locator('pre').first()).toContainText('dotnet restore Todo.slnx --locked-mode');
  await example.getByText('Ver resultado esperado', {exact: true}).click();
  await expect(example.getByRole('region', {name: /^Resultado de/})).toContainText('Pendientes: 1,3,4,6');
  await example.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const download = page.waitForEvent('download');
  await example.getByRole('link', {name: 'Descargar solución ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('todo-console.zip');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('csharp: el gestor en memoria muestra las invariantes y descarga el proyecto', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('gestor de tareas en memoria');
  const link = search.getByRole('link').first();
  await expect(link).toHaveAttribute('href', root + '/herencia-e-interfaces/composicion');
  await link.click();

  const example = page.locator('[data-csharp-example="Gestor de tareas en memoria"]');
  await expect(example.locator('pre').first()).toContainText('ITodoService');
  await example.getByText('Ver salida esperada', {exact: true}).click();
  const output = example.getByRole('region', {name: /^Resultado de/});
  for (const line of ['Pendientes: 1,3,4,6', 'Horas pendientes: 9.5', 'Tarea 99: ausente',
    'Título vacío: rechazado', 'Tareas tras los rechazos: 6']) {
    await expect(output).toContainText(line);
  }
  await example.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const download = page.waitForEvent('download');
  await example.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('gestionar-tareas-en-memoria.zip');
});

test('csharp: el informe cancelable muestra la consulta y ofrece el proyecto local', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('informe cancelable de tareas');
  const link = search.getByRole('link').first();
  await expect(link).toHaveAttribute('href', root + '/asincronia-y-concurrencia/cancelacion');
  await link.click();

  const example = page.locator('[data-csharp-example="Generar el informe cancelable de tareas"]');
  await example.getByText('Ver salida esperada', {exact: true}).click();
  const output = example.getByRole('region', {name: /^Resultado de/});
  for (const line of ['Pendientes: 1,3,4,6', 'Eva: 0 pendientes', 'Por vencimiento: 1,3,6,4',
    'Pendientes en JSON: [1,3,4,6]', 'Cambio ajeno: rechazado', 'Informe cancelado']) {
    await expect(output).toContainText(line);
  }
  await example.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const download = page.waitForEvent('download');
  await example.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('informe-cancelable-de-tareas.zip');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('csharp: el conteo de tareas muestra la semilla y los tres bordes y ofrece su ZIP local', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('conteo de tareas');
  const link = search.getByRole('link').first();
  await expect(link).toHaveAttribute('href', root + '/arrays-y-tuplas/recorrido');
  await link.click();

  const example = page.locator('[data-csharp-example="Contar las tareas completadas y pendientes"]');
  await example.getByText('Ver salida esperada', {exact: true}).click();
  const output = example.getByRole('region', {name: /^Resultado de/});
  for (const line of ['Semilla: 2 completadas, 4 pendientes', 'Vacío: 0 completadas, 0 pendientes',
    'Todas completadas: 2 completadas, 0 pendientes', 'Todas pendientes: 0 completadas, 2 pendientes']) {
    await expect(output).toContainText(line);
  }
  await example.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const download = page.waitForEvent('download');
  await example.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('contar-tareas.zip');
});

test('csharp: buscar CS0029 distingue el error y enlaza la práctica de división entera', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('CS0029');
  const result = search.getByRole('link').first();
  await expect(result).toHaveAttribute('href', root + '/fundamentos/errores');
  await result.click();
  const error = page.locator('[data-csharp-example="Detectar una asignación incompatible"]');
  await error.getByText('Ver diagnóstico esperado', {exact: true}).click();
  const diagnostic = error.getByRole('region', {name: /^Resultado de/});
  await expect(diagnostic).toContainText('Error de compilación CS0029');
  await expect(diagnostic).toContainText('Program.cs, línea 3');

  await page.getByRole('navigation', {name: 'Apuntes relacionados'}).getByRole('link', {name: 'División entera y resto'}).click();
  await expect(page).toHaveURL(root + '/operadores/division-y-resto');
  await page.getByText('Ver salida esperada', {exact: true}).click();
  await expect(page.getByRole('region', {name: /^Resultado de/})).toContainText('2.5');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('csharp: CS8602 muestra el diagnóstico esperado, descarga el ZIP y conserva el favorito', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('CS8602');
  const result = search.getByRole('link').first();
  await expect(result).toHaveAttribute('href', nullable);
  await result.click();
  await expect(page.getByRole('heading', {level: 1, name: 'Referencias anulables'})).toBeVisible();
  const diagnostic = page.locator('[data-csharp-example="Reconocer la advertencia CS8602"]');
  await expect(diagnostic.locator('pre').first()).toContainText('Console.WriteLine(nombre.Length)');
  await diagnostic.getByText('Ver diagnóstico esperado', {exact: true}).click();
  await expect(diagnostic.getByRole('region', {name: /^Resultado de/})).toContainText('Advertencia de compilación CS8602');
  await diagnostic.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const project = diagnostic.locator('summary').filter({hasText: /^Ejemplo\.csproj$/});
  await project.click();
  await expect(project.locator('..').locator('pre')).toContainText('<TargetFramework>net10.0</TargetFramework>');
  const download = page.waitForEvent('download');
  await diagnostic.getByRole('link', {name: 'Descargar proyecto ZIP'}).click();
  expect((await download).suggestedFilename()).toBe('advertencia-cs8602.zip');
  await expect(page.getByRole('button', {name: /^Probar este ejemplo:|^Practicar C#$/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  await page.getByRole('button', {name: 'Guardar en favoritos', exact: true}).click();
  await page.reload();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos', exact: true})).toHaveAttribute('aria-pressed', 'true');
});
