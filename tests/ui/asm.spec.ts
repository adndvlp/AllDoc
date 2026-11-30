import {expect, test} from '@playwright/test';
import {expectSelectedHeaderArea} from './header-helpers';

const movPath = '/apuntes/lenguajes/asm/transferencia/mov';

test('asm: catálogo, búsqueda MOV y receta local con estado de salida', async ({page}) => {
  await page.goto('/apuntes/lenguajes');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const topic = page.locator('[data-catalog-item="asm"]');
  await expect(topic.locator('details[open]')).toHaveCount(0);
  await topic.getByLabel('ASM x86/x64', {exact: true}).click();
  const group = topic.locator('[data-asm-group="transferencia"]');
  await group.getByLabel('Transferencia y direccionamiento', {exact: true}).click();
  await expect(group.getByRole('link').first()).toHaveAccessibleName('Definición');
  await group.getByRole('link', {name: 'MOV', exact: true}).click();
  await expect(page).toHaveURL(movPath);

  await page.goto(movPath);
  await expectSelectedHeaderArea(page, 'Lenguajes');
  await expect(page.getByRole('heading', {name: 'MOV', exact: true})).toBeVisible();
  const article = page.locator('[data-asm-concept]');
  await expect(article.locator('.theme-code-block').getByText('main.asm', {exact: true})).toBeVisible();
  await article.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(article.locator('pre').filter({hasText: 'nasm -f elf64'})).toBeVisible();
  await article.getByText('Ver estado esperado', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('Estado de salida 42');
  await expect(article.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('mov');
  const result = search.locator(`a[href="${movPath}"]`);
  await expect(result).toBeVisible();
  await result.click();
  await expect(page).toHaveURL(movPath);
});
