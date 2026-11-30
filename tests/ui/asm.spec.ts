import {expect, test} from '@playwright/test';
import {expectSelectedHeaderArea} from './header-helpers';

const movPath = '/apuntes/lenguajes/asm/transferencia/mov';
const helloPath = '/apuntes/lenguajes/asm/herramientas/primer-programa';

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

test('asm: iniciación ordenada y primer programa con comandos, salida y entorno', async ({page}) => {
  await page.goto('/apuntes/lenguajes');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const topic = page.locator('[data-catalog-item="asm"]');
  await topic.getByLabel('ASM x86/x64', {exact: true}).click();
  await expect(topic.locator('[data-asm-group] > details > summary')).toHaveText([
    /Fundamentos/, /Herramientas/, /Sintaxis/, /Transferencia y direccionamiento/,
  ]);
  await expect(topic.locator('[data-asm-group] > details[open]')).toHaveCount(0);
  const tools = topic.locator('[data-asm-group="herramientas"]');
  await tools.getByLabel('Herramientas', {exact: true}).press('Enter');
  await expect(tools.getByRole('link').first()).toHaveAccessibleName('Definición');
  await tools.getByRole('link', {name: 'Primer programa', exact: true}).click();
  await expect(page).toHaveURL(helloPath);

  await page.goto(helloPath);
  await expectSelectedHeaderArea(page, 'Lenguajes');
  await expect(page.getByRole('heading', {name: 'Primer programa', exact: true})).toBeVisible();
  const article = page.locator('[data-asm-concept]');
  await expect(article.locator('.language-nasm pre')).toContainText("db 'Hola, ASM', 10");
  await article.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(article.getByText('NASM · GNU ld · Linux x86-64 (ELF64)', {exact: false})).toBeVisible();
  await expect(article.locator('pre').filter({hasText: 'nasm -f elf64'})).toContainText('ld -m elf_x86_64');
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('estado de salida 0');

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('hola mundo asm');
  await search.getByRole('link', {name: /Primer programa/}).click();
  await expect(page).toHaveURL(helloPath);
});
