import {expect, test, type Page} from '@playwright/test';
import {caseTitle, includeAsmSmoke, includeCSmoke} from '../../scripts/lib/browser-cases';
import {asmFamilyCases, editAsmSource} from '../../scripts/lib/asm-family-cases';
import {checkCProjectPanel} from '../fixtures/c-project-ui';
import {openPracticeRegion, practiceResults} from '../ui/practice-helpers';

async function openExample(page: Page, route: string, tool: string, example: string) {
  await page.goto('/apuntes/analisis-de-datos/' + route, {waitUntil: 'domcontentloaded'});
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await page.getByRole('button', {name: 'Probar este ejemplo: ' + example, exact: true}).click();
  const panel = page.getByRole('dialog', {name: 'Práctica ' + tool, exact: true});
  await expect(panel).toBeVisible();
  return panel;
}

test(caseTitle('R-01'), async ({page}) => {
  test.setTimeout(120_000);
  const panel = await openExample(page, 'r/filtrar-filas/definicion', 'R', 'Conservar pedidos completados');
  const run = panel.getByRole('button', {name: 'Ejecutar', exact: true});
  await expect(run).toBeEnabled({timeout: 90_000});
  const editor = await openPracticeRegion(page, 'editor');
  await editor.getByRole('textbox', {name: 'Código R', exact: true})
    .fill('pedidos |> dplyr::filter(monto > 150) |> dplyr::select(id, monto) |> dplyr::arrange(id)');
  await run.click();
  await expect(practiceResults(page)).toHaveCount(1);
  const results = await openPracticeRegion(page, 'results');
  const table = results.getByRole('table');
  await expect(table.getByRole('columnheader')).toHaveText(['id', 'monto'], {timeout: 20_000});
  await expect(table.getByRole('row')).toHaveCount(3);
  await expect(table.getByRole('row').nth(1).getByRole('cell')).toHaveText(['102', '200']);
  await expect(table.getByRole('row').nth(2).getByRole('cell')).toHaveText(['103', '300']);
});

const spreadsheets = [
  {id: 'EXCEL-01', tool: 'Excel', route: 'excel/agregaciones/sum', example: 'Sumar pedidos',
    formula: '=SUM(tSales[amount])', resultSheet: 'Scratch', before: '2100', after: '2150',
    sourceSheet: 'Sales', sourceCell: 'I2', value: '250'},
  {id: 'SHEETS-01', tool: 'Google Sheets', route: 'google-sheets/arrays-y-expansion/arrayformula',
    example: 'Calcular importes en bloque', formula: '=ARRAYFORMULA(Ventas!E2:E9*Ventas!F2:F9)',
    resultSheet: 'Practica', before: '200', after: '300', sourceSheet: 'Ventas', sourceCell: 'F2', value: '150'},
];

for (const sheet of spreadsheets) {
  test(caseTitle(sheet.id), async ({page}) => {
    test.setTimeout(60_000);
    const panel = await openExample(page, sheet.route, sheet.tool, sheet.example);
    const cell = (address: string) => panel.locator(`[data-excel-cell="${address}"]`);
    const input = panel.getByRole('textbox', {name: 'Valor o fórmula', exact: true});
    const result = cell(sheet.resultSheet + '!A1');
    await expect(result).toHaveText(sheet.before, {timeout: 20_000});
    await expect(input).toHaveValue(sheet.formula);
    await panel.getByRole('button', {name: sheet.sourceSheet, exact: true}).click();
    const source = cell(sheet.sourceSheet + '!' + sheet.sourceCell);
    await source.click();
    await input.fill(sheet.value);
    await input.press('Enter');
    await expect(source).toHaveText(sheet.value);
    await panel.getByRole('button', {name: sheet.resultSheet, exact: true}).click();
    await expect(result).toHaveText(sheet.after);
  });
}

test(caseTitle('RUST-01'), async ({page, context}) => {
  test.setTimeout(120_000);
  await page.goto('/apuntes/lenguajes/rust/hola-mundo/definicion');
  const panel = page.getByRole('dialog', {name: 'Práctica Rust', exact: true});
  const run = panel.getByRole('button', {name: 'Ejecutar', exact: true});
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  await page.getByRole('button', {name: 'Probar este ejemplo: Mostrar el estado de un programa', exact: true}).click();
  await expect(run).toBeEnabled({timeout: 90_000});
  const editor = panel.getByRole('textbox', {name: 'Código Rust', exact: true});
  await expect(practiceResults(page)).toHaveCount(0);
  await context.setOffline(true);
  try {
    await editor.fill('fn total() -> i32 { vec![3, 4].iter().sum() }\nfn main() { println!("total: {}", total()); }');
    await run.click();
    const output = practiceResults(page);
    await expect(output.getByRole('group', {name: 'stdout'})).toContainText('total: 7');
    await editor.fill('fn main() { let dato = String::from("x"); let _movido = dato; println!("{dato}"); }');
    await run.click();
    await expect(output.getByRole('alert')).toContainText('main.rs:1:');
    await expect(output.getByRole('alert')).toContainText('E0382');
  } finally {
    await context.setOffline(false);
  }
});

