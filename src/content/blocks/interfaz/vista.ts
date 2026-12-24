import type {App} from './validate.ts';

/** Tipos de columna del Editor de Power Query: el nombre que muestra Excel y su icono, escrito o dibujado. */
export const tiposDeColumna = {
  texto: {nombre: 'Texto', icono: 'ABC'}, entero: {nombre: 'Número entero', icono: '123'}, decimal: {nombre: 'Número decimal', icono: '1.2'},
  moneda: {nombre: 'Moneda', icono: '$'}, porcentaje: {nombre: 'Porcentaje', icono: '%'},
  fecha: {nombre: 'Fecha', icono: null}, 'fecha-hora': {nombre: 'Fecha/Hora', icono: null},
  logico: {nombre: 'Verdadero/Falso', icono: '×✓'}, cualquiera: {nombre: 'Cualquiera', icono: 'ABC 123'}, tabla: {nombre: 'Tabla', icono: null},
} as const;
export type TipoDeColumna = keyof typeof tiposDeColumna;
type Celda = {valor: string; clase?: 'nulo' | 'error' | 'enlace'};
export type Vista = {columnas: {nombre: string; tipo: TipoDeColumna; elegida: boolean}[]; filas: Celda[][]};

const help = 'En vista escribe {columnas: {order_id: entero, status: texto}, filas: [[101, completed]]} y, si quieres, elegir: status.';

/** La vista previa de una consulta: columnas con nombre y tipo en lugar de letras, y filas numeradas desde 1. */
export function readVista(input: unknown, app: App): Vista {
  if (!app.zonas.some(zone => zone.vista)) throw Error(`${app.nombre} no tiene vista previa. Quita vista.`);
  const raw = input as Record<string, unknown>;
  if (!raw || typeof raw !== 'object' || Object.keys(raw).some(key => !['columnas', 'filas', 'elegir'].includes(key))) throw Error(help);
  const named = raw.columnas;
  if (!named || typeof named !== 'object' || Array.isArray(named)) throw Error(help);
  const names = Object.keys(named), chosen = [raw.elegir ?? []].flat();
  if (!names.length || names.length > 6) throw Error('En vista.columnas escribe de una a seis columnas.');
  const columnas = Object.entries(named).map(([nombre, tipo]) => {
    if (!Object.hasOwn(tiposDeColumna, String(tipo))) throw Error(`El tipo «${String(tipo)}» de «${nombre}» no existe. Usa ${Object.keys(tiposDeColumna).join(', ')}.`);
    return {nombre, tipo: tipo as TipoDeColumna, elegida: chosen.includes(nombre)};
  });
  for (const name of chosen) if (!names.includes(name as string)) throw Error(`En vista.elegir, «${String(name)}» no está en vista.columnas.`);
  if (!Array.isArray(raw.filas) || raw.filas.length > 12) throw Error('En vista.filas escribe hasta 12 filas.');
  const filas = raw.filas.map((row, i) => {
    if (!Array.isArray(row) || row.length !== names.length) throw Error(`La fila ${i + 1} de vista.filas necesita ${names.length} valores, uno por columna.`);
    return row.map((value, j): Celda => {
      if (value === null) return {valor: 'null', clase: 'nulo'};
      if (!['string', 'number', 'boolean'].includes(typeof value)) throw Error(`Un valor de la fila ${i + 1} de vista.filas no es un texto, un número ni null.`);
      const valor = String(value);
      return valor === 'Error' && columnas[j].tipo !== 'texto' ? {valor, clase: 'error'} : columnas[j].tipo === 'tabla' ? {valor, clase: 'enlace'} : {valor};
    });
  });
  return {columnas, filas};
}
