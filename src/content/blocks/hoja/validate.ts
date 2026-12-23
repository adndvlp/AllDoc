import type {BlockContext} from '../../authoring/contracts.ts';

type Sheet = {name: string; rows: readonly (readonly string[])[]};
type Options = {
  datos: string | (string | number)[][];
  pestana: string; mostrar: string; seleccionar: string; descripcion: string;
  /** Filas superiores que siguen a la vista aunque la hoja se desplace, como con Inmovilizar paneles. */
  inmovilizar?: number;
  /** Celda donde empiezan las filas de datos, como A101, para no escribir las filas vacías de encima. */
  desde?: string;
};

function column(letters: string) {
  return [...letters].reduce((n,c) => n*26+c.charCodeAt(0)-64,0);
}

function source({datos,pestana,desde}: Options, resources: BlockContext['resources']) {
  if (typeof datos === 'string') {
    if (desde !== undefined) throw Error('Con un libro registrado los datos ya empiezan en A1: quita desde.');
    const book = resources.get(datos) as readonly Sheet[] | undefined;
    if (!book) throw Error('Libro desconocido: ' + datos);
    const sheet = book.find(row => row.name === pestana);
    if (!sheet) throw Error('Pestaña desconocida: ' + pestana);
    return {rows:sheet.rows, firstRow:1, firstColumn:1};
  }
  if (!Array.isArray(datos) || !datos.length || !datos.every(row =>
    Array.isArray(row) && row.length > 0 && row.length === datos[0].length &&
    row.every(value => typeof value === 'string' || Number.isFinite(value)))) {
    throw Error('En datos usa un libro registrado o filas del mismo ancho con texto y números.');
  }
  const origin = desde === undefined ? 'A1' : desde;
  const match = typeof origin === 'string' && /^([A-Z]+)([1-9]\d*)$/.exec(origin);
  if (!match || !Number.isSafeInteger(column(match[1])) || !Number.isSafeInteger(Number(match[2]))) {
    throw Error('En desde escribe la celda donde empiezan los datos, por ejemplo A101.');
  }
  // Solo se materializa la ventana visible, incluso cuando los datos empiezan muy lejos de A1.
  return {rows:datos, firstRow:Number(match[2]), firstColumn:column(match[1])};
}

function range(value: string) {
  const match = /^([A-Z]+)([1-9]\d*):([A-Z]+)([1-9]\d*)$/.exec(value);
  if (!match) throw Error('Usa dos referencias de celda, por ejemplo H1:I9.');
  const rect = {left:column(match[1]), top:Number(match[2]), right:column(match[3]), bottom:Number(match[4])};
  if (rect.left > rect.right || rect.top > rect.bottom) throw Error('Escribe el rango desde la esquina superior izquierda.');
  return rect;
}

function letters(n: number) {
  let name = '';
  while (n > 0) {
    n--;
    name = String.fromCharCode(65 + n%26) + name;
    n = Math.floor(n/26);
  }
  return name;
}

export function validate(raw: Options, {resources}: BlockContext, limit?: {columns:number; rows:number}) {
  const keys = ['pestana','mostrar','seleccionar','descripcion'] as const;
  const extra = Object.keys(raw).filter(key => !['datos','inmovilizar','desde'].includes(key) && !(keys as readonly string[]).includes(key));
  if (!Object.hasOwn(raw,'datos') || extra.length || keys.some(k => typeof raw[k] !== 'string' || !raw[k].trim())) {
    throw Error('Completa los campos datos, ' + keys.join(', ') + ' y, si quieres, inmovilizar y desde.');
  }
  const frozen = raw.inmovilizar ?? 0;
  if (!Number.isInteger(frozen) || frozen < 0) throw Error('En inmovilizar escribe cuántas filas superiores quedan fijas, por ejemplo 1.');
  const sheet = source(raw,resources);
  const view = range(raw.mostrar);
  // Una sola celda se puede escribir sin rango, como B3, y así se muestra.
  const single = /^[A-Z]+[1-9]\d*$/.test(raw.seleccionar);
  const selection = range(single ? raw.seleccionar + ':' + raw.seleccionar : raw.seleccionar);
  if (view.bottom - sheet.firstRow >= sheet.rows.length || view.right - sheet.firstColumn >= (sheet.rows[0]?.length ?? 0)) {
    throw Error('La ventana excede los datos de la hoja.');
  }
  if (selection.top < view.top || selection.left < view.left || selection.bottom > view.bottom || selection.right > view.right) {
    throw Error('Incluye la selección completa en el rango que se muestra.');
  }
  if (frozen && view.top <= frozen) throw Error(`Con inmovilizar: ${frozen}, empieza mostrar después de la fila ${frozen}: esas filas se dibujan solas encima.`);
  if (limit && (view.right - view.left + 1 > limit.columns || frozen + view.bottom - view.top + 1 > limit.rows)) {
    throw Error(`Muestra en la maqueta como mucho ${limit.columns} columnas y ${limit.rows} filas.`);
  }
  const columns = Array.from({length:view.right-view.left+1},(_,i) => letters(view.left+i));
  // Las filas inmovilizadas se dibujan primero; después, la parte desplazada de la hoja.
  const numbers = [...Array.from({length:frozen},(_,i) => i+1), ...Array.from({length:view.bottom-view.top+1},(_,i) => view.top+i)];
  const rows = numbers.map(number => {
    const values = sheet.rows[number - sheet.firstRow];
    const cells = columns.map((name,j) => {
      const column = view.left+j;
      const selected = number >= selection.top && number <= selection.bottom &&
        column >= selection.left && column <= selection.right;
      return {ref:name+number, value:String(values?.[column - sheet.firstColumn] ?? ''), selected};
    });
    return {number,cells,fija:number <= frozen};
  });
  const [from, to] = (single ? raw.seleccionar + ':' + raw.seleccionar : raw.seleccionar).split(':');
  return {columns,rows,frozen,selection:from === to ? from : raw.seleccionar,sheet:raw.pestana,description:raw.descripcion,
    count:(selection.bottom-selection.top+1)*(selection.right-selection.left+1)};
}

// Cuenta como apoyo visual en la auditoría (specs/contenido/07-didactica.md §6).
export const visual = true;

// La ruta lee de la hoja lo que el lector ve como contenido: pestaña, selección, valores y descripción.
export function lectura(datos: ReturnType<typeof validate>): string[] {
  return [datos.sheet, datos.selection, datos.description, ...datos.rows.flatMap(row => row.cells.map(cell => cell.value))];
}
