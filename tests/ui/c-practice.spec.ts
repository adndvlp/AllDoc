import {expect, test, type Page} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {checkCProjectPanel} from '../fixtures/c-project-ui';
import {openPracticeRegion, practiceResults} from './practice-helpers';

const route = '/apuntes/lenguajes/c/introduccion/compilar-ejecutar';
const infinite = 'int main(void) { volatile unsigned n = 0; for (;;) ++n; }';
const short = '#include <stdio.h>\nint main(void) { puts("recuperado"); return 0; }';

async function open(page: Page) {
  const panel = page.getByRole('dialog', {name: 'Práctica C', exact: true});
  await page.getByRole('button', {name: 'Probar este ejemplo: Compilar un cambio de código'}).click();
  const run = panel.getByRole('button', {name: 'Ejecutar', exact: true});
  await expect(run).toBeEnabled({timeout: 65_000});
  const editor = (await openPracticeRegion(page, 'editor')).getByRole('textbox', {name: 'Código C'});
  return {panel, run, editor, result: practiceResults(page)};
}

test('c práctica: carga diferida, archivo completo sin red y diagnóstico de la revisión actual', async ({page, context}) => {
  test.setTimeout(100_000);
  const assets: string[] = [];
  context.on('request', request => {
    if (new URL(request.url()).origin === 'http://localhost:4174') assets.push(request.url());
  });
  await page.goto(route);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  expect(assets).toHaveLength(0);
  const {panel, run, editor, result} = await open(page);
  await expect(panel.getByRole('button', {name: 'Datos', exact: true})).toHaveCount(0);
  await expect(result).toHaveCount(0);
  await expect(editor).toContainText('cantidad = 3');
  const before = assets.length;
  await context.setOffline(true);
  try {
    await editor.fill('#include <stdio.h>\nint main(void) { printf("%d\\n", 6 * 8); return 0; }');
    await editor.evaluate(element => {
      const range = document.createRange();
      range.selectNodeContents(element.querySelector('.cm-line')!);
      const selection = window.getSelection()!;
      selection.removeAllRanges();
      selection.addRange(range);
    });
    await expect.poll(() => page.evaluate(() => window.getSelection()?.toString())).toBe('#include <stdio.h>');
    await run.click();
    await expect(result.getByRole('group', {name: 'stdout'}).locator('pre')).toHaveText('48');
    await expect(result).toContainText('Código de salida 0');
    await editor.fill('int main(void) { /*😀*/ return no_declarada; }');
    await expect(result).toContainText('versión anterior');
    await run.click();
    await expect(result.getByRole('alert')).toContainText('no_declarada');
    await expect(result.getByRole('group', {name: 'stdout'})).toHaveCount(0);
    await result.getByRole('button', {name: 'Ir a main.c, línea 1'}).click();
    await expect(editor).toBeFocused();
    expect(assets).toHaveLength(before);
  } finally {await context.setOffline(false);}
  await expect(panel.getByText('Guardado local', {exact: true})).toBeVisible();
  await panel.getByRole('button', {name: 'Volver al apunte'}).click();
  await page.reload();
  const reloaded = await open(page);
  await expect(reloaded.editor).toContainText('no_declarada');
  await expect(reloaded.result).toHaveCount(0);
  await reloaded.panel.getByRole('button', {name: 'Reiniciar entorno'}).click();
  await expect(reloaded.run).toBeEnabled({timeout: 65_000});
  await expect(reloaded.editor).toContainText('no_declarada');
  const options = reloaded.panel.getByRole('button', {name: 'Opciones de código'});
  const restore = reloaded.panel.getByRole('button', {name: 'Restaurar código inicial'});
  await options.click();
  await Promise.all([page.waitForEvent('dialog').then(dialog => dialog.dismiss()), restore.click()]);
  await expect(reloaded.editor).toContainText('no_declarada');
  await options.click();
  await Promise.all([page.waitForEvent('dialog').then(dialog => dialog.accept()), restore.click()]);
  await expect(reloaded.editor).toContainText('cantidad = 3');
});

