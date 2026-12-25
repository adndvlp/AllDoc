import type {BlockContext} from '../../authoring/contracts.ts';
import {lectura as leerGrafica, validate as chart} from '../grafica/validate.ts';
import {alineacion} from '../hoja/alineacion.ts';
import {validate as sheet} from '../hoja/validate.ts';
import {apps} from './apps/index.ts';
import {readModelo} from './modelo.ts';
import {readVista} from './vista.ts';

type Value = string | number | readonly (string | number)[];
export type Zone = {
  id: string; es: string; en: string; donde: string; area: string;
  defecto?: Value; prefijo?: string; hoja?: boolean;
  /** Muestra la selección de la cuadrícula: entera, o solo la celda activa, la primera, como el cuadro de nombres de Excel. */
  seleccion?: boolean | 'activa';
  /** Enumera las pestañas de las hojas y marca la que muestra la cuadrícula. */
  pestanas?: boolean;
  /** Muestra lo que guarda la celda activa: su fórmula, si el libro registrado la tiene, o su valor. */
  contenido?: boolean;
  /** Botón fijo al final de la zona, o al inicio, como el signo más que añade una hoja. */
  boton?: {texto: string; es: string; en: string; inicio?: true};
  /** Muestra la lista de la zona en columna, como la lista de un cuadro de diálogo. */
  columna?: boolean;
  /** Dibuja la vista previa de una consulta: columnas con su nombre y su tipo en lugar de letras. Con sin-tipos no lleva los iconos de tipo. */
  vista?: boolean | 'sin-tipos';
  /** Dibuja las tablas de un modelo de datos y las líneas que las relacionan. */
  modelo?: boolean;
  /** Dibuja un gráfico, escrito en grafica como el bloque del mismo nombre. */
  grafico?: boolean;
  /** Muestra su lista como una tarjeta: el segundo elemento es la cifra y va en grande. */
  tarjeta?: boolean;
};
/** Apariencia de una aplicación: sus zonas y cómo se colocan en una cuadrícula CSS. */
export type App = {id: string; nombre: string; acento: string; columnas: string; plantilla: readonly string[]; zonas: readonly Zone[]};
type Raw = {app?: unknown; resaltar?: unknown; valores?: unknown; elegir?: unknown; apagar?: unknown; hoja?: unknown; vista?: unknown; modelo?: unknown; grafica?: unknown; descripcion?: unknown};

const segment = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const cells = (row: string) => row.trim().split(/\s+/);
// Formatos de las reglas para resaltar celdas de Excel: relleno claro con texto oscuro del mismo tono.
const formatos = ['rojo', 'amarillo', 'verde'] as const;
type Formato = (typeof formatos)[number];
const letras = ['negrita', 'cursiva'] as const;
export type Letra = (typeof letras)[number];
/** Un minigráfico y los límites que usa: los suyos o los de todo su grupo. */
export type Mini = {tipo: 'linea' | 'columna' | 'ganancias'; valores: number[]; min: number; max: number; marcadores: boolean};
/** Dibujo de barras de datos, escala de color, conjunto de iconos o minigráfico dentro de una celda. */
type Dibujo = {barra?: number; escala?: string; icono?: '↑' | '→' | '↓'; mini?: Mini};
/** Tramo de una flecha de rastreo dentro de una celda: el punto donde empieza, el paso o la punta. */
export type Trazo = {eje: 'fila' | 'columna'; tramo: 'inicio' | 'paso' | 'punta'};
/** Parte de una tabla dinámica: encabezado, grupo abierto (⊟), rótulo de una fila, valor o total general. */
type Dinamica = 'encabezado' | 'grupo' | 'rotulo' | 'valor' | 'total';
/** Lo que Excel dibuja en una celda, además de su valor. El formato condicional y las tablas dinámicas solo se guardan en las celdas que los llevan. */
type Marcas = {propuesta: boolean; tabla: null | 'encabezado' | 'banda' | 'fila'; lista: boolean; filtrada: boolean; formato?: Formato; dibujo?: Dibujo;
  dinamica?: Dinamica; ocupa?: number;
  /** Triángulo verde de la comprobación de errores, flechas de rastreo que cruzan la celda y lados del marco azul de un rango rastreado. */
  aviso?: true; trazos?: Trazo[]; marco?: ('arriba' | 'abajo' | 'izquierda' | 'derecha')[];
  /** Marca de un comentario y nombre de otra persona que tiene la celda seleccionada en el mismo libro. */
  comentario?: true; persona?: string;
  /** Letra negrita o cursiva, como la que ponen los botones de Inicio. */
  letra?: Letra[];
  /** Cifra guardada como texto: Excel la deja a la izquierda de la celda. */
  texto?: true};
