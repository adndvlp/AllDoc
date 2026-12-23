import {expect, test} from '@playwright/test';

const prefix = '/apuntes/analisis-de-datos/excel';

test('excel: las tablas breves se leen completas en pantalla estrecha', async ({page}) => {
  for (const path of ['agregaciones/count', 'agregaciones/product',
    'formulas-y-operadores/operadores-aritmeticos', 'libro-hojas-y-celdas/tipos-de-datos-y-formatos']) {
    await page.goto(prefix + '/' + path);
    await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
    await page.evaluate(() => document.fonts.ready);
    const tables = page.locator('[data-content-note] figure table');
    await expect(tables.first()).toBeVisible();
    const clipped = await tables.evaluateAll(nodes => nodes.flatMap(table => {
      const region = table.parentElement!;
      return region.scrollWidth > region.clientWidth + 1 ? [table.textContent] : [];
    }));
    expect.soft(clipped, path).toEqual([]);
  }
});

test('excel: SUBTOTAL muestra los saltos de fila y permite avanzar a AGGREGATE', async ({page}) => {
  await page.goto(prefix + '/agregaciones/subtotal');
  const sales = page.locator('[data-content-interface="excel"]').first();
  await expect(sales.locator('tbody th')).toHaveText(['1', '2', '3', '5', '6', '7', '9']);
  await expect(sales.locator('[data-hidden-before] th')).toHaveText(['5', '9']);
  const trigger = page.locator('[data-practice-trigger]');
  await expect(trigger).toBeVisible();
  const next = page.locator('.pagination-nav__link--next');
  await page.locator('[data-scroll-panel="content"]').evaluate(el => el.scrollTop = el.scrollHeight);
  const button = (await trigger.boundingBox())!;
  const link = (await next.boundingBox())!;
  expect(link.x + link.width <= button.x || link.y + link.height <= button.y).toBe(true);
  await next.click();
  await expect(page).toHaveURL(prefix + '/agregaciones/aggregate');
  await expect(page.locator('[data-content-note] figcaption')).toHaveText([/#DIV\/0!.*30/, /#DIV\/0!.*30/]);
});

test('excel: catálogo, referencias entre hojas, recálculo y persistencia', async ({page}) => {
  test.setTimeout(55_000);
  let requests = 0;
  page.on('request', request => {if (/alldoc-excel.*\.js|\.wasm(?:$|\?)/.test(request.url())) requests++;});
  await page.goto('/', {waitUntil: 'networkidle'});
  const catalog = page.locator('[data-catalog]');
  await catalog.locator('[data-catalog-item="hojas-de-calculo"] > details > summary').click();
  await catalog.locator('summary[aria-label="Excel"]').click();
  const group = catalog.locator('[data-excel-group="agregaciones"]');
  await expect(group.locator('details')).not.toHaveAttribute('open', '');
  await group.getByLabel('Agregaciones', {exact: true}).click();
  await group.getByRole('link', {name: 'SUM', exact: true}).click();
  await expect(page).toHaveURL(prefix + '/agregaciones/sum');
  expect(requests).toBe(0);
  await page.getByRole('button', {name: 'Probar este ejemplo: Sumar pedidos', exact: true}).click();
  const panel = page.getByRole('dialog', {name: 'Práctica Excel', exact: true});
  const cell = (address: string) => panel.locator(`[data-excel-cell="${address}"]`);
  const input = panel.getByRole('textbox', {name: 'Valor o fórmula', exact: true});
  await expect(cell('Scratch!A1')).toHaveText('2100', {timeout: 20_000});
  expect(requests).toBeGreaterThan(0);
  await expect(input).toHaveValue('=SUM(tSales[amount])');
  await panel.getByRole('button', {name: 'Sales', exact: true}).click();
  await cell('Sales!I2').click();
  await expect(input).toHaveValue('200');
  await input.fill('250');
  await input.press('Enter');
  await expect(cell('Sales!I2')).toHaveText('250');
  await panel.getByRole('button', {name: 'Scratch', exact: true}).click();
  await expect(cell('Scratch!A1')).toHaveText('2150');
  await expect(panel.getByText('Guardado local', {exact: true})).toBeVisible();
  await page.reload({waitUntil: 'networkidle'});
  await page.getByRole('button', {name: 'Practicar Excel', exact: true}).click();
  await expect(cell('Scratch!A1')).toHaveText('2150', {timeout: 20_000});
});

test('excel: matrices dinámicas, sugerencias y scroll confinado a la cuadrícula', async ({page}) => {
  test.setTimeout(55_000);
  await page.goto(prefix + '/matrices-dinamicas/sequence-y-randarray', {waitUntil: 'networkidle'});
  const note = page.locator('[data-excel-concept]');
  await expect(note.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(1);
  await note.getByRole('button', {name: /Probar este ejemplo/}).click();
  const panel = page.getByRole('dialog', {name: 'Práctica Excel', exact: true});
  const cell = (address: string) => panel.locator(`[data-excel-cell="${address}"]`);
  await expect(cell('Scratch!A4')).toHaveText('16', {timeout: 20_000});
  await expect(cell('Scratch!A1')).toHaveText('10');
  const region = panel.getByRole('region', {name: 'Cuadrícula Scratch'});
  expect(await region.evaluate(element => element.scrollWidth > element.clientWidth)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await expect(panel.getByRole('grid', {name: 'Hoja Scratch'})).toHaveCount(1);
  await expect(region).toHaveScreenshot('excel-cuadricula.png');

  await cell('Scratch!B1').click();
  const input = panel.getByRole('textbox', {name: 'Valor o fórmula', exact: true});
  await input.fill('=SU');
  await panel.getByRole('button', {name: 'SUM', exact: true}).click();
  await expect(input).toHaveValue('=SUM(');
  await input.fill('=SUM(A1:A4)');
  await panel.getByRole('button', {name: 'Aplicar', exact: true}).click();
  await expect(cell('Scratch!B1')).toHaveText('52');
  await panel.getByRole('button', {name: 'Restaurar libro', exact: true}).click();
  await expect(cell('Scratch!A4')).toBeEmpty();
});
