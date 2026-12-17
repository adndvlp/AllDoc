import {getTopics} from '../../src/content/catalog';
import {readFile} from 'node:fs/promises';
import {expect, test} from '@playwright/test';

test('alteryx: catálogo, pasos de Designer, búsqueda y descarga de los CSV', async ({page}) => {
  await page.goto('/', {waitUntil: 'domcontentloaded'});
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const catalog = page.locator('[data-catalog="analisis-de-datos"]');
  await catalog.getByLabel('Transformación de datos', {exact: true}).click();
  const alteryx = catalog.locator('[data-catalog-item="alteryx"]');
  const topic = alteryx.getByLabel('Alteryx', {exact: true});
  const count=getTopics('analisis-de-datos').find(topic=>topic.id==='alteryx')!.concepts.length;
  await expect(topic).toContainText(count+' conceptos');
  await topic.click();
  await expect(alteryx.locator('[data-alteryx-group]')).toHaveCount(37);
  const group = alteryx.locator('[data-alteryx-group="workflows-y-entorno"]');
  await group.getByLabel('Workflows y entorno', {exact: true}).click();
  await group.getByRole('link', {name: 'Definición', exact: true}).click();
  await expect(page).toHaveURL(/\/alteryx\/workflows-y-entorno\/definicion$/);
  const note = page.locator('[data-alteryx-concept]');
  const example = note.locator('[data-alteryx-example]');
  await expect(example.getByRole('listitem').first()).toContainText('Arrastra Text Input');
  await expect(example.locator('pre')).toHaveCount(0);
  await expect(page.getByRole('button', {name: /Practicar|Probar este ejemplo/})).toHaveCount(0);
  await example.getByText('Ver resultado esperado', {exact: true}).click();
  await expect(example.getByRole('region', {name: /Resultado de/})).toContainText('Browse muestra los 6 clientes');

  await note.getByText('Preparar los datos de Alteryx', {exact: true}).press('Enter');
  await expect(note.getByText('preparar-datos.md', {exact: true})).toBeVisible();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    note.getByRole('link', {name: 'alteryx-laboratorio.zip', exact: true}).click(),
  ]);
  expect(download.suggestedFilename()).toBe('alteryx-laboratorio.zip');
  expect(await readFile(await download.path())).toEqual(await readFile('static/practice/alteryx/alteryx-laboratorio.zip'));

  await page.getByRole('button', {name: 'Buscar un concepto', exact: true}).click();
  const search = page.getByRole('dialog', {name: 'Buscar en tus apuntes'});
  await search.getByRole('searchbox').fill('Alteryx último pedido por cliente');
  const result = search.getByRole('link').first();
  await expect(result).toHaveAttribute('href', '/apuntes/analisis-de-datos/alteryx/unique-y-duplicados/conservar-el-mas-reciente');
  await result.click();
  await expect(note.getByRole('heading', {name: 'Último pedido por cliente', exact: true})).toBeVisible();
});
