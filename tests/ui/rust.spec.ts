import {expect, test, type Page} from '@playwright/test';
import {expectSelectedHeaderArea} from './header-helpers';

const base = '/apuntes/lenguajes/rust';
const scope = `${base}/variables/ambito-de-bloque`;

async function go(page: Page, pathname: string) {
  await page.goto(pathname);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
}

test('rust: catálogo de Lenguajes, búsqueda del diagnóstico y corrección reproducible', async ({page}) => {
  await go(page, '/apuntes/lenguajes');
  await expectSelectedHeaderArea(page, 'Lenguajes');
  const catalog = page.locator('[data-catalog="lenguajes"]');
  const rust = catalog.locator('[data-catalog-item="rust"]');
  await expect(rust.locator('details[open]')).toHaveCount(0);
  const topic = rust.getByLabel('Rust', {exact: true});
  await expect(topic).toContainText('135 conceptos');
  await topic.press('Enter');
  await expect(rust.locator(':scope > details')).toHaveAttribute('open', '');
  await expect(rust.locator('[data-rust-group]')).toHaveCount(27);
  await rust.getByLabel('Variables', {exact: true}).click();
  await rust.getByRole('link', {name: 'Ámbito de bloque', exact: true}).click();
  await expect(page).toHaveURL(scope);
  await expect(page.getByRole('heading', {name: 'Ámbito de bloque', exact: true})).toBeVisible();
  const diagnostic = page.locator('[data-rust-example="Referir un nombre después de que terminó su ámbito"]');
  await diagnostic.getByText('Ver diagnóstico de compilación esperado', {exact: true}).click();
  await expect(diagnostic.getByRole('region')).toContainText('E0425');
  const correction = page.locator('[data-rust-example="Devolver el valor del bloque"]');
  await correction.getByText('Ver salida esperada (stdout)', {exact: true}).click();
  await expect(correction.getByRole('region')).toContainText('38');
  await expect(page.getByRole('button', {name: 'Practicar Rust', exact: true})).toBeVisible();
  await expect(diagnostic.getByRole('button', {name: /^Probar este ejemplo:/})).toBeVisible();

  await go(page, '/');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('Rust E0425');
  const found = search.locator(`a[href="${scope}"]`);
  await expect(found).toContainText('Ámbito de bloque');
  await found.click();
  await expect(page).toHaveURL(scope);
});

test('rust: encuentra el inventario y muestra sus archivos, comandos y salida en el lector', async ({page}) => {
  const path = `${base}/ejemplo-integrador/inventario`;
  await go(page, '/');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('Rust utilidad de inventario');
  const found = search.locator(`a[href="${path}"]`);
  await expect(found).toContainText('Utilidad de inventario');
  await found.click();
  await expect(page).toHaveURL(path);
  await expectSelectedHeaderArea(page, 'Lenguajes');

  const article = page.locator('[data-rust-concept]');
  await expect(article.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
  const blocks = article.locator('.theme-code-block');
  for (const file of ['Cargo.toml', 'src/lib.rs', 'src/main.rs', 'tests/inventario.rs']) {
    await expect(blocks.getByText(file, {exact: true})).toBeVisible();
  }
  await article.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(article.locator('pre').filter({hasText: 'cargo test --quiet --offline'})).toContainText('cargo run --quiet --offline');
  await article.getByText('Ver salida esperada (stdout)', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('Reposición: L-12, M-4');
  expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)))
    .toBeLessThanOrEqual(page.viewportSize()!.width + 1);

  await go(page, `${base}/pruebas/unitarias`);
  await article.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(article.locator('pre').filter({hasText: 'rustc --test --edition=2024'})).toBeVisible();
  await article.getByText('Ver pruebas esperadas', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('2 pruebas');
});

test('rust: encuentra un préstamo en conflicto y distingue diagnóstico, corrección y resultados de tipos', async ({page}) => {
  const path = `${base}/referencias-y-prestamos/conflictos`;
  await go(page, '/');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('Rust E0499');
  const found = search.locator(`a[href="${path}"]`);
  await expect(found).toContainText('Conflictos de préstamos');
  await found.click();
  await expect(page).toHaveURL(path);

  const article = page.locator('[data-rust-concept]');
  const conflict = article.locator('[data-rust-example="Pedir dos préstamos mutables a la vez"]');
  await conflict.getByText('Ver diagnóstico de compilación esperado', {exact: true}).click();
  await expect(conflict.getByRole('region')).toContainText('E0499');
  const correction = article.locator('[data-rust-example="Terminar cada préstamo antes del siguiente"]');
  await correction.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(correction.locator('pre').filter({hasText: 'rustc --edition=2024'})).toBeVisible();
  await correction.getByText('Ver salida esperada (stdout)', {exact: true}).click();
  await expect(correction.getByRole('region').locator('pre')).toHaveText('9\n');

  for (const [route, heading, output] of [
    ['enums-y-patrones/option', 'Option', /Some\(3\)[\s\S]+None/],
    ['errores-y-conversiones/result', 'Result', /Ok\(2\)[\s\S]+Err/],
  ] as const) {
    await go(page, `${base}/${route}`);
    await expect(page.getByRole('heading', {name: heading, exact: true})).toBeVisible();
    await article.getByText('Ver salida esperada (stdout)', {exact: true}).click();
    await expect(article.getByRole('region').locator('pre')).toHaveText(output);
    expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)))
      .toBeLessThanOrEqual(page.viewportSize()!.width + 1);
  }
});

