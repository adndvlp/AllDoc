import {expect, test} from '@playwright/test';
import {expectSelectedHeaderArea} from './header-helpers';

const path = '/apuntes/lenguajes/asm-arm/aritmetica/add';
const literalPath = '/apuntes/lenguajes/asm-arm/direccionamiento/direcciones-literales';

test('asm arm: catálogo, receta A32 y búsqueda de la pseudoinstrucción ldr =', async ({page}) => {
  await page.goto('/apuntes/lenguajes');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const topic = page.locator('[data-catalog="lenguajes"] [data-catalog-item="asm-arm"]');
  await expect(topic.locator('details[open]')).toHaveCount(0);
  await topic.getByLabel('ASM ARM', {exact: true}).click();
  await expect(topic.locator('[data-asm-arm-group] > details > summary')).toHaveText([
    /Arquitectura ARM/, /Representación de datos/, /Sintaxis y estructura/, /Registros y estado/, /Aritmética entera/,
    /Lógica y bits/, /Memoria y direccionamiento/, /Datos y estructuras/, /Control de flujo/,
  ]);
  await topic.getByLabel('Aritmética entera', {exact: true}).click();
  await expect(topic.getByRole('link').first()).toHaveAccessibleName('Definición');
  await topic.getByRole('link', {name: 'ADD y ADDS', exact: true}).click();
  await expect(page).toHaveURL(path);
  await page.reload();
  await expectSelectedHeaderArea(page, 'Lenguajes');
  await expect(page.getByRole('heading', {name: 'ADD y ADDS', exact: true})).toBeVisible();

  const note = page.locator('[data-asm-arm-concept]');
  await expect(note.locator('pre').first()).toContainText('add r0, r0, #5');
  const a32 = note.locator('[data-asm-arm-example="Sumar dos enteros"]');
  await a32.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(a32.locator('pre').filter({hasText: 'qemu-arm -cpu arm1176'})).toBeVisible();
  await a32.getByText('Ver estado esperado', {exact: true}).click();
  await expect(a32.getByRole('region')).toContainText('estado 12');
  await expect(a32.getByRole('region')).toContainText('estado 16');
  const thumb = note.locator('[data-asm-arm-example="Sumar dos enteros en Cortex-M0"]');
  await thumb.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(thumb.locator('pre').filter({hasText: 'arm-none-eabi-as -mcpu=cortex-m0'})).toBeVisible();
  await expect(note.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('ldr =');
  await search.locator(`a[href="${literalPath}"]`).click();
  await expect(page).toHaveURL(literalPath);
  await expect(page.getByRole('heading', {name: 'ADR y LDR =expresión', exact: true})).toBeVisible();
});
