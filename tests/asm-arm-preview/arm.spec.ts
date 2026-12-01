import {expect, test, type Page} from '@playwright/test';
import {practiceResults} from '../ui/practice-helpers';
import {a64Source, armPrograms, thumbSource} from '../../src/practice/adapters/asm-arm/programs';

const add = '/apuntes/lenguajes/asm-arm/aritmetica/add';
const thumb = '/apuntes/lenguajes/asm-arm/sintaxis/estado-directivas';
const local = '/apuntes/lenguajes/asm-arm/linux-arm/read';
const panel = (page: Page) => page.getByRole('dialog', {name: 'Práctica ASM ARM', exact: true});
const editor = (page: Page) => panel(page).getByRole('textbox', {name: 'Código ASM ARM', exact: true});
const run = (page: Page) => panel(page).getByRole('button', {name: 'Ejecutar', exact: true});
const example = (page: Page) => page.getByRole('button', {name: 'Probar este ejemplo: Sumar en ARM1176', exact: true});
const result = (page: Page, number: number) =>
  expect(practiceResults(page).getByRole('row', {name: new RegExp('^r0 ' + number + ' ')})).toBeVisible();
const program = (body: string) => '.syntax unified\n.arm\n.text\n' + body + '\n';

async function openExample(page: Page, path: string, title: string) {
  await page.goto(path);
  await page.getByRole('button', {name: 'Probar este ejemplo: ' + title, exact: true}).click();
  await expect(run(page)).toBeEnabled({timeout: 15_000});
}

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

test('Cortex-M0 recompila Thumb sin red, rechaza UDIV y conserva su propio borrador', async ({page, context}) => {
  const draft = thumbSource('movs r0, #7\nadds r0, #9\nbx lr');
  const thumbFrame = page.waitForResponse(response => new URL(response.url()).pathname === '/asm-arm/thumb-frame.html');
  await openExample(page, thumb, 'Sumar en Cortex-M0 con Thumb');
  expect((await thumbFrame).headers()['content-security-policy']).toContain('worker-src blob:');
  await expect(editor(page)).toContainText('.thumb');
  await expect(panel(page).getByText('Cortex-M0 · Thumb · CPU aislada', {exact: true})).toBeVisible();
  await expect(practiceResults(page)).toHaveCount(0);
  await run(page).click();
  await result(page, 12);

  await context.setOffline(true);
  try {
    await editor(page).fill(draft);
    await run(page).click();
    await result(page, 16);
    await editor(page).fill(thumbSource('udiv r0, r0, r1'));
    await run(page).click();
    await expect(practiceResults(page).getByRole('alert')).toContainText(/Ensamblado.*main\.s:4/s);
    await expect(practiceResults(page).getByRole('table')).toHaveCount(0);
    await editor(page).fill(draft);
    await expect(panel(page).getByText('Guardado local', {exact: true})).toBeVisible();
  } finally {
    await context.setOffline(false);
  }
  await openExample(page, add, 'Sumar en ARM1176');
  await expect(editor(page)).toContainText('add r0, r0, #5');
  await editor(page).fill(program('mov r0, #29\nbx lr'));
  await expect(panel(page).getByText('Guardado local', {exact: true})).toBeVisible();
  await openExample(page, thumb, 'Sumar en Cortex-M0 con Thumb');
  await expect(editor(page)).toContainText('adds r0, #9');
  await run(page).click();
  await result(page, 16);
});

test('A32 ejecuta los ejemplos acreditados de banderas, endian y recorrido con límites', async ({page}) => {
  test.setTimeout(75_000);
  const root = '/apuntes/lenguajes/asm-arm/';
  await openExample(page, root + 'registros/nzcv', 'Observar cero y acarreo en ARM1176');
  await run(page).click();
  await result(page, 0);
  await expect(practiceResults(page).getByRole('row', {name: /^NZCV 6 /})).toBeVisible();

  await openExample(page, root + 'representacion/endianness', 'Leer el primer byte en ARM1176');
  await run(page).click();
  await result(page, 120);

  await openExample(page, root + 'control-flujo/recorrido', 'Recorrer un vector de bytes en ARM1176');
  await run(page).click();
  await result(page, 12);
  for (const [size, expected] of [[2, 10], [0, 0], [4, 0]]) {
    await editor(page).fill(armPrograms.vector.replace('mov r2, #3', 'mov r2, #' + size));
    await run(page).click();
    await result(page, expected);
  }
});

