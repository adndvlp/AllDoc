import type {BlockContext} from '../../authoring/contracts.ts';
import {validate as sheet} from '../hoja/validate.ts';
import {apps} from './apps/index.ts';

type Value = string | number | readonly (string | number)[];
export type Zone = {
  id: string; es: string; en: string; donde: string; area: string;
  defecto?: Value; prefijo?: string; hoja?: boolean;
  /** Muestra la selección de la cuadrícula: entera, o solo la celda activa, la primera, como el cuadro de nombres de Excel. */
  seleccion?: boolean | 'activa';
  /** Enumera las pestañas de las hojas y marca la que muestra la cuadrícula. */
  pestanas?: boolean;
  /** Botón fijo al final de la zona, como el signo más que añade una hoja. */
  boton?: {texto: string; es: string; en: string};
  /** Muestra la lista de la zona en columna, como la lista de un cuadro de diálogo. */
  columna?: boolean;
};
/** Apariencia de una aplicación: sus zonas y cómo se colocan en una cuadrícula CSS. */
export type App = {id: string; nombre: string; acento: string; columnas: string; plantilla: readonly string[]; zonas: readonly Zone[]};
type Raw = {app?: unknown; resaltar?: unknown; valores?: unknown; elegir?: unknown; hoja?: unknown; descripcion?: unknown};

const segment = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const cells = (row: string) => row.trim().split(/\s+/);

