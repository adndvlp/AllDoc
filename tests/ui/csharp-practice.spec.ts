import {expect, test, type Page} from '@playwright/test';
import {openPracticeRegion, practiceResults} from './practice-helpers';

test.skip(process.env.PRACTICE_CSHARP_PREVIEW !== '1', 'Vista previa del editor C#');

const root = '/apuntes/lenguajes/csharp';
const panel = (page: Page) => page.getByRole('dialog', {name: 'Práctica C#', exact: true});
const run = (page: Page) => panel(page).getByRole('button', {name: 'Ejecutar', exact: true});
const output = (page: Page) => practiceResults(page).getByRole('group', {name: 'stdout', exact: true});

async function open(page: Page) {
  await page.getByRole('button', {name: /^Probar este ejemplo:/}).click();
  await expect(run(page)).toBeEnabled({timeout: 95_000});
  return (await openPracticeRegion(page, 'editor')).getByRole('textbox', {name: 'Código C#', exact: true});
}

test('C# práctica: carga diferida, archivo completo sin red y diagnóstico con salida anterior', async ({page, context}) => {
  test.setTimeout(145_000);
  const traffic: string[] = [];
  context.on('request', request => {if (new URL(request.url()).pathname.startsWith('/csharp/')) traffic.push(request.url());});
  await page.goto(root + '/fundamentos/definicion');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  expect(traffic).toHaveLength(0);
  const editor = await open(page);
  await expect(editor).toContainText('Hola, C#');
  await expect(panel(page).getByRole('button', {name: 'Datos', exact: true})).toHaveCount(0);
  const isolated = page.frames().find(frame => frame.url().endsWith('/csharp/frame.html'))!;
  expect(await isolated.evaluate(() => {
    try {return window.parent.document === undefined;} catch (error) {return (error as Error).name === 'SecurityError';}
  })).toBe(true);
  const before = traffic.length;
  await context.setOffline(true);
  try {
    await run(page).click();
    await expect(output(page)).toHaveText(/Hola, C#/);
    await editor.fill('using System; Console.WriteLine(6 * 7);');
    await editor.press('ControlOrMeta+a');
    await editor.press('ArrowLeft');
    await editor.press('Shift+ArrowRight');
    await editor.press('ControlOrMeta+Enter');
    await expect(output(page)).toHaveText(/42/);
    await editor.fill('/* 🧪 */ int a = "x";');
    await run(page).click();
    const result = practiceResults(page);
    await expect(result.getByRole('alert')).toContainText('CS0029');
    await result.getByRole('button', {name: 'Ir a Program.cs, línea 1'}).click();
    await expect(editor).toBeFocused();
    await result.getByText('Salida de la ejecución anterior', {exact: true}).click();
    await expect(output(page)).toHaveText(/42/);
    expect(traffic).toHaveLength(before);
  } finally {await context.setOffline(false);}
});

test('C# práctica: entrada y argumentos persisten, cancelación conserva el borrador', async ({page}) => {
  test.setTimeout(160_000);
  const path = root + '/fundamentos/entrada-consola';
  await page.goto(path);
  const editor = await open(page);
  await run(page).click();
  await expect(output(page)).toHaveText(/aula norte: Ana/);
  await panel(page).getByRole('textbox', {name: 'Entrada estándar'}).fill('Luis\n');
  await panel(page).getByRole('textbox', {name: 'Argumento 1'}).fill('aula sur');
  await run(page).click();
  await expect(output(page)).toHaveText(/aula sur: Luis/);
  const loop = 'while (true) { }';
  await editor.fill(loop);
  await run(page).click();
  await panel(page).getByRole('button', {name: 'Detener', exact: true}).click();
  await expect(practiceResults(page)).toContainText('Ejecución detenida');
  await expect(editor).toContainText(loop);
  await expect(panel(page).getByText('Guardado local', {exact: true})).toBeVisible();
  await page.reload();
  const restored = await open(page);
  await expect(restored).toContainText(loop);
  await expect(panel(page).getByRole('textbox', {name: 'Argumento 1'})).toHaveValue('aula sur');
});

test('C# práctica: las otras recetas corresponden a su ficha y el bloque B conserva la receta local', async ({page}) => {
  test.setTimeout(160_000);
  await page.goto(root + '/fundamentos/errores');
  await open(page);
  await run(page).click();
  await expect(practiceResults(page).getByRole('alert')).toContainText('CS0029');
  await expect(practiceResults(page).getByRole('button', {name: 'Ir a Program.cs, línea 3'})).toBeVisible();
  await page.goto(root + '/operadores/division-y-resto');
  await open(page);
  await run(page).click();
  await expect(output(page).locator('pre')).toHaveText('2\n1\n-2\n-1\n2.5\n');
  await page.goto(root + '/herencia-e-interfaces/composicion');
  await expect(page.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
  await expect(page.getByText('Ejecutar en tu entorno', {exact: true}).first()).toBeVisible();
});

test('C# práctica: B ejecuta una colección editada y abre solo la variante acreditada de restricciones', async ({page}) => {
  test.setTimeout(160_000);
  await page.goto(root + '/colecciones/list');
  const list = await open(page);
  await run(page).click();
  await expect(output(page).locator('pre')).toHaveText('2\nLuis\n');
  const draft = (await list.locator('.cm-line').allTextContents()).join('\n').replace('nombres.Remove("Ana")', 'nombres.Remove("Luis")');
  await list.fill(draft);
  await run(page).click();
  await expect(output(page).locator('pre')).toHaveText('2\nAna\n');

  await page.goto(root + '/genericos/restricciones');
  await expect(page.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(1);
  const constrained = await open(page);
  await expect(constrained).toContainText('Crear<int>()');
  await run(page).click();
  await expect(practiceResults(page).getByRole('alert')).toContainText('CS0452');
  await expect(practiceResults(page).getByRole('button', {name: 'Ir a Program.cs, línea 3'})).toBeVisible();
  const valid = (await constrained.locator('.cm-line').allTextContents()).join('\n').replace('Crear<int>()', 'Crear<object>()');
  await constrained.fill(valid);
  await run(page).click();
  await expect(output(page).locator('pre')).toHaveText('System.Object');
});
