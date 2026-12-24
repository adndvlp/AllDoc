import type {App} from './validate.ts';

type Punto = {tabla: string; columna: string};
export type Modelo = {
  tablas: {nombre: string; columnas: string[]}[];
  /** Cada relación va de la columna que puede repetirse (*) a la columna sin repetidos (1). */
  relaciones: {de: Punto; a: Punto}[];
};

const help = 'En modelo escribe {tablas: {tSales: [order_id, customer_id], tCustomers: [customer_id, name]}, relaciones: [[tSales.customer_id, tCustomers.customer_id]]}.';
const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;

/** Vista de diagrama: tablas con sus columnas y las líneas que las relacionan. Todas las líneas salen de una misma tabla. */
export function readModelo(input: unknown, app: App): Modelo {
  if (!app.zonas.some(zone => zone.modelo)) throw Error(`${app.nombre} no tiene diagrama. Quita modelo.`);
  const raw = input as Record<string, unknown>;
  if (!raw || typeof raw !== 'object' || Object.keys(raw).some(key => !['tablas', 'relaciones'].includes(key))) throw Error(help);
  if (!raw.tablas || typeof raw.tablas !== 'object' || Array.isArray(raw.tablas)) throw Error(help);
  const tablas = Object.entries(raw.tablas).map(([nombre, columnas]) => {
    if (!Array.isArray(columnas) || !columnas.length || columnas.length > 6 || !columnas.every(isText)) throw Error(`En modelo.tablas, escribe de una a seis columnas para «${nombre}».`);
    if (nombre.length > 16 || columnas.some(name => name.length > 16)) throw Error(`En modelo.tablas, usa nombres de 16 caracteres como mucho en «${nombre}».`);
    if (new Set(columnas).size !== columnas.length) throw Error(`En modelo.tablas, «${nombre}» repite una columna.`);
    return {nombre, columnas: columnas.map(String)};
  });
  if (!tablas.length || tablas.length > 5) throw Error('En modelo.tablas escribe de una a cinco tablas.');
  if (raw.relaciones !== undefined && !Array.isArray(raw.relaciones)) throw Error(help);
  const punto = (text: unknown): Punto => {
    const [tabla, columna, extra] = String(text).split('.');
    if (extra !== undefined || !tablas.find(item => item.nombre === tabla)?.columnas.includes(columna)) throw Error(`En modelo.relaciones, «${String(text)}» no es una columna de modelo.tablas.`);
    return {tabla, columna};
  };
  const relaciones = ((raw.relaciones ?? []) as unknown[]).map(pair => {
    if (!Array.isArray(pair) || pair.length !== 2) throw Error(help);
    return {de: punto(pair[0]), a: punto(pair[1])};
  });
  if (new Set(relaciones.map(item => item.de.tabla)).size > 1) throw Error('En modelo.relaciones, todas las relaciones salen de la misma tabla.');
  const targets = relaciones.map(item => item.a.tabla);
  if (new Set(targets).size !== targets.length || relaciones.some(item => item.a.tabla === item.de.tabla)) throw Error('En modelo.relaciones, cada tabla se relaciona una sola vez con la tabla central.');
  return {tablas, relaciones};
}

const ANCHO = 290, CAJA = 118, TITULO = 21, FILA = 17;
type Caja = {nombre: string; x: number; y: number; alto: number; columnas: {nombre: string; y: number; clave: boolean}[]};
type Linea = {trazo: string; varios: [number, number]; uno: [number, number]; flecha: string};
const alto = (columnas: readonly string[]) => TITULO + columnas.length * FILA + 4;

/** Coloca las tablas: con una sola al lado, la central va a la izquierda; con más, en el medio, y las demás en las esquinas. */
export function trazar({tablas, relaciones}: Modelo) {
  const centro = tablas.find(item => item.nombre === relaciones[0]?.de.tabla) ?? tablas[0];
  const orden = (nombre: string) => {
    const relation = relaciones.find(item => item.a.tabla === nombre);
    return relation ? centro.columnas.indexOf(relation.de.columna) : centro.columnas.length;
  };
  const otras = tablas.filter(item => item !== centro).sort((a, b) => orden(a.nombre) - orden(b.nombre));
  const clave = (tabla: string, columna: string) => relaciones.some(({de, a}) => [de, a].some(end => end.tabla === tabla && end.columna === columna));
  const caja = ({nombre, columnas}: Modelo['tablas'][number], x: number, y: number): Caja => ({nombre, x, y, alto: alto(columnas),
    columnas: columnas.map((name, i) => ({nombre: name, y: y + TITULO + i * FILA, clave: clave(nombre, name)}))});
  const lado = otras.length <= 1, cajas: Caja[] = [];
  const h = otras.map(item => alto(item.columnas));
  let total: number;
  if (lado) {
    total = Math.max(alto(centro.columnas), ...h);
    cajas.push(caja(centro, otras.length ? 1 : (ANCHO - CAJA) / 2, 1));
    otras.forEach(item => cajas.push(caja(item, ANCHO - CAJA - 1, 1)));
  } else {
    const arriba = Math.max(h[0], h[1]), abajo = Math.max(0, ...h.slice(2)), medio = alto(centro.columnas), hueco = 26;
    total = arriba + hueco + medio + (abajo && hueco + abajo);
    cajas.push(caja(centro, (ANCHO - CAJA) / 2, 1 + arriba + hueco));
    otras.forEach((item, i) => cajas.push(caja(item, i % 2 ? ANCHO - CAJA - 1 : 1, i < 2 ? 1 + arriba - h[i] : 1 + arriba + hueco + medio + hueco)));
  }
  const medio = (nombre: string, columna: string) => cajas.find(item => item.nombre === nombre)!.columnas.find(item => item.nombre === columna)!.y + FILA / 2;
  const lineas = relaciones.map(({de, a}): Linea => {
    const y1 = medio(de.tabla, de.columna), destino = cajas.find(item => item.nombre === a.tabla)!, desde = cajas[0];
    if (lado) {
      const x1 = desde.x + CAJA, x2 = destino.x, y2 = medio(a.tabla, a.columna), x = (x1 + x2) / 2, y = (y1 + y2) / 2, sube = Math.sign(y1 - y2);
      return {trazo: `M${x1} ${y1}H${x}V${y2}H${x2}`, varios: [x1 + 9, y1 - 4], uno: [x2 - 9, y2 - 4],
        flecha: Math.abs(y1 - y2) < 20 ? `M${x - 5} ${y1}l9 -5v10z` : `M${x} ${y + sube * 5}l-5 ${-sube * 9}h10z`};
    }
    const derecha = destino.x > desde.x, x1 = derecha ? desde.x + CAJA : desde.x, x = derecha ? ANCHO - 36 : 36;
    const sube = destino.y < desde.y, y2 = sube ? destino.y + destino.alto : destino.y, y = (y1 + y2) / 2;
    return {trazo: `M${x1} ${y1}H${x}V${y2}`, varios: [x1 + (derecha ? 9 : -9), y1 - 4], uno: [x + (derecha ? 9 : -9), sube ? y2 + 14 : y2 - 5],
      flecha: sube ? `M${x} ${y + 5}l-5 -9h10z` : `M${x} ${y - 5}l-5 9h10z`};
  });
  return {ancho: ANCHO, alto: total + 2, caja: CAJA, titulo: TITULO, fila: FILA, cajas, lineas};
}