export function checkApp(app: App): App {
  if (!segment.test(app.id) || !isText(app.nombre)) throw Error('La apariencia necesita un id en minúsculas y un nombre.');
  if (!/^#[0-9a-f]{6}$/i.test(app.acento) || !isText(app.columnas)) throw Error(`Indica en ${app.id} un acento #rrggbb y las columnas.`);
  const ids = new Set<string>(), areas = new Set<string>();
  for (const zone of app.zonas) {
    if (!segment.test(zone.id) || ids.has(zone.id)) throw Error(`Zona repetida o inválida en ${app.id}: ${zone.id}`);
    if (![zone.es, zone.en, zone.donde].every(isText) || !/^[a-z]+$/.test(zone.area) || areas.has(zone.area)) {
      throw Error(`Completa es, en, donde y un área única para la zona ${zone.id} de ${app.id}.`);
    }
    if (zone.boton && ![zone.boton.texto, zone.boton.es, zone.boton.en].every(isText)) {
      throw Error(`Completa texto, es y en en el botón de la zona ${zone.id} de ${app.id}.`);
    }
    ids.add(zone.id);
    areas.add(zone.area);
  }
  const width = app.plantilla.map(row => cells(row).length);
  if (!width.length || width.some(n => n !== width[0])) throw Error(`Escribe en la plantilla de ${app.id} filas con las mismas columnas.`);
  const used = new Set(app.plantilla.flatMap(cells));
  for (const area of used) if (area !== '.' && !areas.has(area)) throw Error(`El área «${area}» de la plantilla de ${app.id} no es una zona.`);
  for (const area of areas) if (!used.has(area)) throw Error(`La zona con área «${area}» no aparece en la plantilla de ${app.id}.`);
  if (app.zonas.filter(zone => zone.hoja).length > 1) throw Error(`${app.id} admite una sola zona con cuadrícula.`);
  if (app.zonas.filter(zone => zone.pestanas).length > 1) throw Error(`${app.id} admite una sola zona de pestañas.`);
  return app;
}

function value(item: unknown, id: string): string | string[] {
  if (typeof item === 'string' || typeof item === 'number') return String(item);
  if (Array.isArray(item) && item.length && item.every(part => typeof part === 'string' || typeof part === 'number')) return item.map(String);
  throw Error(`El valor de «${id}» es un texto o una lista de textos.`);
}

export function validate(raw: Raw, context: BlockContext, registry: ReadonlyMap<string, App> = apps) {
  const fields = ['app', 'resaltar', 'valores', 'elegir', 'hoja', 'descripcion'];
  const extra = Object.keys(raw).find(key => !fields.includes(key));
  if (extra) throw Error(`El campo «${extra}» no existe. Usa ${fields.join(', ')}.`);
  const app = typeof raw.app === 'string' ? registry.get(raw.app) : undefined;
  if (!app) throw Error(`Aplicación «${String(raw.app)}» desconocida. Usa ${[...registry.keys()].join(', ')}.`);
  checkApp(app);
  if (!isText(raw.descripcion)) throw Error('Escribe en descripcion lo que muestra la maqueta para quien no la ve.');
  const names = app.zonas.map(zone => zone.id);
  const zone = (id: unknown, field: string) => {
    if (typeof id !== 'string' || !names.includes(id)) {
      throw Error(`Zona «${String(id)}» desconocida en ${app.nombre} (${field}). Usa ${[...names].sort().join(', ')}.`);
    }
    return id;
  };
  const marked = new Set([raw.resaltar ?? []].flat().map(id => zone(id, 'resaltar')));
  const given = raw.valores ?? {};
  if (typeof given !== 'object' || Array.isArray(given)) throw Error('Escribe en valores un mapa de zona a texto.');
  const values = new Map(Object.entries(given).map(([id, item]) => [zone(id, 'valores'), value(item, id)]));
  // elegir marca, en una zona con lista, el elemento que el lector elige, como una hoja en Antes de la hoja.
  const picked = raw.elegir ?? {};
  if (typeof picked !== 'object' || Array.isArray(picked)) throw Error('Escribe en elegir un mapa de zona al elemento elegido.');
  const chosen = new Map(Object.entries(picked).map(([id, item]) => {
    const list = values.get(zone(id, 'elegir'));
    if (!Array.isArray(list) || !list.includes(String(item))) throw Error(`En elegir, «${String(item)}» no está en la lista de valores.${id}.`);
    return [id, String(item)];
  }));
  const grid = app.zonas.find(item => item.hoja);
  let hoja = null;
  if (raw.hoja !== undefined) {
    const input = raw.hoja as Record<string, unknown>;
    if (!grid) throw Error(`${app.nombre} no tiene cuadrícula. Quita hoja.`);
    if (!input || typeof input !== 'object' || Object.keys(input).some(key => !['datos', 'mostrar', 'seleccionar', 'pestana', 'inmovilizar', 'relleno', 'propuesta', 'tabla', 'lista', 'desde', 'ocultas', 'filtro'].includes(key))) {
      throw Error('En hoja usa datos, mostrar, seleccionar y, si quieres, pestana, desde, inmovilizar, ocultas, relleno, propuesta, tabla, filtro y lista.');
    }
    if (input.relleno !== undefined && typeof input.relleno !== 'boolean') throw Error('En hoja.relleno escribe true para dibujar el controlador de relleno.');
    const result = sheet({datos: input.datos, pestana: input.pestana ?? 'Hoja1', mostrar: input.mostrar, seleccionar: input.seleccionar,
      descripcion: raw.descripcion, ...(input.inmovilizar === undefined ? {} : {inmovilizar: input.inmovilizar}),
      ...(input.desde === undefined ? {} : {desde: input.desde})} as Parameters<typeof sheet>[0], context, {columns:8, rows:12});
    // Las filas ocultas conservan su número en el libro. Los controles solo pueden apuntar a celdas visibles.
    const ocultas: number[] = [];
    if (input.ocultas !== undefined) {
      if (!Array.isArray(input.ocultas)) throw Error('En hoja.ocultas escribe una lista de números de fila, por ejemplo [4, 8].');
      for (const row of result.rows) {
        if (input.ocultas.includes(row.number) && !row.fija && !row.cells.some(cell => cell.selected)) ocultas.push(row.number);
      }
      if (ocultas.length !== input.ocultas.length) throw Error('En hoja.ocultas usa filas distintas de la ventana, sin seleccionar ni inmovilizar.');
    }
    // El controlador de relleno es el cuadrito de la esquina inferior derecha de la selección.
    const relleno = input.relleno ? result.selection.split(':').at(-1)! : null;
    const column = (name: string) => [...name].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
    const area = (text: unknown, error: string) => {
      const match = typeof text === 'string' && /^([A-Z]+)([1-9]\d*)(?::([A-Z]+)([1-9]\d*))?$/.exec(text);
      if (!match) throw Error(error);
      const [left, top, right, bottom] = [column(match[1]), Number(match[2]), column(match[3] ?? match[1]), Number(match[4] ?? match[2])];
      return {top, size: (right - left + 1) * (bottom - top + 1), at: (ref: string) => {
        const [, name, number] = /^([A-Z]+)(\d+)$/.exec(ref)!;
        return column(name) >= left && column(name) <= right && Number(number) >= top && Number(number) <= bottom ? Number(number) : 0;
      }};
    };
    // La propuesta es lo que Excel ofrece en gris antes de aceptarlo, como la vista previa de Relleno rápido.
    let propuesta: string | null = null;
    // Una tabla de Excel: la primera fila del rango lleva los encabezados con su botón de filtro y las demás alternan dos tonos.
    let tabla: string | null = null;
    const rows = result.rows.filter(row => !ocultas.includes(row.number)).map(row => ({
      ...row, cells: row.cells.map(cell => ({...cell, propuesta: false, tabla: null as null | 'encabezado' | 'banda' | 'fila', lista: false, filtrada: false})),
    }));
    if (input.propuesta !== undefined) {
      const range = area(input.propuesta, 'En hoja.propuesta escribe la celda o el rango que Excel propone en gris, por ejemplo P4:P6.');
      let count = 0;
      for (const row of rows) for (const cell of row.cells) if (range.at(cell.ref)) { cell.propuesta = true; count++; }
      if (count !== range.size) throw Error('Muestra en la maqueta todas las celdas de hoja.propuesta.');
      propuesta = input.propuesta as string;
    }
    if (input.tabla !== undefined) {
      const range = area(input.tabla, 'En hoja.tabla escribe el rango de la tabla de Excel, con su fila de encabezados, por ejemplo A1:I9.');
      let count = 0;
      for (const row of rows) for (const cell of row.cells) {
        const number = range.at(cell.ref);
        if (!number) continue;
        // Los dos tonos alternan entre las filas que se ven, como al filtrar en Excel.
        const skipped = ocultas.filter(row => row > range.top && row < number).length;
        cell.tabla = number === range.top ? 'encabezado' : (number - range.top - skipped) % 2 ? 'banda' : 'fila';
        count++;
      }
      if (!count) throw Error('Muestra en la maqueta alguna celda de hoja.tabla.');
      tabla = input.tabla as string;
    }
    // El encabezado de una columna filtrada cambia su botón ▾ por un embudo.
    const filtro = input.filtro === undefined ? [] : [input.filtro].flat();
    for (const ref of filtro) {
      const cell = rows.flatMap(row => row.cells).find(item => item.ref === ref);
      if (!cell || cell.tabla !== 'encabezado') throw Error('En hoja.filtro escribe el encabezado visible de una columna de hoja.tabla, por ejemplo G1.');
      cell.filtrada = true;
    }
    // Una celda con su botón de lista (▾), como la de una fila de totales al seleccionarla.
    let lista: string | null = null;
    if (input.lista !== undefined) {
      const cell = typeof input.lista === 'string' && /^[A-Z]+[1-9]\d*$/.test(input.lista)
        ? rows.flatMap(row => row.cells).find(item => item.ref === input.lista) : undefined;
      if (!cell) throw Error('En hoja.lista escribe una celda visible de la maqueta, por ejemplo I10.');
      cell.lista = true;
      lista = input.lista as string;
    }
    hoja = {columns: result.columns, rows, selection: result.selection, pestana: result.sheet, inmovilizadas: result.frozen,
      relleno, propuesta, tabla, lista, ...(ocultas.length ? {ocultas} : {}), ...(filtro.length ? {filtro: filtro as string[]} : {})};
  }
  const zonas = app.zonas.map(item => {
    const own = values.get(item.id);
    const tab = item.pestanas && hoja ? hoja.pestana : null;
    // Sin pestañas propias, la zona muestra la de la hoja dibujada.
    const fallback = item.seleccion && hoja ? (item.seleccion === 'activa' ? hoja.selection.split(':')[0] : hoja.selection) : tab && own === undefined ? [tab]
      : item.defecto === undefined ? null : value(item.defecto, item.id);
    if (tab && own !== undefined && ![own].flat().includes(tab)) {
      throw Error(`La hoja dibujada es «${tab}», pero no está en ${item.es}. Añádela a valores.${item.id}.`);
    }
    return {id: item.id, es: item.es, en: item.en, donde: item.donde, area: item.area, prefijo: item.prefijo ?? null,
      valor: own ?? fallback, propio: own !== undefined, resaltada: marked.has(item.id), cuadricula: Boolean(item.hoja), activa: tab,
      elegido: chosen.get(item.id) ?? null, columna: Boolean(item.columna),
      boton: item.boton ?? null};
  });
  return {
    app: {id: app.id, nombre: app.nombre, acento: app.acento, columnas: app.columnas, plantilla: app.plantilla.map(row => `"${row.trim()}"`).join(' ')},
    zonas, hoja, descripcion: raw.descripcion.trim(),
  };
}

// La ruta solo lee lo que escribió el autor y el nombre de las zonas resaltadas, no la apariencia por defecto.
export function lectura(datos: ReturnType<typeof validate>): string[] {
  return [datos.descripcion, ...datos.zonas.flatMap(zone => [
    ...(zone.resaltada ? [zone.es, zone.en, ...(zone.boton ? [zone.boton.es, zone.boton.en] : [])] : []), ...(zone.propio ? [zone.valor ?? ''].flat() : []),
  ]), ...(datos.hoja ? [datos.hoja.pestana, datos.hoja.selection, ...datos.hoja.rows.flatMap(row => row.cells.map(cell => cell.value))] : [])];
}

export const visual = true;