test('el diagnóstico lleva a la línea del ensamblador únicamente en la revisión ejecutada', async ({page}) => {
  await openExample(page, add, 'Sumar en ARM1176');
  await editor(page).fill(program('mov r0, #7\nadd r0, r16, #5\nbx lr'));
  await run(page).click();
  const jump = practiceResults(page).getByRole('button', {name: 'Ir a main.s, línea 5', exact: true});
  await expect(jump).toBeVisible();
  await panel(page).getByRole('button', {name: 'Editor', exact: true}).click();
  await jump.focus();
  await jump.press('Enter');
  await expect(editor(page)).toBeFocused();
  await expect.poll(() => editor(page).evaluate(() => {
    const anchor = document.getSelection()?.anchorNode;
    return (anchor instanceof Element ? anchor : anchor?.parentElement)?.closest('.cm-line')?.textContent;
  }))
    .toBe('add r0, r16, #5');
  await editor(page).fill(program('mov r0, #12\nbx lr'));
  await expect(practiceResults(page).getByRole('status').filter({hasText: 'versión anterior'})).toBeVisible();
  await expect(jump).toHaveCount(0);
  await run(page).click();
  await result(page, 12);
  await editor(page).fill(program('ldr r0, [sp]\nbx lr'));
  await run(page).click();
  await expect(practiceResults(page).getByRole('alert')).toContainText('PC 0x00010000');
  await expect(practiceResults(page).getByRole('button', {name: /Ir a main.s/})).toHaveCount(0);
});

test('llamadas, pila y recursión exponen el estado observado de las dos CPU', async ({page}) => {
  test.setTimeout(75_000);
  const root = '/apuntes/lenguajes/asm-arm/';
  const register = (name: string, value: number) =>
    expect(practiceResults(page).getByRole('row', {name: new RegExp('^' + name + ' ' + value + ' ')})).toBeVisible();
  await openExample(page, root + 'aapcs32/preservacion', 'Conservar registros en llamadas A32');
  await run(page).click();
  await result(page, 12);
  await register('r4', 77);
  await register('sp', 0x31000);
  await register('lr', 0x20000);
  await editor(page).fill(armPrograms.a32Call.replace('movs r4, #5', 'movs r4, #9'));
  await editor(page).press('ControlOrMeta+Enter');
  await result(page, 16);
  await register('r4', 77);

  await openExample(page, root + 'pila/push-pop', 'Guardar registros en la pila Thumb');
  await run(page).click();
  await result(page, 12);
  await register('r4', 77);
  await register('lr', 0x20001);
  await editor(page).fill(armPrograms.thumbCall.replace('pop {r4}', 'pop {r1}'));
  await run(page).click();
  await register('r4', 5);
  await register('sp', 0x31000);

  await openExample(page, root + 'subrutinas/recursion', 'Sumar con recursión acotada en A32');
  await run(page).click();
  await result(page, 6);
  await editor(page).fill(armPrograms.a32Recursion.replace('movs r0, #3', 'movs r0, #9'));
  await run(page).click();
  await result(page, 0);
  await register('sp', 0x31000);
});

test('sugerencias por CPU: teclado, operandos intactos y cancelación sin cerrar el panel', async ({page}) => {
  test.setTimeout(60_000);
  const options = panel(page).getByRole('listbox');
  await openExample(page, add, 'Sumar en ARM1176');
  await editor(page).fill(program('ld r0, [r1]\nbx lr'));
  await editor(page).press('ControlOrMeta+Home');
  await editor(page).press('ArrowDown');
  await editor(page).press('ArrowDown');
  await editor(page).press('ArrowDown');
  await editor(page).press('ArrowRight');
  await editor(page).press('ArrowRight');
  await editor(page).press('Control+Space');
  await expect(options.getByRole('option').getByText('ldr', {exact: true})).toBeVisible();
  // CodeMirror ignora las teclas de selección durante los primeros 75 ms.
  await page.waitForTimeout(100);
  const selected = options.locator('[role="option"][aria-selected="true"] .cm-completionLabel');
  const count = await options.getByRole('option').count();
  for (let index = 0; index < count && (await selected.textContent({timeout: 1_000})) !== 'ldr'; index++) {
    await editor(page).press('ArrowDown');
  }
  await expect(selected).toHaveText('ldr');
  await editor(page).press('Enter');
  await expect(editor(page)).toContainText('ldr r0, [r1]');
  await expect(editor(page)).toBeFocused();

  await editor(page).fill('cl');
  await editor(page).press('End');
  await editor(page).press('Control+Space');
  await expect(options.getByRole('option').getByText('clz', {exact: true})).toBeVisible();
  await editor(page).press('Escape');
  await expect(options).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await openExample(page, thumb, 'Sumar en Cortex-M0 con Thumb');
  await editor(page).fill('mov');
  await editor(page).press('End');
  await editor(page).press('Control+Space');
  await expect(options.getByRole('option').getByText('movs', {exact: true})).toBeVisible();
  await expect(options.getByRole('option').getByText('movw', {exact: true})).toHaveCount(0);
});

