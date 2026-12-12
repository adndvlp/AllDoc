import {expect, test, type Page} from '@playwright/test';
import {openPracticeRegion, practiceResults} from './practice-helpers';

test.skip(process.env.PRACTICE_GO_PREVIEW !== '1', 'Vista previa del editor de Go');

const root = '/apuntes/lenguajes/go';
const home = root + '/fundamentos/definicion';
const print = root + '/fundamentos/salida-fmt';
const panel = (page: Page) => page.getByRole('dialog', {name: 'Práctica Go', exact: true});
const run = (page: Page) => panel(page).getByRole('button', {name: 'Ejecutar', exact: true});
const stdout = (page: Page) => practiceResults(page).getByRole('group', {name: 'stdout'}).locator('pre');
const example = (page: Page) => page.getByRole('button', {name: /^Probar este ejemplo:/});
const source = (expression: string) => `package main\nimport "fmt"\nfunc main() { fmt.Println(${expression}) }`;

async function open(page: Page) {
  await example(page).click();
  const ready = run(page).and(page.locator(':enabled'));
  const failure = panel(page).getByRole('alert').filter({hasText: 'No se pudo preparar la práctica'});
  await expect(ready.or(failure).first()).toBeVisible({timeout: 45_000});
  if (await failure.isVisible()) throw new Error(await failure.innerText());
  return (await openPracticeRegion(page, 'editor')).getByRole('textbox', {name: 'Código Go', exact: true});
}

test('Go práctica: stdin editable, EOF y borrador persistente', async ({page}) => {
  test.setTimeout(90_000);
  await page.goto(root + '/entrada-salida/scan');
  await open(page);
  const stdin = panel(page).getByRole('textbox', {name: 'Entrada estándar', exact: true});
  await expect(stdin).toHaveValue('4\n7\n');
  await run(page).click();
  await expect(stdout(page)).toHaveText('11');
  await stdin.fill('9\n13');
  await expect(practiceResults(page).getByText('Este resultado corresponde a una versión anterior del código.')).toBeVisible();
  await run(page).click();
  await expect(stdout(page)).toHaveText('22');
  await stdin.fill('9\n');
  await run(page).click();
  await expect(practiceResults(page).getByRole('group', {name: 'stderr'}).locator('pre')).toHaveText('Se requieren dos enteros');
  await expect(panel(page).getByText('Guardado local', {exact: true})).toBeVisible();
  await page.reload();
  await page.getByRole('button', {name: 'Practicar Go', exact: true}).click();
  await expect(stdin).toHaveValue('9\n');
});

test('Go práctica: datos descargables, escritura efímera y Recorder sin red', async ({page, context}) => {
  test.setTimeout(100_000);
  await page.goto(root + '/biblioteca/json');
  await open(page);
  const inputs = await openPracticeRegion(page, 'data');
  await inputs.locator('summary').filter({hasText: 'datos/productos.json'}).click();
  await expect(inputs.getByLabel('Vista previa de datos/productos.json')).toContainText('Café');
  await run(page).click();
  await expect(stdout(page)).toHaveText('5 productos, 16 unidades');

  await page.goto(root + '/entrada-salida/archivos');
  const editor = await open(page);
  await run(page).click();
  await expect(stdout(page)).toHaveText('Pan: 7');
  const outputs = await openPracticeRegion(page, 'data');
  const report = outputs.locator('summary').filter({hasText: 'resumen.txt'});
  await report.click();
  await expect(outputs.getByLabel('Vista previa de resumen.txt')).toHaveText('Pan: 7');
  await editor.fill('package main\nimport ("fmt"; "os")\nfunc main() { _, err := os.ReadFile("resumen.txt"); fmt.Println(os.IsNotExist(err)) }');
  await run(page).click();
  await expect(stdout(page)).toHaveText('true');
  await expect(report).toHaveCount(0);

  await page.goto(root + '/http/httptest');
  await open(page);
  await context.setOffline(true);
  try {
    await run(page).click();
    await expect(stdout(page)).toContainText('200 disponible\nPan 7');
    await expect(stdout(page)).toContainText('404');
  } finally {await context.setOffline(false);}
});

