import type {BlockContext} from '../../authoring/contracts.ts';
import {dibujar, intervalos, partes as nombres, resumir, type Grafico, type Serie} from './dibujo.ts';
import {comparar, leer, mismatch} from './fuente.ts';

type BarChart = {titulo:string; tipo:'barras'; valores:[string,number][]; fuente?: unknown};
type Raw = Record<string, unknown>;
type Bars = {title: string; bars: {label: string; value: number; percent: number}[]};

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const isMap = (value: unknown): value is Raw => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const isName = (value: unknown): value is string | number => isText(value) || Number.isFinite(value);

function pairs(valores: unknown): [string, number][] {
  if (!Array.isArray(valores) || !valores.length) throw Error('Escribe en valores una lista de pares [etiqueta, número].');
  const labels = new Set<string>();
  return valores.map(row => {
    if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== 'string' ||
      !row[0].trim() || labels.has(row[0].trim()) || !Number.isFinite(row[1]) || row[1] < 0) {
      throw Error('Usa pares de etiqueta única e importe numérico igual o mayor que cero.');
    }
    labels.add(row[0].trim());
    return [row[0].trim(), row[1]];
  });
}

// Barras horizontales sin ejes, iguales para cualquier herramienta (specs/contenido/04-visuales.md, D2).
function barras(raw: BarChart, context?: BlockContext): Bars {
  const keys = Object.keys(raw);
  if (typeof raw.titulo !== 'string' || !raw.titulo.trim()
      || !Array.isArray(raw.valores) || !raw.valores.length || keys.length !== (raw.fuente === undefined ? 3 : 4)
      || !['tipo', 'titulo', 'valores'].every(key => keys.includes(key))) {
    throw Error('Indica tipo: barras, un título, una lista de valores y, si las cifras salen de un libro, su fuente.');
  }
  const bars = pairs(raw.valores);
  if (raw.fuente !== undefined) sumas('barra', bars.map(([label, value]) => [label, [value]] as const), raw.fuente, context);
  const max = Math.max(...bars.map(([, value]) => value));
  return {title:raw.titulo, bars:raw.valores.map(([label,value]) => ({label,value,percent:max ? value/max*100 : 0}))};
}

// Con fuente, cada número dibujado es la suma de su columna para su etiqueta en una pestaña registrada, tras aplicar el filtro.
function sumas(parte: string, dibujo: readonly (readonly [string, readonly (number | null)[]])[], fuente: unknown, context?: BlockContext, series?: readonly string[]) {
  const read = leer(fuente, ['etiqueta'], ['valor'], context?.resources);
  const {etiqueta, valor} = fuente as {etiqueta: string; valor: string | string[]};
  const columns = [valor].flat();
  if (series && Array.isArray(valor) && series.join('|') !== columns.join('|')) throw mismatch(`Escribe en fuente.valor las series del gráfico, en el mismo orden: ${series.join(', ')}.`);
  comparar(parte, dibujo, columns, etiqueta, read);
}

const comunes = ['tipo', 'titulo', 'descripcion', 'ejes', 'minimo', 'etiquetas', 'partes', 'botones', 'fuente'];
const propios: Readonly<Record<Grafico['tipo'], readonly string[]>> = {
  columnas: ['categorias', 'series', 'horizontal', 'porcentaje'],
  lineas: ['categorias', 'series', 'porcentaje'],
  dispersion: ['puntos', 'tendencia'],
  circular: ['valores'],
  anillo: ['valores'],
  combinado: ['categorias', 'columnas', 'linea', 'secundario', 'porcentaje'],
  histograma: ['datos', 'ancho'],
  pareto: ['valores'],
  caja: ['datos'],
  cascada: ['pasos'],
};