test.describe('A64', () => {
  test.skip(process.env.PRACTICE_ASM_ARM_A64_PREVIEW !== '1', 'La prueba requiere la vista previa A64 probada');
  const registers = (page: Page, name: string) => practiceResults(page).getByRole('row').filter({
    has: page.getByRole('cell', {name, exact: true}),
  }).getByRole('cell');

  test('conserva 64 bits exactos, limpia la mitad alta al escribir W y recompila sin red', async ({page, context}) => {
    const path = '/apuntes/lenguajes/asm-arm/aarch64/registros-a64';
    const requests: string[] = [];
    context.on('request', request => {
      if (new URL(request.url()).pathname.startsWith('/asm-arm-a64/')) requests.push(request.url());
    });
    await page.goto(path);
    const example = page.getByRole('button', {name: 'Probar este ejemplo: Comparar las vistas X y W', exact: true});
    await expect(example).toBeVisible();
    expect(requests).toHaveLength(0);
    const frame = page.waitForResponse(response => new URL(response.url()).pathname === '/asm-arm-a64/frame.html');
    const manifest = page.waitForResponse(response => new URL(response.url()).pathname === '/asm-arm-a64/manifest.json');
    await example.click();
    await expect(run(page)).toBeEnabled({timeout: 15_000});
    expect((await frame).headers()['content-security-policy']).toContain("worker-src blob:");
    expect((await manifest).headers()['cache-control']).toBe('no-store');
    await expect(panel(page).getByText('Cortex-A53 · A64 · CPU aislada', {exact: true})).toBeVisible();
    await expect(practiceResults(page)).toHaveCount(0);
    await run(page).click();
    await expect(registers(page, 'x0')).toHaveText(['x0', '9007199254741005', '9007199254741005', '0x002000000000000d']);
    await expect(registers(page, 'x19')).toHaveText(['x19', '5', '5', '0x0000000000000005']);
    const count = requests.length;

    await context.setOffline(true);
    try {
      await editor(page).fill(armPrograms.a64Wide.replace('#13', '#15'));
      await editor(page).press('ControlOrMeta+Enter');
      await expect(registers(page, 'x0')).toHaveText(['x0', '9007199254741007', '9007199254741007', '0x002000000000000f']);
      await editor(page).fill(a64Source('mov x0, #-1\nret'));
      await run(page).click();
      await expect(registers(page, 'x0')).toHaveText(['x0', '18446744073709551615', '-1', '0xffffffffffffffff']);
      await editor(page).fill(a64Source('add x0, x31, #5'));
      await run(page).click();
      await expect(practiceResults(page).getByRole('button', {name: 'Ir a main.s, línea 3'})).toBeVisible();
      await expect(practiceResults(page).getByRole('table')).toHaveCount(0);
      expect(requests).toHaveLength(count);
    } finally {
      await context.setOffline(false);
    }
  });

  test('restaura los registros de la pila y usa borradores separados de A32', async ({page}) => {
    test.setTimeout(60_000);
    const path = '/apuntes/lenguajes/asm-arm/aapcs64/pila-a64';
    await openExample(page, add, 'Sumar en ARM1176');
    await editor(page).fill(program('mov r0, #18\nbx lr'));
    await expect(panel(page).getByText('Guardado local', {exact: true})).toBeVisible();
    await openExample(page, path, 'Guardar una pareja de 64 bits en A64');
    await expect(editor(page)).toContainText('stp x19, x30');
    await run(page).click();
    await expect(registers(page, 'x0')).toHaveText(['x0', '12', '12', '0x000000000000000c']);
    await expect(registers(page, 'x19').last()).toHaveText('0x123400000000004d');
    await expect(registers(page, 'sp').last()).toHaveText('0x0000000000031000');
    await expect(registers(page, 'lr').last()).toHaveText('0x0000000000020000');
    await editor(page).fill(armPrograms.a64Stack.replace('mov x19, #5', 'mov x19, #9'));
    await expect(panel(page).getByText('Guardado local', {exact: true})).toBeVisible();
    await run(page).click();
    await expect(registers(page, 'x0')).toHaveText(['x0', '16', '16', '0x0000000000000010']);

    await openExample(page, add, 'Sumar en ARM1176');
    await expect(editor(page)).toContainText('mov r0, #18');
    await run(page).click();
    await result(page, 18);
    await openExample(page, path, 'Guardar una pareja de 64 bits en A64');
    await expect(editor(page)).toContainText('mov x19, #9');
  });
});
