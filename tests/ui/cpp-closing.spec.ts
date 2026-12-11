import {expect, test} from '@playwright/test';
import {openPracticeRegion, practiceResults} from './practice-helpers';

test.skip(process.env.PRACTICE_CPP_PREVIEW !== '1', 'Vista previa del editor C++');

test('C++ práctica: cierre con teclado, lectura al 200% y ejecución sin red', async ({page, context, browser}) => {
  test.setTimeout(100_000);
  test.info().annotations.push({type: 'navegador', description: `${browser.browserType().name()} ${browser.version()}`});
  await page.setViewportSize({width: 320, height: 760});
  const downloads: string[] = [];
  context.on('request', request => {
    if (new URL(request.url()).pathname.startsWith('/cpp/')) downloads.push(request.url());
  });
  await page.goto('/apuntes/lenguajes/cpp/funciones/referencias');
  await page.addStyleTag({content: 'html {font-size: 200% !important}'});
  await expect(page.getByRole('heading', {level: 1, name: 'Referencias T&'})).toBeVisible();
  await expect.poll(() => page.evaluate(() => Math.max(document.body.scrollWidth,
    document.documentElement.scrollWidth) - innerWidth)).toBeLessThanOrEqual(1);
  const trigger = page.getByRole('button', {name: 'Practicar C++', exact: true});
  await expect(trigger).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  expect(downloads).toHaveLength(0);

  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', {name: 'Práctica C++', exact: true});
  const run = dialog.getByRole('button', {name: 'Ejecutar', exact: true});
  await expect(dialog).toHaveAttribute('data-layout', 'modal');
  await expect(run).toBeEnabled({timeout: 65_000});
  const editor = (await openPracticeRegion(page, 'editor')).getByRole('textbox', {name: 'Código C++', exact: true});
  await editor.focus();
  await expect(editor).toBeFocused();
  await expect.poll(() => editor.evaluate(element => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(27);
  await expect.poll(() => dialog.evaluate(element => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1);
  await page.keyboard.press('Tab');
  await expect(editor).not.toBeFocused();

  const prepared = downloads.length;
  expect(downloads.some(url => url.endsWith('/manifest.json'))).toBe(true);
  await context.setOffline(true);
  try {
    await editor.fill('#include <iostream>\nint main() { std::cout << 21 + 3; }');
    await editor.press('ControlOrMeta+Enter');
    await expect(practiceResults(page).getByRole('group', {name: 'stdout'}).locator('pre')).toHaveText('24', {timeout: 20_000});
    expect(downloads).toHaveLength(prepared);
  } finally {await context.setOffline(false);}

  await dialog.getByRole('button', {name: 'Volver al apunte', exact: true}).focus();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