function flag(raw: Raw, key: string) {
  if (raw[key] !== undefined && typeof raw[key] !== 'boolean') throw Error(`En ${key} escribe true o false.`);
  return raw[key] === true;
}
function categorias(raw: Raw) {
  const list = raw.categorias;
  if (!Array.isArray(list) || !list.length || list.length > 12 || !list.every(isName) || new Set(list).size !== list.length) {
    throw Error('Escribe en categorias entre 1 y 12 nombres distintos.');
  }
  return list.map(String);
}
/** Un mapa de nombre de serie a sus números, uno por categoría. `null` deja un hueco. */
function series(value: unknown, field: string, size: number, limit: number, gaps = false): Serie[] {
  const entries = isMap(value) ? Object.entries(value) : [];
  if (!entries.length || entries.length > limit) throw Error(`Escribe en ${field} ${limit === 1 ? 'una serie' : `entre 1 y ${limit} series`} con su nombre y sus números.`);
  return entries.map(([nombre, valores]) => {
    if (!Array.isArray(valores) || valores.length !== size || !valores.every(n => Number.isFinite(n) || gaps && n === null)) {
      throw Error(`La serie «${nombre}» necesita ${size} números, uno por categoría.`);
    }
    if (valores.every(n => n === null)) throw Error(`La serie «${nombre}» no tiene ningún número.`);
    return {nombre, valores};
  });
}
function numbers(value: unknown, minimum: number): number[] {
  if (!Array.isArray(value) || value.length < minimum || value.length > 40 || !value.every(Number.isFinite)) throw Error(`Escribe en datos una lista de ${minimum} a 40 números.`);
  return value;
}
// Los números de una lista deben ser los de su columna, en el mismo orden.
function lista(datos: readonly number[], fuente: unknown, context?: BlockContext) {
  const {donde, condicion, filas} = leer(fuente, [], ['valor'], context?.resources);
  const expected = filas.map(row => row.numeros[0]);
  if (expected.join() !== datos.join()) throw mismatch(`La columna ${(fuente as Raw).valor} de ${donde}${condicion} contiene ${expected.join(', ')}. Copia esos números en datos.`);
}

