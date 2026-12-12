import {expect, test} from '@playwright/test';
import {expectSelectedHeaderArea} from './header-helpers';

const root = '/apuntes/lenguajes/go';
const append = root + '/slices/append';

test('Go: las entradas cortas y el catálogo llevan a la ficha de append', async ({page}) => {
  for (const [entry, destination] of [[root, root + '/fundamentos/definicion'], [root + '/slices', root + '/slices/definicion']]) {
    await page.goto(entry, {waitUntil: 'commit'});
    await expect(page).toHaveURL(destination);
  }
  await page.goto('/apuntes/lenguajes');
  const topic = page.locator('[data-catalog-item="go"]');
  await expect(topic.locator('details[open]')).toHaveCount(0);
  await topic.getByLabel('Go', {exact: true}).press('Enter');
  await topic.getByLabel('Slices', {exact: true}).press('Space');
  await topic.getByRole('link', {name: 'append', exact: true}).click();
  await expect(page).toHaveURL(append);
  await expectSelectedHeaderArea(page, 'Lenguajes');

  const compact = page.viewportSize()!.width <= 996;
  if (compact) await page.locator('.navbar__toggle').click();
  const menu = page.locator(compact ? '.navbar-sidebar .theme-doc-sidebar-menu' : '.theme-doc-sidebar-container .theme-doc-sidebar-menu');
  await expect(menu.getByRole('button', {name: 'Go', exact: true})).toHaveAttribute('aria-expanded', 'true');
  await expect(menu.getByRole('button', {name: 'Slices', exact: true})).toHaveAttribute('aria-expanded', 'true');
  await expect(menu.getByRole('button', {name: 'Fundamentos', exact: true})).toHaveAttribute('aria-expanded', 'false');
  await expect(menu.getByRole('link', {name: 'append', exact: true})).toHaveAttribute('aria-current', 'page');
});

test('Go: búsqueda de append, receta local y favorito con la misma identidad', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('append go');
  await search.getByRole('link', {name: /append/}).and(search.locator(`[href="${append}"]`)).click();
  await expect(page.getByRole('heading', {level: 1, name: 'append', exact: true})).toBeVisible();
  const recipe = page.locator('[data-go-example="Añadir dos cantidades a un slice vacío"]');
  await expect(recipe.locator('pre').first()).toContainText('append(existencias, 4, 7)');
  await recipe.getByText('Ver salida esperada', {exact: true}).click();
  await expect(recipe.getByRole('region', {name: /^Resultado de/})).toContainText('[4 7] 2 3');
  await recipe.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(recipe).toContainText('go run main.go');
  await expect(page.getByRole('button', {name: /^Probar este ejemplo:|^Practicar Go$/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  await page.getByRole('button', {name: 'Guardar en favoritos', exact: true}).click();
  await page.reload();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos', exact: true})).toHaveAttribute('aria-pressed', 'true');
});

test('Go: := muestra el diagnóstico local y el programa corregido', async ({page}) => {
  const short = root + '/variables-constantes/declaracion-corta';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill(':=');
  await search.locator(`a[href="${short}"]`).click();
  await expect(page).toHaveURL(short);

  const rejected = page.locator('[data-go-example="Provocar una declaración sin nombres nuevos"]');
  await rejected.getByText('Ver diagnóstico esperado', {exact: true}).click();
  const diagnostic = rejected.getByRole('region', {name: /^Resultado de/});
  await expect(diagnostic).toContainText('main.go, línea 7');
  await expect(diagnostic).toContainText('no new variables on left side of :=');

  const corrected = page.locator('[data-go-example="Actualizar una variable existente con igual"]');
  await expect(corrected.locator('pre').first()).toContainText('existencias = 7');
  await corrected.getByText('Ver salida esperada', {exact: true}).click();
  await expect(corrected.getByRole('region', {name: /^Resultado de/})).toContainText('stdout "7\\n"');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});
