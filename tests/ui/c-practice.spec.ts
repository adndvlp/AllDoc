import {expect, test, type Page} from '@playwright/test';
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
