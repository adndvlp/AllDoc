import {expect, test, type Page} from '@playwright/test';
import {openPracticeRegion, practiceResults} from './practice-helpers';

const root = '/apuntes/lenguajes/cpp';
const refs = root + '/funciones/referencias';
const cin = root + '/entrada-salida/cin';
const argumentsRoute = root + '/introduccion/argumentos-main';
const panel = (page: Page) => page.getByRole('dialog', {name: 'Práctica C++', exact: true});
const run = (page: Page) => panel(page).getByRole('button', {name: 'Ejecutar', exact: true});
const result = (page: Page, channel: 'stdout' | 'stderr') => practiceResults(page).getByRole('group', {name: channel});

test.skip(process.env.PRACTICE_CPP_PREVIEW !== '1', 'Vista previa del editor C++');

async function open(page: Page) {
  await page.getByRole('button', {name: /^Probar este ejemplo:/}).click();
  await expect(run(page)).toBeEnabled({timeout: 65_000});
  return (await openPracticeRegion(page, 'editor')).getByRole('textbox', {name: 'Código C++', exact: true});
}
async function openInput(page: Page) {
  const toggle = panel(page).getByRole('button', {name: 'Entrada del programa', exact: true});
  if (await toggle.getAttribute('aria-expanded') === 'false') await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
}

test('C++ práctica: carga bajo demanda, ejecuta la edición completa offline y enlaza el diagnóstico', async ({page, context}) => {
  test.setTimeout(100_000);
  const downloads: string[] = [];
  context.on('request', request => {if (new URL(request.url()).pathname.startsWith('/cpp/')) downloads.push(request.url());});
  await page.goto(refs);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  expect(downloads).toHaveLength(0);
  const editor = await open(page);
  await expect(editor).toBeFocused();
  await expect(panel(page).getByText('main.cpp', {exact: true})).toBeVisible();
  await expect(panel(page).getByRole('button', {name: 'Datos', exact: true})).toHaveCount(0);
  await expect(practiceResults(page)).toHaveCount(0);
  await expect(editor).toContainText('cantidad{4}');
  const draft = await editor.locator('.cm-line').allTextContents();
  const edited = draft.join('\n').replace('cantidad{4}', 'cantidad{9}');
  await editor.fill('#include <iost');
  await editor.press('Control+Space');
  await expect(panel(page).getByRole('option', {name: /iostream/})).toHaveAttribute('aria-selected', 'true');
  // CodeMirror espera 75 ms tras abrir las sugerencias antes de aceptar Enter.
  await page.waitForTimeout(100);
  await editor.press('Enter');
  await expect(editor).toHaveText('#include <iostream>');
  const before = downloads.length;
  await context.setOffline(true);
  try {
    await editor.fill(edited);
    await editor.press('ControlOrMeta+a');
    await editor.press('ArrowLeft');
    await editor.press('Shift+ArrowRight');
    await editor.press('ControlOrMeta+Enter');
    await expect(result(page, 'stdout').locator('pre')).toHaveText('10');
    await editor.fill('int main() { /*🧪*/ return no_declarada; }');
    await expect(practiceResults(page)).toContainText('versión anterior');
    await run(page).click();
    await expect(practiceResults(page).getByRole('alert')).toContainText('no_declarada');
    await expect(result(page, 'stdout')).toHaveCount(0);
    const diagnostic = practiceResults(page).getByRole('button', {name: 'Ir a main.cpp, línea 1'});
    await expect(diagnostic).toBeVisible();
    await diagnostic.click();
    await expect(editor).toBeFocused();
    expect(await editor.evaluate(element => {
      const selection = window.getSelection();
      if (!selection?.anchorNode || !element.contains(selection.anchorNode)) return null;
      const prefix = document.createRange();
      prefix.selectNodeContents(element);
      prefix.setEnd(selection.anchorNode, selection.anchorOffset);
      return prefix.toString();
    })).toBe('int main() { /*🧪*/ return ');
    expect(downloads).toHaveLength(before);
  } finally {await context.setOffline(false);}
});

test('C++ práctica: stdin y argumentos separados, cancelación y borrador por ficha', async ({page}) => {
  test.setTimeout(150_000);
  await page.goto(cin);
  const editor = await open(page);
  await openInput(page);
  await panel(page).getByRole('textbox', {name: 'Entrada estándar'}).fill('24\n');
  await editor.fill('#include <iostream>\nint main() { int n{}; if (std::cin >> n) std::cout << n << "\\n"; }');
  await run(page).click();
  await expect(result(page, 'stdout').locator('pre')).toHaveText('24');
  await expect(panel(page).getByText('Guardado local', {exact: true})).toBeVisible();
  await page.goto(argumentsRoute);
  const argsEditor = await open(page);
  await openInput(page);
  await expect(argsEditor).toContainText('argv');
  await expect(panel(page).getByRole('textbox', {name: 'Entrada estándar'})).toHaveValue('');
  await panel(page).getByRole('textbox', {name: 'Argumento 1'}).fill('equipo azul');
  await argsEditor.fill('#include <iostream>\nint main(int argc, char** argv) { if (argc > 1) std::cerr << argv[1]; return 7; }');
  await run(page).click();
  await expect(result(page, 'stderr').locator('pre')).toHaveText('equipo azul');
  await expect(practiceResults(page)).toContainText('código 7');

  const loop = 'int main() { volatile int n = 0; for (;;) { n = 1; (void)n; } }';
  await argsEditor.fill(loop);
  await run(page).click();
  await panel(page).getByRole('button', {name: 'Detener', exact: true}).click();
  await expect(practiceResults(page)).toContainText('Ejecución detenida');
  await expect(argsEditor).toContainText('for (;;)');

  await page.goto(cin);
  const restored = await open(page);
  await openInput(page);
  await expect(restored).toContainText('std::cin >> n');
  await expect(panel(page).getByRole('textbox', {name: 'Entrada estándar'})).toHaveValue('24\n');
  await expect(practiceResults(page)).toHaveCount(0);
});

