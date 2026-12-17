import {getTopics} from '../../src/content/catalog';
import {readFile} from 'node:fs/promises';
import {expect, test} from '@playwright/test';

test('databricks: catálogo, búsqueda de COPY INTO y descarga de datos para el workspace', async ({page}) => {
  await page.goto('/', {waitUntil: 'domcontentloaded'});
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const platforms = page.locator('[data-catalog="analisis-de-datos"] [data-catalog-item="plataformas-de-datos"]');
  await platforms.locator(':scope > details > summary').click();
  const topic = platforms.locator('[data-catalog-item="databricks"]');
  const summary = topic.locator(':scope > details > summary');
  await expect(summary).toHaveAccessibleName('Databricks');
  const count=getTopics('analisis-de-datos').find(topic=>topic.id==='databricks')!.concepts.length;
  await expect(summary).toContainText(count+' conceptos');
  await expect(topic.locator('details[open]')).toHaveCount(0);
  await summary.click();
  const group = topic.locator('[data-databricks-group="arquitectura-y-fundamentos"]');
  await group.getByLabel('Arquitectura y fundamentos', {exact: true}).click();
  await group.getByRole('link', {name: 'Definición', exact: true}).click();
  await expect(page).toHaveURL(/\/databricks\/arquitectura-y-fundamentos\/definicion$/);
  const note = page.locator('[data-databricks-concept]');
  const example = note.locator('[data-databricks-example]');
  await expect(example.getByRole('listitem')).toHaveText([
    'Abre Catalog Explorer y localiza orders.',
    'Abre SQL Editor y selecciona un SQL Warehouse.',
    'Ejecuta SELECT COUNT(*) FROM orders.',
  ]);
  await expect(example.locator('pre')).toHaveCount(0);

  await note.getByText('Preparar el laboratorio de Databricks', {exact: true}).press('Enter');
  await expect(note.getByText('preparar.sql', {exact: true})).toBeVisible();
  await expect(note.getByText('preparar-notebook.py', {exact: true})).toBeVisible();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    note.getByRole('link', {name: 'databricks-laboratorio.zip', exact: true}).click(),
  ]);
  expect(download.suggestedFilename()).toBe('databricks-laboratorio.zip');
  expect(await readFile(await download.path())).toEqual(await readFile('static/practice/databricks/databricks-laboratorio.zip'));
  await page.addStyleTag({content: 'html {font-size: 200% !important}'});
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);

  await page.getByRole('button', {name: 'Buscar un concepto', exact: true}).click();
  const search = page.getByRole('dialog', {name: 'Buscar en tus apuntes'});
  await search.getByRole('searchbox').fill('Databricks COPY INTO cargar pedidos CSV');
  await search.getByRole('link', {name: /COPY INTO/}).click();
  await expect(page).toHaveURL(/\/databricks\/ingesta-de-datos\/copy-into$/);
  await expect(example.locator('pre')).toContainText('COPY INTO lab_copy FROM');
  await example.getByText('Ver resultado esperado', {exact: true}).click();
  await expect(example.getByRole('region', {name: /Resultado de/})).toContainText('8 en una tabla nueva');
  await expect(page.getByRole('button', {name: /Practicar|Probar este ejemplo/})).toHaveCount(0);
});