/** Encabezados que Excel escribe en una tabla dinámica, con su botón ▾. */
const etiquetas = ['Etiquetas de fila', 'Etiquetas de columna'];
const mix = (from: readonly number[], to: readonly number[], share: number) => '#' + from.map((n, i) => Math.round(n + (to[i] - n) * share).toString(16).padStart(2, '0')).join('');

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
  if (app.zonas.filter(zone => zone.vista).length > 1) throw Error(`${app.id} admite una sola zona con vista previa.`);
  if (app.zonas.filter(zone => zone.modelo).length > 1) throw Error(`${app.id} admite una sola zona con diagrama.`);
  if (app.zonas.filter(zone => zone.grafico).length > 1) throw Error(`${app.id} admite una sola zona con gráfico.`);
  if (app.zonas.filter(zone => zone.pestanas).length > 1) throw Error(`${app.id} admite una sola zona de pestañas.`);
  return app;
}

function value(item: unknown, id: string): string | string[] {
  if (typeof item === 'string' || typeof item === 'number') return String(item);
  if (Array.isArray(item) && item.length && item.every(part => typeof part === 'string' || typeof part === 'number')) return item.map(String);
  throw Error(`El valor de «${id}» es un texto o una lista de textos.`);
}

export function validate(raw: Raw, context: BlockContext, registry: ReadonlyMap<string, App> = apps) {
  const fields = ['app', 'resaltar', 'valores', 'elegir', 'apagar', 'hoja', 'vista', 'modelo', 'grafica', 'descripcion'];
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
  // apagar pone en gris los elementos de una lista que no se pueden usar, como Eliminar en el menú de un libro protegido.
  const off = raw.apagar ?? {};
  if (typeof off !== 'object' || Array.isArray(off)) throw Error('Escribe en apagar un mapa de zona a los elementos en gris.');
  const apagados = new Map(Object.entries(off).map(([id, items]) => {
    const list = values.get(zone(id, 'apagar')), own = [items].flat().map(String), loose = own.find(item => !Array.isArray(list) || !list.includes(item) || chosen.get(id) === item);
    if (loose !== undefined || !own.length) throw Error(`En apagar, «${loose ?? ''}» no está en la lista de valores.${id} o es el elemento elegido.`);
    return [id, own];
  }));
  const vista = raw.vista === undefined ? null : readVista(raw.vista, app);
  const modelo = raw.modelo === undefined ? null : readModelo(raw.modelo, app);
  if (raw.grafica !== undefined && !app.zonas.some(item => item.grafico)) throw Error(`${app.nombre} no tiene gráfico. Quita grafica.`);
  const grafica = raw.grafica === undefined ? null : chart(raw.grafica as Parameters<typeof chart>[0], context);
  const loose = app.zonas.find(item => item.tarjeta && values.has(item.id) && [values.get(item.id)!].flat().length < 2);
  if (loose) throw Error(`En valores.${loose.id} escribe una lista: el nombre de la cifra, la cifra y, si quieres, lo que la acompaña.`);
  const grid = app.zonas.find(item => item.hoja);
  let hoja = null;
  if (raw.hoja !== undefined) {
    const input = raw.hoja as Record<string, unknown>;
    if (!grid) throw Error(`${app.nombre} no tiene cuadrícula. Quita hoja.`);
    if (!input || typeof input !== 'object' || Object.keys(input).some(key => !['datos', 'mostrar', 'seleccionar', 'pestana', 'inmovilizar', 'relleno', 'propuesta', 'tabla', 'lista', 'desde', 'ocultas', 'filtro', 'dinamica', 'formato', 'barras', 'escala', 'iconos', 'minigraficos', 'avisos', 'flechas', 'comentarios', 'personas', 'letra', 'texto'].includes(key))) {
      throw Error('En hoja usa datos, mostrar, seleccionar y, si quieres, pestana, desde, inmovilizar, ocultas, relleno, propuesta, tabla, filtro, lista, dinamica, formato, barras, escala, iconos, minigraficos, avisos, flechas, comentarios, personas, letra y texto.');
    }
    if (input.relleno !== undefined && typeof input.relleno !== 'boolean') throw Error('En hoja.relleno escribe true para dibujar el controlador de relleno.');
    // La primera pestaña de un archivo nuevo: Hoja1 en Excel y Hoja 1 en Google Sheets.
    const inicial = [app.zonas.find(item => item.pestanas)?.defecto ?? 'Hoja1'].flat().map(String)[0];
    const result = sheet({datos: input.datos, pestana: input.pestana ?? inicial, mostrar: input.mostrar, seleccionar: input.seleccionar,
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
      ...row, cells: row.cells.map((cell): typeof cell & Marcas => ({...cell, propuesta: false, tabla: null, lista: false, filtrada: false})),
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
    // Una tabla dinámica: los encabezados llegan hasta «Etiquetas de fila» y la última fila puede ser «Total general».
    let dinamica: string | null = null;
    if (input.dinamica !== undefined) {
      const range = area(input.dinamica, 'En hoja.dinamica escribe el rango de la tabla dinámica, con sus encabezados, por ejemplo A3:B7.');
      const own = rows.map(row => ({row, cells: row.cells.filter(cell => range.at(cell.ref))})).filter(item => item.cells.length);
      if (own.flatMap(item => item.cells).length !== range.size) throw Error('Muestra en la maqueta todas las celdas de hoja.dinamica.');
      const labels = own.findIndex(item => item.cells[0].value === etiquetas[0]);
      if (labels < 0) throw Error(`En la primera columna de hoja.dinamica escribe «${etiquetas[0]}», el encabezado que pone Excel.`);
      own.forEach(({row, cells}, i) => {
        const first = cells[0].value;
        cells.forEach((cell, j) => {
          cell.dinamica = i <= labels ? 'encabezado' : first === 'Total general' ? 'total' : first.startsWith('⊟') ? 'grupo' : j ? 'valor' : 'rotulo';
          if (i <= labels && etiquetas.includes(cell.value)) cell.lista = true;
        });
        // «Etiquetas de columna» ocupa también las celdas vacías de su derecha, como se ve en Excel.
        const start = i <= labels ? cells.findIndex(cell => cell.value === etiquetas[1]) : -1;
        if (start >= 0) {
          const next = cells.findIndex((cell, j) => j > start && cell.value);
          const size = (next < 0 ? cells.length : next) - start;
          cells[start].ocupa = size;
          row.cells.splice(row.cells.indexOf(cells[start]) + 1, size - 1);
        }
      });
      dinamica = input.dinamica as string;
    }
    // Las celdas que pinta una regla de formato condicional, por color: {rojo: [I4], amarillo: I2:I3}.
    const formato: Partial<Record<Formato, string[]>> = {};
    if (input.formato !== undefined) {
      const entries = input.formato && typeof input.formato === 'object' && !Array.isArray(input.formato) ? Object.entries(input.formato) : [];
      if (!entries.length || entries.some(([name]) => !formatos.includes(name as Formato))) {
        throw Error(`En hoja.formato escribe las celdas de cada color, por ejemplo {rojo: [I4]}. Los colores son ${formatos.join(', ')}.`);
      }
      for (const [name, refs] of entries) {
        const list = [refs].flat();
        for (const ref of list) {
          const range = area(ref, `En hoja.formato.${name} escribe celdas o rangos, por ejemplo [I4, I6:I7].`);
          let count = 0;
          for (const row of rows) for (const cell of row.cells) if (range.at(cell.ref)) {
            if (cell.formato) throw Error(`La celda ${cell.ref} está dos veces en hoja.formato. Escribe solo el color que se ve.`);
            cell.formato = name as Formato;
            count++;
          }
          if (count !== range.size) throw Error(`Muestra en la maqueta todas las celdas de hoja.formato.${name}.`);
        }
        formato[name as Formato] = list as string[];
      }
    }
    // Las celdas con letra negrita o cursiva: {negrita: [A1], cursiva: [A1]}.
    const letra: Partial<Record<Letra, string[]>> = {};
    if (input.letra !== undefined) {
      const entries = input.letra && typeof input.letra === 'object' && !Array.isArray(input.letra) ? Object.entries(input.letra) : [];
      if (!entries.length || entries.some(([name]) => !letras.includes(name as Letra))) {
        throw Error(`En hoja.letra escribe las celdas de cada tipo de letra, por ejemplo {negrita: [A1]}. Los tipos son ${letras.join(' y ')}.`);
      }
      for (const [name, refs] of entries) {
        const list = [refs].flat();
        for (const ref of list) {
          const cell = rows.flatMap(row => row.cells).find(item => item.ref === ref);
          if (!cell || !cell.value || cell.letra?.includes(name as Letra)) throw Error(`En hoja.letra.${name} escribe celdas visibles con texto, sin repetir, por ejemplo [A1].`);
          cell.letra = [...cell.letra ?? [], name as Letra];
        }
        letra[name as Letra] = list as string[];
      }
    }
    // Barras, escala e iconos comparan cada número con los demás de su rango, con los límites que Excel usa si no se cambian.
    const dibujos: Partial<Record<'barras' | 'escala' | 'iconos', string>> = {};
    for (const kind of ['barras', 'escala', 'iconos'] as const) {
      if (input[kind] === undefined) continue;
      const range = area(input[kind], `En hoja.${kind} escribe el rango de los números, por ejemplo I2:I9.`);
      const found = rows.flatMap(row => row.cells).filter(cell => range.at(cell.ref));
      const numbers = found.map(cell => Number(cell.value));
      if (found.length !== range.size || found.some((cell, i) => !cell.value || !(numbers[i] >= 0))) {
        throw Error(`En hoja.${kind} usa un rango visible con números de 0 en adelante.`);
      }
      const [min, max] = [Math.min(...numbers), Math.max(...numbers)];
      if (min === max) throw Error(`En hoja.${kind} escribe números distintos, para que se puedan comparar.`);
      const sorted = [...numbers].sort((a, b) => a - b);
      const middle = (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.ceil((sorted.length - 1) / 2)]) / 2;
      const [low, mid, high] = [[0xf8, 0x69, 0x6b], [0xff, 0xeb, 0x84], [0x63, 0xbe, 0x7b]];
      found.forEach((cell, i) => {
        const n = numbers[i], share = (n - min) / (max - min);
        cell.dibujo = {...cell.dibujo, ...(kind === 'barras' ? {barra: Math.round(n / max * 1000) / 10}
          : kind === 'iconos' ? {icono: share >= .67 ? '↑' as const : share >= .33 ? '→' as const : '↓' as const}
          : {escala: n < middle ? mix(low, mid, (n - min) / (middle - min)) : mix(mid, high, max === middle ? 1 : (n - middle) / (max - middle))})};
      });
      dibujos[kind] = input[kind] as string;
    }
    // Un grupo de minigráficos: cada celda de una columna dibuja los números de su fila.
    let minigraficos: {celdas: string; datos: string; tipo: Mini['tipo']; igual: boolean} | null = null;
    if (input.minigraficos !== undefined) {
      const group = input.minigraficos as Record<string, unknown>;
      const help = 'En hoja.minigraficos escribe {celdas: D2:D3, datos: B2:C3, tipo: linea} y, si quieres, igual: true y marcadores: true. Los tipos son linea, columna y ganancias.';
      if (!group || typeof group !== 'object' || Object.keys(group).some(key => !['celdas', 'datos', 'tipo', 'igual', 'marcadores'].includes(key))
        || !['linea', 'columna', 'ganancias'].includes(group.tipo as string) || [group.igual, group.marcadores].some(item => item !== undefined && typeof item !== 'boolean')) throw Error(help);
      const [own, source] = [area(group.celdas, help), area(group.datos, help)];
      const lines = rows.map(row => ({cells: row.cells.filter(cell => own.at(cell.ref)), numbers: row.cells.filter(cell => source.at(cell.ref))}))
        .filter(row => row.cells.length || row.numbers.length);
      if (lines.reduce((sum, row) => sum + row.cells.length, 0) !== own.size || lines.reduce((sum, row) => sum + row.numbers.length, 0) !== source.size
        || lines.some(row => row.cells.length !== 1 || row.cells[0].value || row.numbers.length < 2 || row.numbers.some(cell => !cell.value || !Number.isFinite(Number(cell.value))))) {
        throw Error('En hoja.minigraficos cada celda está vacía y tiene en su misma fila, a la vista, al menos dos números de datos.');
      }
      const all = lines.flatMap(row => row.numbers.map(cell => Number(cell.value)));
      for (const row of lines) {
        const valores = row.numbers.map(cell => Number(cell.value)), scale = group.igual ? all : valores;
        row.cells[0].dibujo = {...row.cells[0].dibujo, mini: {tipo: group.tipo as Mini['tipo'], valores, min: Math.min(...scale), max: Math.max(...scale), marcadores: group.marcadores === true}};
      }
      minigraficos = {celdas: group.celdas as string, datos: group.datos as string, tipo: group.tipo as Mini['tipo'], igual: group.igual === true};
    }
    // Una cifra guardada como texto, como la que devuelve RIGHT, va a la izquierda. Los ceros iniciales ya la delatan.
    const texto = input.texto === undefined ? [] : [input.texto].flat();
    for (const ref of texto) {
      const cell = rows.flatMap(row => row.cells).find(item => item.ref === ref);
      if (!cell || cell.texto || !cell.value || alineacion(cell.value)) throw Error('En hoja.texto escribe las celdas visibles con cifras guardadas como texto, sin repetir, por ejemplo [A2]. Una palabra o una cifra con ceros delante no hace falta.');
      cell.texto = true;
    }
    // El triángulo verde con el que Excel marca una celda que no pasa su comprobación de errores.
    const avisos = input.avisos === undefined ? [] : [input.avisos].flat();
    for (const ref of avisos) {
      const cell = rows.flatMap(row => row.cells).find(item => item.ref === ref);
      if (!cell || cell.aviso) throw Error('En hoja.avisos escribe las celdas visibles que llevan el triángulo verde, sin repetir, por ejemplo [D4, D6].');
      cell.aviso = true;
    }
    // Las flechas de Rastrear precedentes y Rastrear dependientes van de la celda usada a la fórmula que la usa. Se dibujan por tramos, uno por celda.
    const flechas: [string, string][] = [];
    if (input.flechas !== undefined) {
      const help = 'En hoja.flechas escribe pares como [B2, D2] o [D2:D5, D6]: la celda o el rango que se usa y la fórmula que lo usa, a su derecha en la misma fila o debajo en la misma columna.';
      if (!Array.isArray(input.flechas) || !input.flechas.length) throw Error(help);
      for (const pair of input.flechas as unknown[]) {
        if (!Array.isArray(pair) || pair.length !== 2) throw Error(help);
        const range = area(pair[0], help), grid = rows.map(row => row.cells), size = grid.flat().filter(cell => range.at(cell.ref)).length;
        const start = String(pair[0]).split(':')[0], top = grid.findIndex(row => row.some(cell => cell.ref === start)), end = grid.findIndex(row => row.some(cell => cell.ref === pair[1]));
        const [left, right] = [grid[top]?.findIndex(cell => cell.ref === start) ?? -1, grid[end]?.findIndex(cell => cell.ref === pair[1]) ?? -1];
        const eje = top === end && left < right ? 'fila' as const : left === right && top < end ? 'columna' as const : null;
        if (size !== range.size || left < 0 || right < 0 || !eje || range.at(pair[1] as string)) throw Error(help);
        const steps = eje === 'fila' ? right - left : end - top;
        for (let i = 0; i <= steps; i++) {
          const cell = eje === 'fila' ? grid[top][left + i] : grid[top + i][left], tramo = !i ? 'inicio' as const : i === steps ? 'punta' as const : 'paso' as const;
          if (!cell.trazos?.some(item => item.eje === eje && item.tramo === tramo)) cell.trazos = [...cell.trazos ?? [], {eje, tramo}];
        }
        // Un rango lleva además un marco alrededor, como en Excel.
        if (range.size > 1) grid.forEach((row, i) => row.forEach((cell, j) => {
          if (!range.at(cell.ref)) return;
          const inside = (other?: {ref: string}) => Boolean(other && range.at(other.ref));
          cell.marco = [...cell.marco ?? [], ...(!inside(grid[i - 1]?.[j]) ? ['arriba' as const] : []), ...(!inside(grid[i + 1]?.[j]) ? ['abajo' as const] : []),
            ...(!inside(row[j - 1]) ? ['izquierda' as const] : []), ...(!inside(row[j + 1]) ? ['derecha' as const] : [])];
        }));
        flechas.push([String(pair[0]), String(pair[1])]);
      }
    }
    // La marca de la esquina superior derecha de una celda con un comentario.
    const comentarios = input.comentarios === undefined ? [] : [input.comentarios].flat();
    for (const ref of comentarios) {
      const cell = rows.flatMap(row => row.cells).find(item => item.ref === ref);
      if (!cell || cell.comentario) throw Error('En hoja.comentarios escribe las celdas visibles que llevan un comentario, sin repetir, por ejemplo [C2].');
      cell.comentario = true;
    }
    // Cuando varias personas editan a la vez, la celda que tiene seleccionada cada una lleva su nombre.
    const personas: Record<string, string> = {};
    if (input.personas !== undefined) {
      const entries = input.personas && typeof input.personas === 'object' && !Array.isArray(input.personas) ? Object.entries(input.personas) : [];
      if (!entries.length) throw Error('En hoja.personas escribe la celda que tiene seleccionada cada persona, por ejemplo {Leo: C3}.');
      for (const [name, ref] of entries) {
        const cell = rows.flatMap(row => row.cells).find(item => item.ref === ref);
        if (!name.trim() || !cell || cell.persona) throw Error(`En hoja.personas.${name} escribe una celda visible que no tenga otra persona, por ejemplo {Leo: C3}.`);
        cell.persona = name;
        personas[name] = cell.ref;
      }
    }
    hoja = {columns: result.columns, rows, selection: result.selection, pestana: result.sheet, inmovilizadas: result.frozen,
      relleno, propuesta, tabla, lista, ...(ocultas.length ? {ocultas} : {}), ...(filtro.length ? {filtro: filtro as string[]} : {}),
      ...(dinamica ? {dinamica} : {}), ...(input.formato === undefined ? {} : {formato}), ...(input.letra === undefined ? {} : {letra}), ...dibujos, ...(minigraficos ? {minigraficos} : {}),
      ...(texto.length ? {texto: texto as string[]} : {}), ...(avisos.length ? {avisos: avisos as string[]} : {}), ...(flechas.length ? {flechas} : {}),
      ...(comentarios.length ? {comentarios: comentarios as string[]} : {}), ...(input.personas === undefined ? {} : {personas})};
  }
  const zonas = app.zonas.map(item => {
    const own = values.get(item.id);
    const tab = item.pestanas && hoja ? hoja.pestana : null;
    // Sin pestañas propias, la zona muestra la de la hoja dibujada.
    const fallback = item.seleccion && hoja ? (item.seleccion === 'activa' ? hoja.selection.split(':')[0] : hoja.selection) : item.contenido && hoja ? guardado(hoja.pestana, hoja.selection.split(':')[0], hoja.rows, raw.hoja, context)
      : tab && own === undefined ? [tab]
      : item.defecto === undefined ? null : value(item.defecto, item.id);
    if (tab && own !== undefined && ![own].flat().includes(tab)) {
      throw Error(`La hoja dibujada es «${tab}», pero no está en ${item.es}. Añádela a valores.${item.id}.`);
    }
    return {id: item.id, es: item.es, en: item.en, donde: item.donde, area: item.area, prefijo: item.prefijo ?? null,
      valor: own ?? fallback, propio: own !== undefined, resaltada: marked.has(item.id), cuadricula: Boolean(item.hoja), previa: Boolean(item.vista && vista), sinTipos: item.vista === 'sin-tipos', diagrama: Boolean(item.modelo && modelo), ...(item.grafico && grafica ? {grafico: true} : {}), ...(item.tarjeta ? {tarjeta: true} : {}), activa: tab,
      elegido: chosen.get(item.id) ?? null, ...(apagados.has(item.id) ? {apagados: apagados.get(item.id)} : {}), columna: Boolean(item.columna),
      boton: item.boton ?? null};
  });
  return {
    app: {id: app.id, nombre: app.nombre, acento: app.acento, columnas: app.columnas, plantilla: app.plantilla.map(row => `"${row.trim()}"`).join(' ')},
    zonas, hoja, ...(vista ? {vista} : {}), ...(modelo ? {modelo} : {}), ...(grafica ? {grafica} : {}), descripcion: raw.descripcion.trim(),
  };
}

// La celda activa muestra el resultado y la barra de fórmulas, lo que guarda. Un libro registrado sabe cuáles de sus celdas son fórmulas.
function guardado(pestana: string, active: string, rows: {cells: {ref: string; value: string}[]}[], input: unknown, {resources}: BlockContext) {
  const name = (input as {datos?: unknown}).datos;
  const book = typeof name === 'string' ? resources.get(name) as {name: string; formulas?: Record<string, string>}[] | undefined : undefined;
  return book?.find(sheet => sheet.name === pestana)?.formulas?.[active] ?? rows.flatMap(row => row.cells).find(cell => cell.ref === active)?.value ?? '';
}

// La ruta solo lee lo que escribió el autor y el nombre de las zonas resaltadas, no la apariencia por defecto.
// Al escribir la cinta entera para añadir una pestaña, las que ya dibujaba la aplicación siguen siendo apariencia, salvo la elegida o la zona resaltada.
export function lectura(datos: ReturnType<typeof validate>, ruta = false): string[] {
  const propios = (zone: (typeof datos.zonas)[number]) => {
    const fijos = ruta && !zone.resaltada && apps.get(datos.app.id)?.zonas.find(item => item.id === zone.id)?.defecto;
    return [zone.valor ?? ''].flat().filter(item => !Array.isArray(fijos) || item === zone.elegido || !fijos.includes(item));
  };
  return [datos.descripcion, ...datos.zonas.flatMap(zone => [
    ...(zone.resaltada ? [zone.es, zone.en, ...(zone.boton ? [zone.boton.es, zone.boton.en] : [])] : []), ...(zone.propio ? propios(zone) : []),
  ]), ...(datos.hoja ? [datos.hoja.pestana, datos.hoja.selection, ...datos.hoja.rows.flatMap(row => row.cells.map(cell => cell.value))] : []),
  ...(datos.vista ? [...datos.vista.columnas.map(column => column.nombre), ...datos.vista.filas.flatMap(row => row.map(cell => cell.valor))] : []),
  ...(datos.modelo ? datos.modelo.tablas.flatMap(table => [table.nombre, ...table.columnas]) : []), ...(datos.grafica ? leerGrafica(datos.grafica) : [])];
}

export const visual = true;