function figura(raw: Raw, context?: BlockContext): Grafico {
  const tipo = raw.tipo as Grafico['tipo'], own = propios[tipo];
  const extra = Object.keys(raw).find(key => ![...comunes, ...own].includes(key));
  if (extra) throw Error(`Un gráfico de tipo ${tipo} no admite el campo «${extra}». Usa ${[...comunes, ...own].join(', ')}.`);
  if (!isText(raw.titulo) || !isText(raw.descripcion)) throw Error('Escribe titulo, que se ve encima del gráfico, y descripcion, para quien no lo ve.');
  const ejes = (raw.ejes ?? {}) as Raw;
  if (!isMap(ejes) || Object.entries(ejes).some(([key, value]) => !['horizontal', 'vertical', 'secundario'].includes(key) || !isText(value))) {
    throw Error('Escribe en ejes el título del eje horizontal, vertical o secundario.');
  }
  if (raw.minimo !== undefined && !Number.isFinite(raw.minimo)) throw Error('En minimo escribe el primer número del eje, por ejemplo 90.');
  const round = tipo === 'circular' || tipo === 'anillo';
  const labels = raw.etiquetas === undefined || raw.etiquetas === false ? [] : raw.etiquetas === true ? ['valor'] : [raw.etiquetas].flat();
  const allowed = round ? ['nombre', 'valor', 'porcentaje'] : ['valor'];
  if (labels.some(item => !allowed.includes(item as string)) || new Set(labels).size !== labels.length) throw Error(`En etiquetas de un gráfico ${tipo} usa ${allowed.join(', ')}.`);
  const parts = [raw.partes ?? []].flat(), buttons = [raw.botones ?? []].flat();
  const unknown = parts.find(part => !Object.hasOwn(nombres, String(part)));
  if (unknown !== undefined || new Set(parts).size !== parts.length) throw Error(`Parte «${String(unknown ?? parts[0])}» desconocida o repetida. Usa ${Object.keys(nombres).join(', ')}.`);
  if (!buttons.every(isText)) throw Error('Escribe en botones los rótulos de los botones de campo del gráfico dinámico.');
  const base = {titulo: raw.titulo.trim(), descripcion: raw.descripcion.trim(), ejes: ejes as Grafico['ejes'],
    ...(raw.minimo === undefined ? {} : {minimo: raw.minimo as number}), etiquetas: labels as string[], partes: parts as string[], botones: buttons as string[]};
  const source = raw.fuente;
  const table = (names: readonly string[], list: readonly Serie[]) => {
    if (source !== undefined) sumas('categoría', names.map((name, i) => [name, list.map(serie => serie.valores[i])] as const), source, context, list.map(serie => serie.nombre));
  };
  switch (tipo) {
    case 'columnas': case 'lineas': {
      const names = categorias(raw), list = series(raw.series, 'series', names.length, 3, tipo === 'lineas');
      table(names, list);
      return tipo === 'lineas' ? {...base, tipo, categorias: names, series: list, porcentaje: flag(raw, 'porcentaje')}
        : {...base, tipo, categorias: names, series: list, horizontal: flag(raw, 'horizontal'), porcentaje: flag(raw, 'porcentaje')};
    }
    case 'combinado': {
      const names = categorias(raw);
      const list = [...series(raw.columnas, 'columnas', names.length, 1), ...series(raw.linea, 'linea', names.length, 1)];
      if (source !== undefined) throw Error('Un gráfico combinado no admite fuente: su línea suele ser un cálculo.');
      return {...base, tipo, categorias: names, series: list, secundario: flag(raw, 'secundario'), porcentaje: flag(raw, 'porcentaje')};
    }
    case 'circular': case 'anillo': case 'pareto': {
      const values = pairs(raw.valores), total = values.reduce((sum, [, n]) => sum + n, 0);
      if (!total || values.length > (tipo === 'pareto' ? 8 : 5)) throw Error(`Un gráfico ${tipo} necesita un total mayor que cero y como mucho ${tipo === 'pareto' ? 8 : 5} valores.`);
      if (source !== undefined) sumas('categoría', values.map(([name, n]) => [name, [n]] as const), source, context);
      const list = tipo === 'pareto' ? [...values].sort((a, b) => b[1] - a[1]) : values;
      let run = 0;
      return {...base, tipo, categorias: list.map(([name]) => name), series: [{nombre: 'Valor', valores: list.map(([, n]) => n)},
        ...(tipo === 'pareto' ? [{nombre: 'Porcentaje acumulado', valores: list.map(([, n]) => (run += n) / total)}] : [])]} as Grafico;
    }
    case 'dispersion': {
      const points = raw.puntos;
      if (!Array.isArray(points) || points.length < 2 || points.length > 40 || !points.every(point => Array.isArray(point) && point.length === 2 && point.every(Number.isFinite))) {
        throw Error('Escribe en puntos de 2 a 40 pares [x, y] de números.');
      }
      if (source !== undefined) {
        const {donde, condicion, filas} = leer(source, [], ['x', 'y'], context?.resources);
        const expected = filas.map(row => row.numeros);
        if (JSON.stringify(expected) !== JSON.stringify(points)) throw mismatch(`Los pares de ${donde}${condicion} son ${JSON.stringify(expected)}. Cópialos en puntos.`);
      }
      if (raw.tendencia === true && new Set(points.map(point => point[0])).size < 2) throw Error('Una línea de tendencia necesita al menos dos valores distintos de x.');
      return {...base, tipo, puntos: points as [number, number][], tendencia: flag(raw, 'tendencia')};
    }
    case 'histograma': {
      const data = numbers(raw.datos, 2);
      if (!Number.isFinite(raw.ancho) || (raw.ancho as number) <= 0) throw Error('En ancho escribe cuánto mide cada intervalo, por ejemplo 200.');
      if (source !== undefined) lista(data, source, context);
      const bins = intervalos(data, raw.ancho as number);
      return {...base, tipo, categorias: bins.map(bin => bin.rotulo), series: [{nombre: 'Cuenta', valores: bins.map(bin => bin.cuenta)}]};
    }
    case 'caja': {
      const lists = Object.entries(isMap(raw.datos) ? raw.datos : {}).map(([name, list]) => [name, numbers(list, 4)] as const);
      if (!lists.length || lists.length > 4) throw Error('Escribe en datos entre 1 y 4 listas de números, cada una con su nombre.');
      if (source !== undefined) {
        if (lists.length > 1) throw Error('Con fuente, un gráfico de caja dibuja una sola lista.');
        lista(lists[0][1], source, context);
      }
      return {...base, tipo, categorias: lists.map(([name]) => name), cajas: lists.map(([, list]) => resumir(list))};
    }
    case 'cascada': {
      const steps = raw.pasos;
      if (source !== undefined) throw Error('Un gráfico de cascada no admite fuente.');
      if (!Array.isArray(steps) || steps.length < 2 || steps.length > 8 || !steps.every(step => Array.isArray(step) && [2, 3].includes(step.length)
        && isText(step[0]) && Number.isFinite(step[1]) && (step.length === 2 || step[2] === 'total')) || new Set(steps.map(step => step[0])).size !== steps.length) {
        throw Error('Escribe en pasos de 2 a 8 pasos [nombre, número], con total al final de los que empiezan en cero: [Feb, 700, total].');
      }
      return {...base, tipo, pasos: steps.map(([nombre, valor, total]) => ({nombre, valor, total: total === 'total'}))};
    }
  }
}

