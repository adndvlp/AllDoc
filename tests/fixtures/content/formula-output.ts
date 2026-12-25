import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyExcelEdits} from '../../../src/practice/adapters/excel/engine.ts';
import {excelExampleEdits, excelWorkbook} from '../../../src/practice/adapters/excel/workbook.ts';

type Model = ReturnType<typeof applyExcelEdits>;

// Cada fórmula se escribe en la columna A de la hoja de práctica. IronCalc indica qué rectángulo ocupa su resultado.
export function formulaOutput(model: Model, row: number, workbook = excelWorkbook) {
  const sheet = workbook.sheets.findIndex(item => item.name === workbook.scratch);
  const structure = model.getCellArrayStructure(sheet, row, 1);
  const [width, height] = structure === 'SingleCell' ? [1, 1]
    : 'DynamicAnchor' in structure ? structure.DynamicAnchor
    : 'ArrayAnchor' in structure ? structure.ArrayAnchor
    : assert.fail(`La celda A${row} pertenece al resultado de otra fórmula`);
  return Array.from({length: height}, (_, y) =>
    Array.from({length: width}, (_, x) => model.getFormattedCellValue(sheet, row + y, x + 1)).join('\t')
  ).join('\n');
}

// Las salidas que una tecnología registra en _salidas.json son las que calcula su libro de práctica.
export function checkOutputs(tool: string, baseline: Uint8Array, workbook = excelWorkbook) {
  const file = new URL(`../../../content/analisis-de-datos/${tool}/_salidas.json`, import.meta.url);
  const {salidas} = JSON.parse(readFileSync(file, 'utf8')) as {salidas: Record<string, {codigo: string; salida: string}>};
  assert.ok(Object.keys(salidas).length);
  for (const [id, {codigo, salida}] of Object.entries(salidas)) {
    const edits = excelExampleEdits(codigo, workbook);
    const model = applyExcelEdits(baseline, JSON.stringify(edits), workbook);
    try {
      const rows = Object.keys(edits).map(address => Number(address.slice(`${workbook.scratch}!A`.length)));
      assert.equal(rows.map(row => formulaOutput(model, row, workbook)).join('\n'), salida, id);
    } finally {model.free();}
  }
}