test('Go práctica: carga diferida, sugerencias, archivo completo sin red y diagnóstico navegable', async ({page, context}) => {
  test.setTimeout(90_000);
  const traffic: string[] = [];
  context.on('request', request => {if (/^\/go\//.test(new URL(request.url()).pathname)) traffic.push(request.url());});
  await page.goto(home);
  await expect(example(page)).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  expect(traffic).toHaveLength(0);
  const editor = await open(page);
  await expect(editor).toBeFocused();
  await expect(panel(page).getByText('main.go', {exact: true})).toBeVisible();
  await expect(panel(page).getByRole('button', {name: 'Datos', exact: true})).toHaveCount(0);
  await expect(practiceResults(page)).toHaveCount(0);
  const packages = panel(page).getByText('Paquetes disponibles', {exact: true});
  await packages.click();
  await expect(panel(page).getByText(/bufio, bytes, cmp, context, encoding\/csv, encoding\/json/)).toBeVisible();
  await packages.click();
  const frame = page.frames().find(item => item.url().endsWith('/go/frame.html'))!;
  expect(await frame.evaluate(() => {
    try {void parent.document; return false;} catch (error) {return (error as Error).name === 'SecurityError';}
  })).toBe(true);

  await editor.fill('package main\nfunc');
  await editor.press('Control+Space');
  const template = panel(page).getByRole('option')
    .filter({has: page.locator('.cm-completionLabel').filter({hasText: /^func main$/})});
  await template.click();
  await expect(editor).toContainText('func main() {');
  await editor.fill('package main\nimport "fmt"\nfunc main() { fmt.Pr');
  await editor.press('Control+Space');
  const suggestion = panel(page).getByRole('option')
    .filter({has: page.locator('.cm-completionLabel').filter({hasText: /^Println$/})});
  await expect(suggestion).toBeVisible();
  await suggestion.click();
  await expect(editor).toContainText('fmt.Println');
  await editor.fill(source('2+7'));
  const loaded = traffic.filter(url => /part-\d+$/.test(url)).length;
  expect(loaded).toBeGreaterThan(0);
  await context.setOffline(true);
  try {
    await editor.press('ControlOrMeta+a');
    await editor.press('ArrowLeft');
    await editor.press('Shift+ArrowRight');
    await editor.press('ControlOrMeta+Enter');
    await expect(stdout(page)).toHaveText('9');
    await expect(practiceResults(page).getByText('Código de salida 0')).toBeVisible();
    await editor.fill(source('/* café 🐹 */ noExiste'));
    await expect(practiceResults(page)).toContainText('versión anterior del código');
    await run(page).click();
    await expect(practiceResults(page).getByRole('alert')).toContainText('undefined: noExiste');
    await expect(stdout(page)).toHaveCount(0);
    await practiceResults(page).getByRole('button', {name: 'Ir a main.go, línea 3'}).click();
    await expect(editor).toBeFocused();
    await editor.fill(source('2+8'));
    await run(page).click();
    await expect(stdout(page)).toHaveText('10');
    await editor.fill('package main\nfunc main() { panic("prueba de Go") }');
    await run(page).click();
    await expect(practiceResults(page).getByRole('group', {name: 'stderr'})).toContainText('panic: prueba de Go');
    await expect(practiceResults(page).getByText('Código de salida 2')).toBeVisible();
    expect(traffic.filter(url => /part-\d+$/.test(url))).toHaveLength(loaded);
  } finally {await context.setOffline(false);}
});

test('Go práctica: dos semillas acreditadas, cancelación, borrador separado y restauración', async ({page}, info) => {
  test.setTimeout(90_000);
  await page.goto(home);
  const editor = await open(page);
  await run(page).click();
  await expect(stdout(page)).toHaveText('Inventario listo');
  const loop = 'package main\nfunc main() { for {} }';
  await editor.fill(loop);
  await run(page).click();
  await expect(practiceResults(page).getByText('Ejecutando Go en WASI…', {exact: true})).toBeVisible({timeout: 12_000});
  await panel(page).getByRole('button', {name: 'Detener', exact: true}).click();
  await expect(practiceResults(page)).toContainText('Ejecución detenida');
  await expect(editor).toContainText('for {}');
  await run(page).click();
  await expect(practiceResults(page)).toContainText('Plazo de ejecución agotado', {timeout: 15_000});
  await expect(practiceResults(page)).toContainText('Se alcanzó el tiempo máximo');
  await editor.fill(source('"borrador uno"'));
  await expect(panel(page).getByText('Guardado local', {exact: true})).toBeVisible();
  await run(page).click();
  await expect(stdout(page)).toHaveText('borrador uno');
  await panel(page).getByRole('button', {name: 'Volver al apunte', exact: true}).click();
  await expect(page.getByRole('button', {name: 'Practicar Go', exact: true})).toBeFocused();
  await page.goto(print);
  await open(page);
  await run(page).click();
  await expect(stdout(page)).toHaveText(/Producto: Café 4\s+Precio: 25.50/);
  await page.goto(home);
  await expect(await open(page)).toContainText('borrador uno');
  await expect(practiceResults(page)).toHaveCount(0);
  await panel(page).getByRole('button', {name: 'Opciones de código', exact: true}).click();
  page.once('dialog', dialog => dialog.accept());
  await panel(page).getByRole('button', {name: 'Restaurar código inicial', exact: true}).click();
  await expect(editor).toContainText('Inventario listo');
  if (info.project.name === 'celular-pequeno') {
    await page.evaluate(() => {document.documentElement.style.fontSize = '200%';});
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await page.setViewportSize({width: 568, height: 320});
    await expect(panel(page)).toBeVisible();
    await expect(editor).toContainText('Inventario listo');
    await editor.focus();
    await editor.press('Tab');
    await expect(editor).not.toBeFocused();
    await run(page).click();
    await expect(stdout(page)).toHaveText('Inventario listo');
  }
});

test('Go práctica: recupera un fallo de descarga y conserva las recetas locales', async ({page}) => {
  test.setTimeout(75_000);
  const pointer = '**/go/release.json';
  await page.route(pointer, route => route.fulfill({status: 503}));
  await page.goto(home);
  await example(page).click();
  await expect(panel(page).getByRole('alert')).toContainText('No se encontró el runtime de Go');
  await page.unroute(pointer);
  await panel(page).getByRole('button', {name: 'Reintentar', exact: true}).click();
  await expect(run(page)).toBeEnabled({timeout: 45_000});
  await run(page).click();
  await expect(stdout(page)).toHaveText('Inventario listo');
  await page.goto(root + '/concurrencia/race');
  await expect(example(page)).toHaveCount(0);
  await expect(page.getByRole('button', {name: 'Practicar Go', exact: true})).toHaveCount(0);
  await expect(page.getByText('Ejecutar en tu entorno', {exact: true}).first()).toBeVisible();
  await page.addInitScript(() => {Object.defineProperty(window, 'WebAssembly', {value: undefined});});
  await page.goto(home);
  await expect(example(page)).toHaveCount(0);
  await page.getByText('Ejecutar en tu entorno', {exact: true}).first().click();
  await expect(page.locator('pre').filter({hasText: 'go run main.go'})).toBeVisible();
});

test('Go práctica: B5 conserva los IDs y el total del inventario al editarlo sin red', async ({page, context}) => {
  test.setTimeout(90_000);
  await page.goto(root + '/canales/worker-pool');
  await page.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(page.getByRole('link', {name: 'Descargar proyecto ZIP'})).toHaveAttribute('href', /procesar-inventario\.zip$/);
  const editor = await open(page);
  const {notes} = await import('../../src/content/notes/go/canales');
  const program = notes.find(note => note.id === 'lenguajes/go/canales/worker-pool')!.examples[0].code;
  const edited = program.replace('{{1, 4}, {2, 0}, {3, 7}, {4, 4}, {5, 1}}', '{{3, 7}, {1, 4}, {5, 1}, {2, 0}, {4, 6}}');
  expect(edited).not.toBe(program);
  await context.setOffline(true);
  try {
    await run(page).click();
    await expect(stdout(page)).toHaveText('IDs: [1 2 3 4 5]\nUnidades: 16');
    await editor.fill(edited);
    await run(page).click();
    await expect(stdout(page)).toHaveText('IDs: [1 2 3 4 5]\nUnidades: 18');
  } finally {await context.setOffline(false);}
});

test('Go práctica: B5 cancela un contexto y permite detener, agotar el plazo y volver a ejecutar', async ({page, context}) => {
  test.setTimeout(90_000);
  await page.goto(root + '/tiempo-cancelacion/with-cancel');
  const editor = await open(page);
  const program = (await editor.locator('.cm-line').allTextContents()).join('\n');
  const waiting = 'package main\nimport "time"\nfunc main() { <-time.After(8 * time.Second) }';
  await context.setOffline(true);
  try {
    await run(page).click();
    await expect(stdout(page)).toHaveText('context canceled\nterminado');
    await expect(practiceResults(page).getByText('Código de salida 0')).toBeVisible();
    await editor.fill(waiting);
    await run(page).click();
    await expect(practiceResults(page).getByText('Ejecutando Go en WASI…', {exact: true})).toBeVisible();
    await panel(page).getByRole('button', {name: 'Detener', exact: true}).click();
    await expect(practiceResults(page)).toContainText('Ejecución detenida');
    expect((await editor.locator('.cm-line').allTextContents()).join('\n')).toBe(waiting);
    await run(page).click();
    await expect(practiceResults(page)).toContainText('Plazo de ejecución agotado', {timeout: 15_000});
    await expect(practiceResults(page)).toContainText('Se alcanzó el tiempo máximo');
    await editor.fill(program);
    await run(page).click();
    await expect(stdout(page)).toHaveText('context canceled\nterminado');
  } finally {await context.setOffline(false);}
});

test('Go práctica: B2 y B3 ejecutan recetas acreditadas y completan campos con UTF-8', async ({page, context}) => {
  test.setTimeout(90_000);
  await page.goto(root + '/slices/append');
  const editor = await open(page);
  await run(page).click();
  await expect(stdout(page)).toHaveText('[4 7] 2 3');
  await context.setOffline(true);
  try {
    const afterCaret = 'Anterior)\n}';
    await editor.fill('package main\nimport "fmt"\ntype Producto struct { Stock int }\nfunc main() {\n'
      + '    café := Producto{Stock: 4}\n    fmt.Println(café.St' + afterCaret);
    await editor.press('ControlOrMeta+a');
    await editor.press('ArrowRight');
    for (let index = 0; index < afterCaret.length; index++) await editor.press('ArrowLeft');
    await editor.press('Control+Space');
    const field = panel(page).getByRole('option')
      .filter({has: page.locator('.cm-completionLabel').filter({hasText: /^Stock$/})});
    await expect(field).toContainText('int');
    await field.click();
    await expect(editor).toContainText('fmt.Println(café.Stock)');
    await expect(editor).not.toContainText('StockAnterior');
    await run(page).click();
    await expect(stdout(page)).toHaveText('4');
  } finally {await context.setOffline(false);}

  await page.goto(root + '/genericos/constraints');
  await expect(example(page)).toHaveCount(1);
  const generic = await open(page);
  await run(page).click();
  await expect(practiceResults(page).getByRole('alert')).toContainText('float64 does not satisfy Cuenta');
  await practiceResults(page).getByRole('button', {name: 'Ir a main.go, línea 13'}).click();
  await expect(generic).toBeFocused();
  const program = (await generic.locator('.cm-line').allTextContents()).join('\n');
  await generic.fill(program.replace('2.5, 3.5', '3, 4'));
  await run(page).click();
  await expect(stdout(page)).toHaveText('7');
});
