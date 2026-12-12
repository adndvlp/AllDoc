import {expect, test} from '@playwright/test';

const java = '/apuntes/lenguajes/java';

test('Java: rutas directas, menú, búsqueda por alias, favoritos y recientes', async ({page}) => {
  await page.goto(java);
  await expect(page).toHaveURL(java + '/introduccion/definicion');
  await expect(page.locator('[data-java-concept]')).toHaveAttribute('data-java-concept',
    'lenguajes/java/introduccion/definicion');

  await page.goto('/apuntes/lenguajes');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const topic = page.locator('[data-catalog-item="java"]');
  await topic.getByLabel('Java', {exact: true}).press('Enter');
  await topic.getByLabel('Arrays', {exact: true}).press('Space');
  const loop = java + '/arrays/for-each';
  await topic.getByRole('link', {name: 'Enhanced for', exact: true}).click();
  await expect(page).toHaveURL(loop);
  await expect(page.locator('[data-java-concept]')).toBeVisible();
  await page.getByRole('button', {name: 'Guardar en favoritos', exact: true}).press('Enter');
  await expect(page.getByRole('button', {name: 'Quitar de favoritos', exact: true})).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos', exact: true})).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', {name: /^Practicar Java$|^Probar este ejemplo:/})).toHaveCount(0);

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  for (const name of ['Recientes', 'Favoritos']) {
    await expect(page.getByRole('region', {name, exact: true}).locator(`a[href="${loop}"]`)).toBeVisible();
  }
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('foreach');
  await search.locator(`a[href="${loop}"]`).click();
  await expect(page).toHaveURL(loop);

  await page.goto(java + '/tipos-variables/inicializacion');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const diagnostic = page.locator('[data-java-example]').filter({hasText: 'ErrorLocal.java'});
  await diagnostic.getByText('Ver diagnóstico esperado', {exact: true}).press('Enter');
  await expect(diagnostic.getByRole('region', {name: /^Resultado de/}))
    .toContainText('compiler.err.var.might.not.have.been.initialized: total');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('Java: el bloque de POO navega a recursos y distingue un diagnóstico de tipos', async ({page}) => {
  await page.goto(java + '/clases-objetos');
  await expect(page).toHaveURL(java + '/clases-objetos/definicion');
  await expect(page.locator('.pagination-nav__link--prev')).toHaveAttribute('href', java + '/cadenas/regex');

  await page.goto('/apuntes/lenguajes');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const topic = page.locator('[data-catalog-item="java"]');
  await topic.getByLabel('Java', {exact: true}).press('Enter');
  await expect(topic.locator('[data-java-group]')).toHaveCount(16);
  await topic.getByLabel('Excepciones y recursos', {exact: true}).press('Space');
  const resources = java + '/excepciones/try-with-resources';
  await topic.getByRole('link', {name: 'Try-with-resources y AutoCloseable', exact: true}).click();
  await expect(page).toHaveURL(resources);
  await page.getByText('Ver salida esperada', {exact: true}).press('Enter');
  const output = page.getByRole('region', {name: /^Resultado de/});
  await expect(output).toContainText('principal: lectura');
  await expect(output).toContainText('suprimida: cierre');

  await page.goto(java + '/genericos/invarianza-pecs');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await page.getByText('Ver diagnóstico esperado', {exact: true}).press('Enter');
  await expect(page.getByRole('region', {name: /^Resultado de/})).toContainText('compiler.err.prob.found.req');
  await expect(page.getByRole('button', {name: /^Practicar Java$|^Probar este ejemplo:/})).toHaveCount(0);
});