test('c práctica: detener código y fallos de enlace recuperan el mismo editor', async ({page, context}) => {
  test.setTimeout(100_000);
  await page.goto(route);
  const {panel, run, editor, result} = await open(page);
  await context.setOffline(true);
  try {
    await editor.fill(infinite);
    await run.click();
    await expect(result).toContainText('Ejecutando en WASI');
    await panel.getByRole('button', {name: 'Detener', exact: true}).click();
    await expect(result).toContainText('Ejecución detenida');
    await expect(editor).toContainText(infinite);
    await editor.fill('int ausente(void); int main(void) { return ausente(); }');
    await run.click();
    await expect(result.getByRole('alert')).toContainText('Error de enlace');
    await expect(result.getByRole('button', {name: /Ir a main.c/})).toHaveCount(0);
    await editor.fill(short);
    await run.click();
    await expect(result.getByRole('group', {name: 'stdout'}).locator('pre')).toHaveText('recuperado');
  } finally {await context.setOffline(false);}
});

test('c práctica: stdin finito acepta UTF-8, EOF y guarda la entrada al recargar', async ({page}) => {
  test.setTimeout(100_000);
  await page.goto('/apuntes/lenguajes/c/entrada-estandar/stdin-eof');
  const practice = page.getByRole('button', {name: 'Practicar C'});
  await expect(practice).toBeVisible();
  await practice.click();
  const panel = page.getByRole('dialog', {name: 'Práctica C', exact: true});
  const input = panel.getByRole('textbox', {name: 'Entrada estándar'});
  const run = panel.getByRole('button', {name: 'Ejecutar', exact: true});
  const stdout = practiceResults(page).getByRole('group', {name: 'stdout'});
  await expect(input).toHaveValue('abc');
  await input.fill('á😀');
  await expect(run).toBeEnabled({timeout: 65_000});
  await run.press('Enter');
  await expect(stdout).toHaveText(/Bytes: 6/);
  await input.fill('');
  await expect(practiceResults(page)).toContainText('versión anterior');
  await run.press('Enter');
  await expect(stdout).toHaveText(/Bytes: 0/);
  await expect(panel.getByText('Guardado local', {exact: true})).toBeVisible();
  await panel.getByRole('button', {name: 'Volver al apunte'}).click();
  await page.reload();
  await page.getByRole('button', {name: 'Practicar C'}).click();
  await expect(input).toHaveValue('');
  await expect(practiceResults(page)).toHaveCount(0);
});

test('c práctica: argumentos completos, autocompletado dentro del token y rango real de advertencia', async ({page}) => {
  test.setTimeout(100_000);
  await page.goto('/apuntes/lenguajes/c/funciones/argc-argv');
  await page.getByRole('button', {name: 'Practicar C'}).click();
  const panel = page.getByRole('dialog', {name: 'Práctica C', exact: true});
  const arg = panel.getByRole('textbox', {name: 'Argumento 1', exact: true});
  const run = panel.getByRole('button', {name: 'Ejecutar', exact: true});
  const editor = (await openPracticeRegion(page, 'editor')).getByRole('textbox', {name: 'Código C'});
  const result = practiceResults(page);
  await expect(arg).toHaveValue('cuaderno');
  await arg.fill('café 😀 con espacios');
  await panel.getByRole('button', {name: 'Añadir argumento'}).press('Enter');
  await expect(panel.getByRole('textbox', {name: 'Argumento 2', exact: true})).toBeFocused();
  await panel.getByRole('button', {name: 'Quitar argumento 2'}).press('Enter');
  await expect(panel.getByRole('button', {name: 'Añadir argumento'})).toBeFocused();
  await expect(run).toBeEnabled({timeout: 65_000});
  await run.click();
  await expect(result.getByRole('group', {name: 'stdout'})).toHaveText(/Nombre: café 😀 con espacios/);
  await editor.fill('strl_borrador(texto)');
  await editor.press('Home');
  await editor.press('ArrowRight');
  await editor.press('ArrowRight');
  await editor.press('ArrowRight');
  await editor.press('ArrowRight');
  await editor.press('Control+Space');
  await expect(panel.getByRole('option').filter({hasText: 'strlen'})).toBeVisible();
  // CodeMirror ignora Enter durante los primeros 75 ms de apertura de la lista.
  await page.waitForTimeout(100);
  await editor.press('Enter');
  await expect(editor).toHaveText('strlen(texto)');
  await expect(panel.getByRole('listbox')).toHaveCount(0);
  await editor.fill('int main(void) {\n\t/*😀*/ int value = 1;\n\treturn 0;\n}');
  await editor.press('ControlOrMeta+Enter');
  await expect(result.getByRole('status').filter({hasText: 'Advertencia de compilación'})).toContainText('value');
  await expect(result).toContainText('Ejecución completada');
  await result.getByRole('button', {name: 'Ir a main.c, línea 2'}).press('Enter');
  await expect(editor).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.getSelection()?.toString())).toBe('value');
  await editor.press('Tab');
  await expect(editor).not.toBeFocused();
});