test('rust: enlace directo a Cargo conserva los archivos y comandos sin desbordar el lector', async ({page}) => {
  await go(page, `${base}/hola-mundo/proyecto-cargo`);
  await expectSelectedHeaderArea(page, 'Lenguajes');
  await expect(page.getByRole('heading', {name: 'Crear un proyecto con Cargo', exact: true})).toBeVisible();
  const article = page.locator('[data-rust-concept]');
  await expect(article.locator('pre').filter({hasText: 'edition = "2024"'})).toBeVisible();
  await expect(article.locator('pre').filter({hasText: 'fn main()'})).toBeVisible();
  await article.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(article.locator('pre').filter({hasText: 'cargo run --quiet --offline'})).toBeVisible();
  await article.getByText('Ver salida esperada (stdout)', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('Proyecto de inventario');
  expect(await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth))).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
});

test('rust: concurrencia distingue un canal ejecutable de un productor que requiere un hilo nativo', async ({page}) => {
  await go(page, '/apuntes/lenguajes');
  const rust = page.locator('[data-catalog="lenguajes"] [data-catalog-item="rust"]');
  await rust.getByLabel('Rust', {exact: true}).click();
  await rust.getByLabel('Concurrencia', {exact: true}).click();
  await rust.getByRole('link', {name: 'Canales mpsc', exact: true}).click();
  await expect(page).toHaveURL(base + '/concurrencia/canales');
  const local = page.locator('[data-rust-example="Entregar un código por el canal"]');
  await expect(local.getByRole('button', {name: /^Probar este ejemplo:/})).toBeVisible();
  const native = page.locator('[data-rust-example="Recibir las cajas de un productor"]');
  await expect(native.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
  await native.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(native.locator('pre').filter({hasText: 'rustc --edition=2024'})).toBeVisible();
  await native.getByText('Ver salida esperada (stdout)', {exact: true}).click();
  await expect(native.getByRole('region')).toContainText('Cajas recibidas: 12');
});

test('rust: async se encuentra por su diagnóstico y distingue el futuro WASI del ejecutor nativo', async ({page}) => {
  await go(page, '/');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('Rust E0728 await');
  await search.locator(`a[href="${base}/async/async-y-await"]`).click();
  await expect(page).toHaveURL(base + '/async/async-y-await');
  const diagnostic = page.locator('[data-rust-example="Usar await fuera de un bloque async"]');
  await expect(diagnostic.getByRole('button', {name: /^Probar este ejemplo:/})).toBeVisible();
  await diagnostic.getByText('Ver diagnóstico de compilación esperado', {exact: true}).click();
  await expect(diagnostic.getByRole('region')).toContainText('E0728');

  await go(page, base + '/async/ejecutores');
  const executor = page.locator('[data-rust-example="Despertar el ejecutor cuando otro hilo entrega el total"]');
  await expect(executor.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
  await executor.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(executor.locator('pre').filter({hasText: 'rustc --edition=2024'})).toBeVisible();
  await executor.getByText('Ver salida esperada (stdout)', {exact: true}).click();
  await expect(executor.getByRole('region')).toContainText('Total recibido: 19');
});

test('rust: macros ofrece diagnóstico en WASI y el proyecto procedural para Cargo', async ({page}) => {
  await go(page, '/');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('Rust E0308 expansión macro');
  await search.locator(`a[href="${base}/macros/expansion-y-diagnosticos"]`).click();
  await expect(page).toHaveURL(base + '/macros/expansion-y-diagnosticos');
  const diagnostic = page.locator('[data-rust-example="Detectar el tipo que deja la expansión"]');
  await expect(diagnostic.getByRole('button', {name: /^Probar este ejemplo:/})).toBeVisible();
  await diagnostic.getByText('Ver diagnóstico de compilación esperado', {exact: true}).click();
  await expect(diagnostic.getByRole('region')).toContainText('E0308');

  await go(page, base + '/macros/procedimentales');
  const cargo = page.locator('[data-rust-example="Generar un código, un método y una constante"]');
  await expect(cargo.getByText('etiquetas/src/lib.rs', {exact: true})).toBeVisible();
  await expect(cargo.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
  await cargo.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(cargo.locator('pre').filter({hasText: 'cargo run --quiet --offline'})).toBeVisible();
  await cargo.getByText('Ver salida esperada (stdout)', {exact: true}).click();
  await expect(cargo.getByRole('region')).toContainText('Lote | Código: 23 | Etiquetado: true');
});

test('rust: unsafe ofrece un diagnóstico en WASI y conserva el proyecto FFI con C', async ({page}) => {
  await go(page, '/');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('Rust E0133 unsafe');
  await search.locator(`a[href="${base}/unsafe-y-ffi/funciones-unsafe"]`).click();
  await expect(page).toHaveURL(base + '/unsafe-y-ffi/funciones-unsafe');
  const diagnostic = page.locator('[data-rust-example="Llamar a una función unsafe desde código seguro"]');
  await expect(diagnostic.getByRole('button', {name: /^Probar este ejemplo:/})).toBeVisible();
  await diagnostic.getByText('Ver diagnóstico de compilación esperado', {exact: true}).click();
  await expect(diagnostic.getByRole('region')).toContainText('E0133');

  await go(page, base + '/unsafe-y-ffi/proyecto-con-c');
  const project = page.locator('[data-rust-example="Contar las unidades de un lote desde C"]');
  for (const file of ['Cargo.toml', 'build.rs', 'c/inventario.c', 'src/main.rs']) {
    await expect(project.locator('.theme-code-block').getByText(file, {exact: true})).toBeVisible();
  }
  await expect(project.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
  await project.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(project.locator('pre').filter({hasText: 'cargo run --quiet --offline'})).toBeVisible();
  await project.getByText('Ver salida esperada (stdout)', {exact: true}).click();
  await expect(project.getByRole('region')).toContainText('Unidades de CAJA-04: 24');
});
