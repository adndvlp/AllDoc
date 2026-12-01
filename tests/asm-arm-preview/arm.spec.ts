import {expect, test, type Page} from '@playwright/test';
import {practiceResults} from '../ui/practice-helpers';

const add = '/apuntes/lenguajes/asm-arm/aritmetica/add';
const local = '/apuntes/lenguajes/asm-arm/linux-arm/read';
const panel = (page: Page) => page.getByRole('dialog', {name: 'Práctica ASM ARM', exact: true});
const editor = (page: Page) => panel(page).getByRole('textbox', {name: 'Código ASM ARM', exact: true});
const run = (page: Page) => panel(page).getByRole('button', {name: 'Ejecutar', exact: true});
const example = (page: Page) => page.getByRole('button', {name: 'Probar este ejemplo: Sumar en ARM1176', exact: true});
const result = (page: Page, number: number) =>
  expect(practiceResults(page).getByRole('row', {name: new RegExp('^r0 ' + number + ' ')})).toBeVisible();
const program = (body: string) => '.syntax unified\n.arm\n.text\n' + body + '\n';

test('ADD prepara sin ejecutar, usa el archivo completo y recompila la edición sin red', async ({page, context}) => {
  const requests: string[] = [];
  context.on('request', request => {if (new URL(request.url()).pathname.startsWith('/asm-arm/')) requests.push(request.url());});
  await page.goto(add);
  await expect(example(page)).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  expect(requests).toHaveLength(0);
  const frameResponse = page.waitForResponse(response => new URL(response.url()).pathname === '/asm-arm/frame.html');
  const manifestResponse = page.waitForResponse(response => new URL(response.url()).pathname === '/asm-arm/manifest.json');
  const wasmResponse = page.waitForResponse(response => /\/asm-arm\/[^/]+\/unicorn\.wasm$/.test(response.url()));
  await example(page).click();
  await expect(run(page)).toBeEnabled({timeout: 15_000});
  const [frame, manifest, wasm] = await Promise.all([frameResponse, manifestResponse, wasmResponse]);
  expect(new URL(frame.url()).origin).not.toBe(new URL(page.url()).origin);
  expect(frame.headers()['content-security-policy']).toContain("worker-src blob:");
  expect(frame.headers()['content-security-policy']).not.toContain("'unsafe-eval'");
  expect(manifest.headers()['cache-control']).toBe('no-store');
  expect(manifest.headers()['access-control-allow-origin']).toBeUndefined();
  expect(wasm.headers()['content-type']).toBe('application/wasm');
  expect(wasm.headers()['cache-control']).toContain('immutable');
  await expect(editor(page)).toBeFocused();
  await expect(practiceResults(page)).toHaveCount(0);
  await run(page).click();
  await result(page, 12);
  const loaded = requests.length;
  expect(loaded).toBeGreaterThan(0);

  await context.setOffline(true);
  try {
    await editor(page).fill(program('mov r0, #7\nadd r0, r0, #9\nbx lr'));
    await expect(practiceResults(page).getByText(/versión anterior/)).toBeVisible();
    await editor(page).press('ControlOrMeta+a');
    await editor(page).press('ArrowLeft');
    await editor(page).press('Shift+ArrowRight');
    await editor(page).press('ControlOrMeta+Enter');
    await result(page, 16);
    await editor(page).fill(program('add r0, r16, #5'));
    await run(page).click();
    const diagnostic = practiceResults(page).getByRole('alert');
    await expect(diagnostic).toContainText('main.s:4');
    await expect(diagnostic).toContainText('Ensamblado');
    await expect(diagnostic).toContainText('r16');
    await expect(practiceResults(page).getByRole('table')).toHaveCount(0);
    expect(requests).toHaveLength(loaded);
  } finally {
    await context.setOffline(false);
  }
});

test('conserva el borrador al detener, reiniciar y volver desde una ficha local', async ({page}) => {
  await page.goto(add);
  await example(page).click();
  await expect(run(page)).toBeEnabled({timeout: 15_000});
  await editor(page).fill(program('b .'));
  await run(page).click();
  const stop = panel(page).getByRole('button', {name: 'Detener', exact: true});
  await stop.click();
  await expect(practiceResults(page)).toContainText('Ejecución detenida');
  const draft = program('mov r0, #18\nbx lr');
  await editor(page).fill(draft);
  await expect(panel(page).getByText('Guardado local', {exact: true})).toBeVisible();
  await panel(page).getByRole('button', {name: 'Reiniciar entorno', exact: true}).click();
  await expect(run(page)).toBeEnabled();
  await expect(editor(page)).toContainText('mov r0, #18');
  await run(page).click();
  await result(page, 18);
  await page.goto(local);
  await expect(page.getByRole('button', {name: /Practicar ASM ARM|Probar este ejemplo/})).toHaveCount(0);
  await page.goto(add);
  await example(page).click();
  await expect(editor(page)).toContainText('mov r0, #18');
  await expect(practiceResults(page)).toHaveCount(0);
});