test('C++ práctica: artefacto inválido se detecta, reintenta y ejecuta sin preparar el código dos veces', async ({page}) => {
  test.setTimeout(120_000);
  let corrupted = false;
  let release!: () => void;
  const holdSysroot = new Promise<void>(resolve => {release = resolve;});
  await page.route('**/cpp/**/sysroot-*.gz.part-0', async route => {
    if (corrupted) await route.continue();
    else {
      corrupted = true;
      await holdSysroot;
      await route.fulfill({status: 200, body: 'contenido inválido'});
    }
  });
  await page.goto(refs);
  try {
    await page.getByRole('button', {name: /^Probar este ejemplo:/}).click();
    await expect(panel(page).getByRole('status').filter({hasText: 'MiB verificados'})).toBeVisible({timeout: 50_000});
  } finally {release();}
  const error = panel(page).getByRole('alert');
  await expect(error).toContainText('Integridad incorrecta', {timeout: 65_000});
  await error.getByRole('button', {name: 'Reintentar', exact: true}).click();
  await expect(run(page)).toBeEnabled({timeout: 65_000});
  await expect(practiceResults(page)).toHaveCount(0);
  await run(page).click();
  await expect(result(page, 'stdout').locator('pre')).toHaveText('5');
});

test('C++ práctica: la ficha local y el navegador incompatible conservan las instrucciones', async ({page}) => {
  for (const [path, flags] of [
    [root + '/excepciones/throw', '-std=c++20'],
    [root + '/archivos/fstream', '-std=c++20'],
    [root + '/colecciones-basicas/definicion', '-std=c++20'],
    [root + '/concurrencia/jthread', '-pthread'],
    [root + '/cpp-moderno/expected', '-std=c++23'],
    [refs, '-std=c++20'],
  ]) {
    if (path === refs) await page.addInitScript(() => {Object.defineProperty(globalThis, 'DecompressionStream', {value: undefined});});
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
    await expect(page.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(0);
    const note = page.locator('[data-cpp-concept]');
    const instructions = note.getByText('Ejecutar en tu entorno', {exact: true}).first();
    await instructions.click();
    await expect(instructions.locator('..').locator('pre').filter({hasText: flags})).toBeVisible();
  }
});

test('C++ práctica: B2 ejecuta el movimiento de unique_ptr y el usuario puede cambiar el valor', async ({page}) => {
  test.setTimeout(100_000);
  await page.goto(root + '/copia-movimiento/unique-ptr');
  const editor = await open(page);
  await expect(editor).toContainText('std::make_unique');
  await run(page).click();
  await expect(result(page, 'stdout').locator('pre')).toHaveText('true 18', {timeout: 20_000});
  const source = (await editor.locator('.cm-line').allTextContents()).join('\n');
  await editor.fill(source.replace('(18)', '(25)'));
  await run(page).click();
  await expect(result(page, 'stdout').locator('pre')).toHaveText('true 25', {timeout: 20_000});
});

test('C++ práctica: B3 abre solo el reto acreditado y ejecuta el inventario con stdin editable', async ({page}) => {
  test.setTimeout(100_000);
  await page.goto(root + '/algoritmos-stl/sort');
  await expect(page.getByRole('button', {name: /^Probar este ejemplo:/})).toHaveCount(1);
  const editor = await open(page);
  await expect(editor).toContainText('struct Producto');
  await openInput(page);
  const stdin = panel(page).getByRole('textbox', {name: 'Entrada estándar'});
  await expect(stdin).toHaveValue('1 "Sensor" 12500 2\n2 "Cable USB" 3500 3\n3 "Adaptador" 12500 0\n');
  await run(page).click();
  await expect(result(page, 'stdout').locator('pre')).toHaveText('2 Cable USB 3500\n1 Sensor 12500\n99: ausente', {timeout: 20_000});
  await stdin.fill('99 "Termómetro" 1100 1\n');
  await run(page).click();
  await expect(result(page, 'stdout').locator('pre')).toHaveText('99 Termómetro 1100\n99: Termómetro', {timeout: 20_000});
});
