type Cell = string | number | boolean | null;
type Mark = {filas?: unknown; columnas?: unknown; celdas?: unknown};
type Table = {nombre?: unknown; columnas?: unknown; filas?: unknown; resaltar?: Mark};
type Raw = {tablas?: unknown; operacion?: unknown; descripcion?: unknown};

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const isCell = (value: unknown): value is Cell => value === null || ['string', 'boolean'].includes(typeof value) || Number.isFinite(value);

function readTable(input: Table, position: number) {
  const name = isText(input?.nombre) ? input.nombre.trim() : '';
  if (!name) throw Error(`La tabla ${position} necesita nombre.`);
  const extra = Object.keys(input).find(key => !['nombre', 'columnas', 'filas', 'resaltar'].includes(key));
  if (extra) throw Error(`La tabla «${name}» tiene el campo desconocido «${extra}». Usa nombre, columnas, filas y resaltar.`);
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

export function validate(raw: Raw) {
  const extra = Object.keys(raw).find(key => !['tablas', 'operacion', 'descripcion'].includes(key));
  if (extra) throw Error(`El campo «${extra}» no existe. Usa tablas, operacion y descripcion.`);
  if (!isText(raw.descripcion)) throw Error('Escribe en descripcion qué cambia entre las tablas para quien no las ve.');
  const list = raw.tablas;
  if (!Array.isArray(list) || !list.length || list.length > 4) throw Error('Escribe en tablas entre 1 y 4 tablas.');
  if (raw.operacion !== undefined && (!isText(raw.operacion) || list.length < 2)) {
    throw Error('Una operación une dos tablas o más: escribe su texto y añade la tabla de resultado al final.');
  }
  const tablas = list.map((table, i) => readTable(table as Table, i + 1));
  if (new Set(tablas.map(table => table.nombre)).size !== tablas.length) throw Error('Da a cada tabla un nombre distinto.');
  return {tablas, operacion: raw.operacion === undefined ? null : (raw.operacion as string).trim(), descripcion: raw.descripcion.trim()};
}

export const visual = true;