if (includeCSmoke) test(caseTitle('C-01'), async ({page, context}) => {
  test.setTimeout(90_000);
  await page.goto('/apuntes/lenguajes/c/introduccion/compilar-ejecutar');
  const panel = page.getByRole('dialog', {name: 'Práctica C', exact: true});
  const run = panel.getByRole('button', {name: 'Ejecutar', exact: true});
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  await page.getByRole('button', {name: 'Probar este ejemplo: Compilar un cambio de código', exact: true}).click();
  await expect(run).toBeEnabled({timeout: 65_000});
  const editor = panel.getByRole('textbox', {name: 'Código C', exact: true});
  const result = practiceResults(page);
  await expect(result).toHaveCount(0);
  await context.setOffline(true);
  try {
    await editor.fill('#include <stdio.h>\nint main(void) { printf("%d\\n", 6 * 8); return 0; }');
    await run.click();
    await expect(result.getByRole('group', {name: 'stdout'}).locator('pre')).toHaveText('48');
    await editor.fill('int main(void) { return no_declarada; }');
    await run.click();
    await expect(result.getByRole('alert')).toContainText('no_declarada');
    await expect(result.getByRole('button', {name: 'Ir a main.c, línea 1'})).toBeVisible();
    await expect(result.getByRole('group', {name: 'stdout'})).toHaveCount(0);
  } finally {await context.setOffline(false);}
});

if (includeCSmoke) test(caseTitle('C-02'), async ({page}) => {
  test.setTimeout(100_000);
  await checkCProjectPanel(page);
});

if (includeAsmSmoke) test(caseTitle('ASM-01'), async ({page, context}) => {
  test.setTimeout(90_000);
  const path = '/apuntes/lenguajes/asm/herramientas/primer-programa';
  const opener = page.getByRole('button', {name: 'Probar este ejemplo: Imprimir Hola, ASM', exact: true});
  const panel = page.getByRole('dialog', {name: 'Práctica ASM', exact: true});
  const run = panel.getByRole('button', {name: 'Ejecutar', exact: true});
  const editor = panel.getByRole('textbox', {name: 'Código ASM', exact: true});
  const result = practiceResults(page);
  const assetRequests: string[] = [];
  context.on('request', request => {
    if (new URL(request.url()).pathname.startsWith('/asm/')) assetRequests.push(request.url());
  });

  await page.goto(path);
  await expect(opener).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  expect(assetRequests).toHaveLength(0);
  const seed = await page.locator('[data-asm-concept] .language-nasm code').innerText();
  const draft = seed.replace('Hola, ASM', 'Edición real');
  await opener.click();
  await expect(run).toBeEnabled({timeout: 25_000});
  await expect(editor).toBeFocused();
  await expect(panel.getByRole('button', {name: 'Datos', exact: true})).toHaveCount(0);
  await expect(result).toHaveCount(0);
  expect(assetRequests.some(url => url.endsWith('/ld.elf'))).toBe(true);

  await editor.fill('mo');
  await editor.press('Control+Space');
  await expect(panel.getByRole('option', {name: 'mov', exact: true})).toBeVisible();
  await editor.press('Escape');
  const loaded = assetRequests.length;
  await context.setOffline(true);
  try {
    await editor.fill(draft);
    await editor.press('ControlOrMeta+a');
    await editor.press('ArrowLeft');
    await editor.press('Shift+ArrowRight');
    await editor.press('ControlOrMeta+Enter');
    await expect(result.getByRole('group', {name: 'stdout'})).toContainText('Edición real');
    await expect(result).toContainText('Código de salida 0');

    await editor.fill('bits 64\nglobal _start\nsection .text\n_start:\n    mov [rax], [rbx]');
    await expect(result.getByText(/versión anterior del código/)).toBeVisible();
    await run.click();
    await expect(result.getByRole('alert')).toContainText('main.asm:5:');
    await expect(result.getByRole('alert')).toContainText('Ensamblado');
    await expect(result.getByRole('group', {name: 'stdout'})).toHaveCount(0);

    await editor.fill('bits 64\nglobal _start\nsection .text\n_start:\n    jmp $');
    await run.click();
    await panel.getByRole('button', {name: 'Detener', exact: true}).click();
    await expect(result).toContainText('Ejecución detenida');
    await expect(editor).toContainText('jmp $');
    await editor.fill(draft);
    await run.click();
    await expect(result.getByRole('group', {name: 'stdout'})).toContainText('Edición real', {timeout: 12_000});
    expect(assetRequests).toHaveLength(loaded);
  } finally {
    await context.setOffline(false);
  }

  await expect(panel.getByText('Guardado local', {exact: true})).toBeVisible();
  await page.reload();
  await opener.click();
  await expect(editor).toContainText('Edición real');
  await expect(result).toHaveCount(0);
  await page.goto('/apuntes/lenguajes/asm/transferencia/mov');
  await expect(page.getByRole('button', {name: 'Practicar ASM', exact: true})).toHaveCount(0);
  await expect(page.getByText('Ejecutar en tu entorno', {exact: true}).first()).toBeVisible();
});

