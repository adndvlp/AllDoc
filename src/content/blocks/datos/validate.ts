import type {BlockContext} from '../../authoring/contracts.ts';

type Cell = string | number | boolean | null;
type Mark = {filas?: unknown; columnas?: unknown; celdas?: unknown};
type Table = {nombre?: unknown; fuente?: unknown; columnas?: unknown; filas?: unknown; resaltar?: Mark};
type Raw = {tablas?: unknown; operacion?: unknown; descripcion?: unknown};
type Book = readonly {name: string; rows: readonly (readonly string[])[]}[];

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const isCell = (value: unknown): value is Cell => value === null || ['string', 'boolean'].includes(typeof value) || Number.isFinite(value);
// Las cifras que no coinciden con su fuente incumplen la regla A7 de la auditoría.
const mismatch = (message: string) => Object.assign(Error(message), {rule: 'A7'});

// Una tabla con fuente dice copiar filas de un libro registrado: cada fila debe estar en esa pestaña con esas columnas.
function checkSource(fuente: unknown, name: string, columns: string[], rows: Cell[][], resources?: BlockContext['resources']) {
  const cut = typeof fuente === 'string' ? fuente.lastIndexOf('/') : -1;
  if (cut < 1) throw mismatch(`Escribe en fuente de «${name}» el libro y la pestaña, por ejemplo excel-ventas@1/Sales.`);
  const source = fuente as string;
  const sheet = (resources?.get(source.slice(0, cut)) as Book | undefined)?.find(item => item.name === source.slice(cut + 1));
  if (!sheet) throw mismatch(`La fuente ${source} de «${name}» no es un libro y una pestaña registrados.`);
  const [head = [], ...body] = sheet.rows;
  for (const column of columns) if (!head.includes(column)) throw mismatch(`La columna «${column}» de «${name}» no está en ${source}. Usa ${head.join(', ')}.`);
  const picks = columns.map(column => head.indexOf(column));
  const known = new Set(body.map(row => JSON.stringify(picks.map(i => row[i] ?? ''))));
  rows.forEach((row, i) => {
    if (!known.has(JSON.stringify(row.map(value => value === null ? '' : String(value))))) {
      throw mismatch(`La fila ${i + 1} de «${name}» no está en ${source} con esas columnas. Copia los valores del libro.`);
    }
  });
}

function readTable(input: Table, position: number, resources?: BlockContext['resources']) {
  const name = isText(input?.nombre) ? input.nombre.trim() : '';
  if (!name) throw Error(`La tabla ${position} necesita nombre.`);
  const extra = Object.keys(input).find(key => !['nombre', 'fuente', 'columnas', 'filas', 'resaltar'].includes(key));
  if (extra) throw Error(`La tabla «${name}» tiene el campo desconocido «${extra}». Usa nombre, fuente, columnas, filas y resaltar.`);
  const columns = input.columnas;
  if (!Array.isArray(columns) || !columns.length || !columns.every(isText) || new Set(columns).size !== columns.length) {
    throw Error(`Escribe en columnas de «${name}» nombres únicos.`);
  }
  const rows = input.filas;
  if (!Array.isArray(rows) || rows.length > 20) throw Error(`Escribe en filas de «${name}» hasta 20 filas.`);
  rows.forEach((row, i) => {
    if (!Array.isArray(row) || !row.every(isCell)) throw Error(`La fila ${i + 1} de «${name}» debe ser una lista de valores.`);
    if (row.length !== columns.length) throw Error(`La fila ${i + 1} de «${name}» tiene ${row.length} valores y la tabla ${columns.length} columnas.`);
  });
  if (input.fuente !== undefined) checkSource(input.fuente, name, columns, rows as Cell[][], resources);
  const mark = input.resaltar ?? {};
  const unknown = Object.keys(mark).find(key => !['filas', 'columnas', 'celdas'].includes(key));
  if (unknown) throw Error(`En resaltar de «${name}» usa filas, columnas o celdas.`);
  const column = (value: unknown) => {
    if (typeof value !== 'string' || !columns.includes(value)) throw Error(`La columna «${String(value)}» no existe en «${name}». Usa ${columns.join(', ')}.`);
    return columns.indexOf(value);
  };
  const row = (value: unknown) => {
    if (!Number.isSafeInteger(value) || (value as number) < 1 || (value as number) > rows.length) {
      throw Error(`La fila ${String(value)} no existe en «${name}». Cuenta las filas desde 1 hasta ${rows.length}.`);
    }
    return (value as number) - 1;
  };
  const markedRows = new Set([mark.filas ?? []].flat().map(row));
  const markedColumns = new Set([mark.columnas ?? []].flat().map(column));
  const given = mark.celdas ?? [];
  if (!Array.isArray(given)) throw Error(`Escribe en celdas de «${name}» una lista de [fila, columna].`);
  const markedCells = new Set(given.map(item => {
    if (!Array.isArray(item) || item.length !== 2) throw Error(`Cada celda de «${name}» se escribe [fila, columna].`);
    return row(item[0]) + ':' + column(item[1]);
  }));
  return {
    nombre: name,
    columnas: columns.map((title, j) => ({nombre: title, resaltada: markedColumns.has(j)})),
    filas: (rows as Cell[][]).map((values, i) => values.map((value, j) => ({
      valor: value === null ? '' : String(value),
      resaltada: markedRows.has(i) || markedColumns.has(j) || markedCells.has(i + ':' + j),
    }))),
  };
}

export function validate(raw: Raw, context?: BlockContext) {
  const extra = Object.keys(raw).find(key => !['tablas', 'operacion', 'descripcion'].includes(key));
  if (extra) throw Error(`El campo «${extra}» no existe. Usa tablas, operacion y descripcion.`);
  if (!isText(raw.descripcion)) throw Error('Escribe en descripcion qué cambia entre las tablas para quien no las ve.');
  const list = raw.tablas;
  if (!Array.isArray(list) || !list.length || list.length > 4) throw Error('Escribe en tablas entre 1 y 4 tablas.');
  if (raw.operacion !== undefined && (!isText(raw.operacion) || list.length < 2)) {
    throw Error('Una operación une dos tablas o más: escribe su texto y añade la tabla de resultado al final.');
  }
  const tablas = list.map((table, i) => readTable(table as Table, i + 1, context?.resources));
  if (new Set(tablas.map(table => table.nombre)).size !== tablas.length) throw Error('Da a cada tabla un nombre distinto.');
  return {tablas, operacion: raw.operacion === undefined ? null : (raw.operacion as string).trim(), descripcion: raw.descripcion.trim()};
}

export const visual = true;
