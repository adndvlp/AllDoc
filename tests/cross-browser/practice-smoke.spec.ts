import {expect, test, type Page} from '@playwright/test';
import {caseTitle} from '../../scripts/lib/browser-cases';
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