if (includeAsmSmoke) test(caseTitle('ASM-02'), async ({page, context}) => {
  test.setTimeout(150_000);
  const base = '/apuntes/lenguajes/asm/';
  const panel = page.getByRole('dialog', {name: 'Práctica ASM', exact: true});
  const editor = panel.getByRole('textbox', {name: 'Código ASM', exact: true});
  const run = panel.getByRole('button', {name: 'Ejecutar', exact: true});
  const result = practiceResults(page);
  async function checkExit({code, stdout}: {code: number; stdout: string}) {
    await run.click();
    if (code === 0) await expect(result).toContainText('Código de salida 0');
    else await expect(result.getByRole('alert')).toContainText('Ejecución · código de salida ' + code);
    const output = result.getByRole('group', {name: 'stdout'});
    if (stdout) await expect(output.locator('pre')).toHaveText(stdout);
    else await expect(output).toHaveCount(0);
  }

  for (const {note, example, edits, before, after} of asmFamilyCases) {
    await test.step(`Receta ELF64 · ${note}/${example}`, async () => {
      await page.goto(base + note);
      await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
      const opener = page.locator(`button[data-practice-example="asm/${note}/${example}"]`);
      const recipe = page.locator('[data-asm-example]').filter({has: opener});
      await expect(opener).toBeVisible();
      const seed = await recipe.locator('.language-nasm code').innerText();
      await opener.click();
      await expect(run).toBeEnabled({timeout: 25_000});
      await expect(result).toHaveCount(0);
      await checkExit(before);
      await context.setOffline(true);
      try {
        await editor.fill(editAsmSource(seed, edits));
        await checkExit(after);
      } finally {
        await context.setOffline(false);
      }
    });
  }

  await page.goto(base + 'entrada-salida/int-80');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await expect(page.getByRole('button', {name: 'Practicar ASM', exact: true})).toHaveCount(0);
  await expect(page.getByText('Ejecutar en tu entorno', {exact: true}).first()).toBeVisible();
});

if (includeAsmSmoke) test(caseTitle('ASM-03'), async ({page}) => {
  const base = '/apuntes/lenguajes/asm/';
  const int = base + 'sistema/int-iret';
  const i386 = base + 'entrada-salida/int-80';
  await page.goto(int);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const related = page.getByRole('navigation', {name: 'Apuntes relacionados', exact: true});
  const link = related.getByRole('link', {name: 'int 0x80 en IA-32', exact: true});
  await expect(link).toHaveAttribute('href', i386);

  await page.setViewportSize({width: 320, height: 568});
  await page.addStyleTag({content: 'html {font-size: 200% !important}'});
  await expect.poll(() => page.locator('html').evaluate(el => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(32);
  await link.focus();
  await expect(link).toBeFocused();
  await expect.poll(() => link.evaluate(el => {
    const {left, right} = el.getBoundingClientRect();
    return left >= -1 && right <= window.innerWidth + 1
      && document.documentElement.scrollWidth <= window.innerWidth + 1;
  })).toBe(true);
  await link.press('Enter');
  await expect(page).toHaveURL(i386);
  await expect(page.getByRole('heading', {name: 'int 0x80 en IA-32', exact: true})).toBeVisible();

  const star = page.getByRole('button', {name: /^(Guardar en favoritos|Quitar de favoritos)$/});
  await expect(star).toBeEnabled();
  await star.focus();
  await page.keyboard.press('Space');
  await expect(star).toHaveAttribute('aria-pressed', 'true');
  await page.goBack();
  await expect(page).toHaveURL(int);
  await page.goForward();
  await expect(page).toHaveURL(i386);
  await expect(star).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  for (const name of ['Favoritos', 'Recientes']) {
    const collection = page.getByRole('region', {name, exact: true});
    await expect(collection.locator(`a[href="${i386}"]`)).toBeVisible();
  }
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('JE');
  await expect(search.getByRole('link').first()).toHaveAttribute('href', base + 'control/jcc-igualdad');
  await search.getByRole('link').first().click();
  await expect(page).toHaveURL(base + 'control/jcc-igualdad');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});
