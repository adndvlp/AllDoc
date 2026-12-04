import {expect, test} from '@playwright/test';

const root = '/apuntes/lenguajes/cpp';
const functions = root + '/funciones';
const references = functions + '/referencias';

test('cpp: rutas de entrada, búsqueda T& y favoritos de la ficha local', async ({page}) => {
  for (const path of [root, functions]) {
    await page.goto(path, {waitUntil: 'commit'});
    await expect(page).toHaveURL(functions + '/definicion');
    await expect(page.getByRole('heading', {level: 1, name: 'Funciones'})).toBeVisible();
  }

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('T&');
  const link = search.getByRole('link').first();
  await expect(link).toHaveAttribute('href', references);
  await link.click();
  await expect(page).toHaveURL(references);
  await expect(page.getByRole('heading', {level: 1, name: 'Referencias T&'})).toBeVisible();
  const note = page.locator('[data-cpp-concept]');
  await note.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(note.locator('pre').filter({hasText: '-std=c++20'})).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  await page.getByRole('button', {name: 'Guardar en favoritos', exact: true}).click();
  await page.reload();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos', exact: true})).toHaveAttribute('aria-pressed', 'true');
});