export function validate(raw: BarChart | Raw, context?: BlockContext): Bars | Grafico {
  if (raw.tipo === 'barras') return barras(raw as BarChart, context);
  if (typeof raw.tipo !== 'string' || !Object.hasOwn(propios, raw.tipo)) throw Error(`Tipo de gráfico «${String(raw.tipo)}» desconocido. Usa barras, ${Object.keys(propios).join(', ')}.`);
  const grafico = figura(raw as Raw, context);
  const {marcas, alto} = dibujar(grafico);
  // Cada parte numerada debe existir en el gráfico y no tapar a otra.
  const marks = marcas.flatMap(mark => mark.k === 'numero' ? [mark] : []);
  const html = ['titulo', 'leyenda'];
  const missing = grafico.partes.find((part, i) => !html.includes(part) && !marks.some(mark => mark.n === i + 1));
  if (missing) throw Error(`Este gráfico no tiene «${nombres[missing][0]}». Quítala de partes.`);
  if (grafico.partes.includes('leyenda') && !dibujar(grafico).leyenda.length) throw Error('Este gráfico no tiene leyenda. Quítala de partes.');
  if (marks.some((a, i) => a.x < 9 || a.y < 9 || a.y > alto - 9 || marks.some((b, j) => j > i && Math.hypot(a.x - b.x, a.y - b.y) < 18))) {
    throw Error('Dos números de partes se pisan o se salen del gráfico. Numera menos partes o usa otros datos.');
  }
  return grafico;
}

// La auditoría y la ruta leen lo que escribió el autor y el nombre de las partes numeradas.
export function lectura(datos: Bars | Grafico): string[] {
  if ('bars' in datos) return [datos.title, ...datos.bars.map(bar => bar.label)];
  return [datos.titulo, datos.descripcion, ...Object.values(datos.ejes), ...datos.botones, ...datos.partes.flatMap(part => nombres[part]),
    ...('pasos' in datos ? datos.pasos.map(step => step.nombre) : 'categorias' in datos ? datos.categorias : []),
    ...(datos.tipo === 'columnas' || datos.tipo === 'lineas' || datos.tipo === 'combinado' ? datos.series.map(serie => serie.nombre) : [])];
}

// Cuenta como apoyo visual en la auditoría (specs/contenido/07-didactica.md §6).
export const visual = true;
