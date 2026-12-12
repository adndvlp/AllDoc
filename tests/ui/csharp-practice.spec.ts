import {expect, test, type Page} from '@playwright/test';
import {loadCsharpExample} from '../../src/practice/adapters/csharp/catalog';
import {openPracticeRegion, practiceRegion, practiceResults, selectPracticeTable} from './practice-helpers';

test.skip(process.env.PRACTICE_CSHARP_PREVIEW !== '1', 'Vista previa del editor C#');

const root = '/apuntes/lenguajes/csharp';
const panel = (page: Page) => page.getByRole('dialog', {name: 'Práctica C#', exact: true});
const run = (page: Page) => panel(page).getByRole('button', {name: 'Ejecutar', exact: true});
const output = (page: Page) => practiceResults(page).getByRole('group', {name: 'stdout', exact: true});

test('C# práctica: sin Worker quedan disponibles las instrucciones y el ZIP', async ({page}) => {
  await page.addInitScript(() => Object.defineProperty(window, 'Worker', {value: undefined}));
  await page.goto(root + '/fundamentos/definicion');
  await page.getByText('Ejecutar en tu entorno', {exact: true}).first().click();
  await expect(page.getByRole('link', {name: 'Descargar proyecto ZIP', exact: true})).toBeVisible();
  await expect(page.getByRole('button', {name: /^Probar este ejemplo:|^Practicar C#$/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

async function open(page: Page) {
  await page.getByRole('button', {name: /^Probar este ejemplo:/}).click();
  const enabled = run(page).and(page.locator(':enabled'));
  const failure = panel(page).getByRole('alert').filter({hasText: 'No se pudo preparar la práctica'});
  await expect(enabled.or(failure).first()).toBeVisible({timeout: 95_000});
  if (await failure.isVisible()) throw new Error(await failure.innerText());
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

test('C# práctica: C ejecuta un filtro editado sin red y conserva la semilla original', async ({page, context}) => {
  test.setTimeout(160_000);
  await page.goto(root + '/linq/where');
  const editor = await open(page);
  const data = practiceRegion(page, 'data');
  await expect(data.getByText('Semilla original', {exact: true})).toBeVisible();
  const tasks = await selectPracticeTable(page, 'tareas');
  await expect(tasks.locator('tbody tr')).toHaveCount(6);
  const users = await selectPracticeTable(page, 'usuarios');
  await expect(users.getByRole('cell', {name: 'Eva', exact: true})).toBeVisible();
  await expect(panel(page).locator('[data-practice-region="data"] + [data-practice-region]'))
    .toHaveAttribute('data-practice-region', 'editor');
  const {code: original} = await loadCsharpExample('csharp/linq/where/filtrar-pendientes');
  await context.setOffline(true);
  try {
    await run(page).click();
    await expect(output(page).locator('pre')).toHaveText('Pendientes: 1,3,4,6\nAna: 2\nVencidas: 1\n', {timeout: 15_000});
    const edited = original.replace('Where(tarea => !tarea.IsDone)', 'Where(tarea => !tarea.IsDone && tarea.EstimatedHours >= 3m)');
    await editor.fill(edited);
    await expect(practiceResults(page)).toContainText('Este resultado corresponde a una versión anterior del código.');
    await run(page).click();
    await expect(output(page).locator('pre')).toHaveText('Pendientes: 3,6\nAna: 1\nVencidas: 0\n', {timeout: 15_000});
    await expect((await selectPracticeTable(page, 'tareas')).locator('tbody tr')).toHaveCount(6);
    await expect(data.getByText('Semilla original', {exact: true})).toBeVisible();
  } finally {await context.setOffline(false);}
});

test('C# práctica: C serializa JSON y enfoca la línea de una advertencia nullable', async ({page}) => {
  test.setTimeout(145_000);
  await page.goto(root + '/biblioteca-estandar/json');
  const editor = await open(page);
  await expect(practiceRegion(page, 'data')).toHaveCount(0);
  const {code: original} = await loadCsharpExample('csharp/biblioteca-estandar/json/serializar-y-leer-una-tarea');
  await editor.fill(original.replace('?.Titulo}', '.Titulo.ToUpperInvariant()}'));
  await run(page).click();
  await expect(output(page).locator('pre')).toHaveText('Nombre en JSON: titulo\nRecuperada: LEER\nJSON inválido\n', {timeout: 15_000});
  const warning = practiceResults(page).getByRole('status').filter({hasText: 'CS8602'});
  await warning.getByRole('button', {name: 'Ir a Program.cs, línea 8', exact: true}).click();
  await expect(editor).toBeFocused();
});

test('C# práctica: C completa la espera, cancela otra ejecución y conserva el borrador', async ({page}) => {
  test.setTimeout(210_000);
  await page.goto(root + '/asincronia-y-concurrencia/cancelacion');
  const editor = await open(page);
  const {code: original} = await loadCsharpExample('csharp/asincronia-y-concurrencia/cancelacion/informe-cancelable-de-tareas');
  await run(page).click();
  await expect(output(page)).toContainText('Informe cancelado', {timeout: 15_000});
  await expect(output(page)).toContainText('Pendientes en JSON: [1,3,4,6]');
  const pending = 'using System.Threading;\nusing System.Threading.Tasks;\nawait Task.Delay(Timeout.Infinite);';
  await editor.fill(pending);
  await run(page).click();
  await expect(practiceResults(page).getByText('Ejecutando en .NET WebAssembly…', {exact: true})).toBeVisible({timeout: 12_000});
  await panel(page).getByRole('button', {name: 'Detener', exact: true}).click();
  await expect(practiceResults(page)).toContainText('Ejecución detenida');
  await expect(editor).toContainText('await Task.Delay(Timeout.Infinite);');
  await expect(run(page)).toBeEnabled({timeout: 95_000});
  await editor.fill(original.replace('await Task.Yield();', 'await Task.Delay(80, token);'));
  await run(page).click();
  await expect(output(page)).toContainText('Informe cancelado', {timeout: 15_000});
  await expect(practiceRegion(page, 'data').getByText('Semilla original', {exact: true})).toBeVisible();
});

test('C# práctica: Ctrl+Espacio y Enter insertan sugerencias sin ejecutar el código', async ({page, context}) => {
  test.setTimeout(145_000);
  await page.goto(root + '/fundamentos/definicion');
  const editor = await open(page);
  const verified = await panel(page).getByText(/Sugerencias semánticas verificadas/).isVisible();
  await context.setOffline(true);
  try {
    await editor.fill('using System;\n// 🧪\nConsole.WriteLvie');
    await editor.press('End');
    for (let index = 0; index < 3; index++) await editor.press('ArrowLeft');
    await editor.press('Control+Space');
    await expect(panel(page).getByRole('option', {name: /^WriteLine/})).toHaveAttribute('aria-selected', 'true');
    // CodeMirror ignora Enter durante los primeros 75 ms del menú.
    await page.waitForTimeout(100);
    await editor.press('Enter');
    await expect(editor.locator('.cm-line').last()).toHaveText('Console.WriteLine');
    await expect(panel(page).getByRole('listbox')).toHaveCount(0);

    if (verified) {
      await editor.fill('using System.Collections.Generic;\nvar x = new List<int>();\nx.Ad');
      await editor.press('End');
      await editor.press('Control+Space');
      const labels = panel(page).getByRole('option').locator('.cm-completionLabel');
      await expect(labels.filter({hasText: /^Add$/})).toBeVisible();
      await expect(labels.filter({hasText: /^AddRange$/})).toBeVisible();
      await editor.press('Escape');
    }
    await expect(practiceResults(page)).toHaveCount(0);
  } finally {await context.setOffline(false);}
});

test('C# práctica: cierre por teclado al 200 %, ejecución sin red y acceso local a C# 15', async ({page, context}) => {
  test.setTimeout(145_000);
  await page.setViewportSize({width: 320, height: 760});
  const downloads: string[] = [];
  context.on('request', request => {
    if (new URL(request.url()).pathname.startsWith('/csharp/')) downloads.push(request.url());
  });
  await page.goto(root + '/fundamentos/definicion');
  await page.addStyleTag({content: 'html {font-size: 200% !important}'});
  await expect.poll(() => page.evaluate(() => Math.max(document.body.scrollWidth,
    document.documentElement.scrollWidth) - innerWidth)).toBeLessThanOrEqual(1);
  const trigger = page.getByRole('button', {name: 'Practicar C#', exact: true});
  await expect(trigger).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  expect(downloads).toHaveLength(0);

  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = panel(page);
  await expect(dialog).toHaveAttribute('data-layout', 'modal');
  await expect(run(page)).toBeEnabled({timeout: 95_000});
  const editor = (await openPracticeRegion(page, 'editor')).getByRole('textbox', {name: 'Código C#', exact: true});
  await editor.focus();
  await expect(editor).toBeFocused();
  await expect.poll(() => editor.evaluate(element => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(27);
  await expect.poll(() => dialog.evaluate(element => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1);
  await page.keyboard.press('Tab');
  await expect(editor).not.toBeFocused();
  expect(downloads.some(url => url.endsWith('/release.json'))).toBe(true);

  const prepared = downloads.length;
  await context.setOffline(true);
  try {
    await editor.fill('using System; Console.WriteLine(6 * 7);');
    await editor.press('ControlOrMeta+Enter');
    await expect(output(page).locator('pre')).toHaveText('42', {timeout: 20_000});
    expect(downloads).toHaveLength(prepared);
  } finally {await context.setOffline(false);}

  await dialog.getByRole('button', {name: 'Volver al apunte', exact: true}).focus();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.goto(root + '/versiones/union-types');
  await expect(page.getByRole('heading', {level: 1, name: 'C# 15 — union types'})).toBeVisible();
  await expect(page.getByRole('button', {name: /^Probar este ejemplo:|^Practicar C#$/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  expect(downloads).toHaveLength(prepared);
});
