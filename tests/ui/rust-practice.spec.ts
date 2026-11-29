import {expect, test, type Page} from '@playwright/test';
import {practiceResults} from './practice-helpers';

const base = '/apuntes/lenguajes/rust';
const home = base + '/hola-mundo/definicion';
const panel = (page: Page) => page.getByRole('dialog', {name: 'Práctica Rust', exact: true});
const editor = (page: Page) => panel(page).getByRole('textbox', {name: 'Código Rust', exact: true});
const run = (page: Page) => panel(page).getByRole('button', {name: 'Ejecutar', exact: true});
const ready = (page: Page) => expect(run(page)).toBeEnabled({timeout: 65_000});
const example = (page: Page) => page.getByRole('button', {name: 'Probar este ejemplo: Mostrar el estado de un programa', exact: true});

test('rust práctica: abre bajo demanda, enfoca main.rs y ejecuta el archivo completo sin red', async ({page, context}) => {
  test.setTimeout(100_000);
  const rustRequests: string[] = [];
  context.on('request', request => {if (new URL(request.url()).pathname.startsWith('/rust/artifacts-test-7/')) rustRequests.push(request.url());});
  await page.goto(home);
  await expect(example(page)).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  expect(rustRequests).toHaveLength(0);
  await example(page).click();
  await ready(page);
  await expect(editor(page)).toBeFocused();
  await expect(panel(page).getByText('main.rs', {exact: true})).toBeVisible();
  await expect(panel(page).getByRole('button', {name: 'Datos', exact: true})).toHaveCount(0);
  await expect(practiceResults(page)).toHaveCount(0);
  await editor(page).fill('pri');
  await editor(page).press('Control+Space');
  await expect(panel(page).getByRole('option', {name: /^println!/})).toBeVisible();
  await editor(page).press('Escape');
  const loaded = rustRequests.length;
  await context.setOffline(true);
  try {
    await editor(page).fill('fn main() { println!("modificado"); eprintln!("aviso"); }');
    await editor(page).press('ControlOrMeta+a');
    await editor(page).press('ArrowLeft');
    await editor(page).press('Shift+ArrowRight');
    await editor(page).press('ControlOrMeta+Enter');
    await expect(practiceResults(page).getByRole('group', {name: 'stdout'})).toContainText('modificado');
    await expect(practiceResults(page).getByRole('group', {name: 'stderr'})).toContainText('aviso');
    expect(rustRequests).toHaveLength(loaded);
  } finally {
    await context.setOffline(false);
  }

  await editor(page).fill('fn main() { println!("otra revisión"); }');
  await expect(practiceResults(page).getByRole('status').filter({hasText: 'versión anterior'})).toBeVisible();
  await run(page).click();
  await expect(practiceResults(page).getByRole('group', {name: 'stdout'})).toContainText('otra revisión');
});

test('rust práctica: cancelación, recuperación de la ejecución y borrador compartido al recargar', async ({page}) => {
  test.setTimeout(150_000);
  const draft = 'fn main() { println!("borrador persistente"); }';
  await page.goto(home);
  await example(page).click();
  await ready(page);
  await editor(page).fill('fn main() { loop { std::hint::spin_loop(); } }');
  await run(page).click();
  await panel(page).getByRole('button', {name: 'Detener', exact: true}).click();
  await expect(practiceResults(page)).toContainText('Ejecución detenida');
  await expect(editor(page)).toContainText('spin_loop');
  await editor(page).fill(draft);
  await expect(panel(page).getByText('Guardado local', {exact: true})).toBeVisible();
  await run(page).click();
  await expect(practiceResults(page).getByRole('group', {name: 'stdout'})).toContainText('borrador persistente', {timeout: 65_000});
  await page.goto(base + '/variables/ambito-de-bloque');
  await page.getByRole('button', {name: 'Practicar Rust', exact: true}).click();
  await expect(editor(page)).toContainText('borrador persistente');
  await expect(practiceResults(page)).toHaveCount(0);
});

test('rust práctica: una ficha ofrece práctica y entorno propio por variante; sin WebAssembly ofrece los comandos', async ({page}) => {
  const mixed = base + '/tipos/limites-de-enteros';
  await page.goto(mixed);
  const local = page.locator('[data-rust-example="Elegir el comportamiento al superar un límite"]');
  const external = page.locator('[data-rust-example="Observar la resta con comprobación activa"]');
  await expect(local.getByRole('button', {name: /^Probar este ejemplo:/})).toBeVisible();
  await expect(external.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
  await external.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(external.locator('pre').filter({hasText: 'overflow-checks'})).toBeVisible();

  await page.addInitScript(() => {Object.defineProperty(globalThis, 'WebAssembly', {value: undefined});});
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await expect(page.getByRole('button', {name: 'Practicar Rust', exact: true})).toHaveCount(0);
  await expect(local.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
  await local.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(local.locator('pre').filter({hasText: 'rustc --edition=2024'})).toBeVisible();
});