test('c práctica: Datos muestra la semilla, descarga la salida binaria y conserva el borrador al reiniciar', async ({page}) => {
  test.setTimeout(100_000);
  await page.goto('/apuntes/lenguajes/c/archivos/fread-fwrite');
  await page.getByRole('button', {name: 'Practicar C'}).click();
  const panel = page.getByRole('dialog', {name: 'Práctica C', exact: true});
  const run = panel.getByRole('button', {name: 'Ejecutar', exact: true});
  const data = await openPracticeRegion(page, 'data');
  const seed = data.getByLabel('Vista previa de datos/medidas.bin', {exact: true});
  await data.locator('summary').filter({hasText: 'datos/medidas.bin'}).click();
  await expect(seed).toHaveText('00 0f 01 2c');
  await expect(seed).toBeVisible();
  await expect(data.getByText('Archivos de la última ejecución', {exact: true})).toHaveCount(0);
  await expect(run).toBeEnabled({timeout: 65_000});
  const stdout = practiceResults(page).getByRole('group', {name: 'stdout'});
  await run.click();
  await expect(stdout).toContainText('Copiados: 4');
  await practiceResults(page).getByRole('button', {name: 'Ver archivos en Datos'}).press('Enter');
  await expect(data.getByRole('button', {name: 'Datos', exact: true})).toBeFocused();
  await data.locator('summary').filter({hasText: 'copia.bin'}).click();
  const output = data.getByLabel('Vista previa de copia.bin', {exact: true});
  await expect(output).toHaveText('00 0f 01 2c');
  const [download] = await Promise.all([page.waitForEvent('download'),
    data.getByRole('link', {name: 'Descargar copia.bin', exact: true}).click()]);
  expect(download.suggestedFilename()).toBe('copia.bin');
  expect([...await readFile(await download.path())]).toEqual([0, 15, 1, 44]);
  await run.click();
  await expect(stdout).toContainText('Copiados: 4');
  const editor = (await openPracticeRegion(page, 'editor')).getByRole('textbox', {name: 'Código C'});
  await editor.fill(short);
  await expect(data.getByRole('status')).toContainText('versión anterior');
  await panel.getByRole('button', {name: 'Reiniciar entorno'}).click();
  await expect(run).toBeEnabled({timeout: 65_000});
  await expect(editor).toContainText('recuperado');
  await expect(output).toHaveCount(0);
  await expect(seed).toHaveText('00 0f 01 2c');
});

test('c práctica: ejecuta el proyecto desde una cabecera y lleva el diagnóstico a su archivo', async ({page}) => {
  test.setTimeout(100_000);
  await checkCProjectPanel(page);
});
