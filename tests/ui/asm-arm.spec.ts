import {expect, test} from '@playwright/test';
import {expectSelectedHeaderArea} from './header-helpers';

const path = '/apuntes/lenguajes/asm-arm/aritmetica/add';

test('asm arm: catálogo, búsqueda de ADDS y receta A32 con estado esperado', async ({page}) => {
  await page.goto('/apuntes/lenguajes');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const topic = page.locator('[data-catalog="lenguajes"] [data-catalog-item="asm-arm"]');
  await expect(topic.locator('details[open]')).toHaveCount(0);
  await topic.getByLabel('ASM ARM', {exact: true}).click();
  await topic.getByLabel('Aritmética entera', {exact: true}).click();
  await expect(topic.getByRole('link').first()).toHaveAccessibleName('Definición');
  await topic.getByRole('link', {name: 'ADD y ADDS', exact: true}).click();
  await expect(page).toHaveURL(path);
  await page.reload();
  await expectSelectedHeaderArea(page, 'Lenguajes');
  await expect(page.getByRole('heading', {name: 'ADD y ADDS', exact: true})).toBeVisible();

  const note = page.locator('[data-asm-arm-concept]');
  await expect(note.locator('pre').first()).toContainText('add r0, r0, #5');
  await note.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(note.locator('pre').filter({hasText: 'qemu-arm -cpu arm1176'})).toBeVisible();
  await note.getByText('Ver estado esperado', {exact: true}).click();
  await expect(note.getByRole('region')).toContainText('estado 12');
  await expect(note.getByRole('region')).toContainText('estado 16');
  await expect(note.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('ADDS');
  await search.locator(`a[href="${path}"]`).click();
  await expect(page).toHaveURL(path);
});
