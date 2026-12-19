import type {BlockContext} from '../../authoring/contracts.ts';

type Source = {datos?: unknown; pestana?: unknown; etiqueta?: unknown; valor?: unknown; filtro?: unknown};
type BarChart = {titulo:string; tipo:'barras'; valores:[string,number][]; fuente?: Source};
type Book = readonly {name: string; rows: readonly (readonly string[])[]}[];

// Las cifras que no coinciden con su fuente incumplen la regla A7 de la auditoría.
const mismatch = (message: string) => Object.assign(Error(message), {rule: 'A7'});

// Con fuente, cada barra es la suma de la columna valor para su etiqueta en una pestaña registrada, tras aplicar el filtro.
function checkSource(raw: unknown, bars: {label: string; value: number}[], resources?: BlockContext['resources']) {
  const fuente = (raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}) as Source;
  const fields = ['datos', 'pestana', 'etiqueta', 'valor', 'filtro'];
  const filter = fuente.filtro ?? {};
  if (Object.keys(fuente).some(key => !fields.includes(key)) || !['datos', 'pestana', 'etiqueta', 'valor'].every(key => typeof fuente[key as keyof Source] === 'string')
      || typeof filter !== 'object' || Array.isArray(filter) || !Object.values(filter).every(value => typeof value === 'string' || Number.isFinite(value))) {
    throw mismatch('En fuente usa datos, pestana, etiqueta, valor y, si hace falta, filtro con columna: valor.');
  }
  const where = `${fuente.datos}/${fuente.pestana}`;
  const sheet = (resources?.get(fuente.datos as string) as Book | undefined)?.find(item => item.name === fuente.pestana);
  if (!sheet) throw mismatch(`La fuente ${where} no es un libro y una pestaña registrados.`);
  const [head = [], ...rows] = sheet.rows;
  const column = (name: string) => {
    if (!head.includes(name)) throw mismatch(`La columna «${name}» no está en ${where}. Usa ${head.join(', ')}.`);
    return head.indexOf(name);
  };
  const label = column(fuente.etiqueta as string), amount = column(fuente.valor as string);
  const conditions = Object.entries(filter).map(([name, value]) => [column(name), String(value)] as const);
  const condition = conditions.length ? ' (' + Object.entries(filter).map(([name, value]) => `${name} = ${value}`).join(', ') + ')' : '';
  const sums = new Map<string, number>();
  for (const row of rows) {
    if (!conditions.every(([i, value]) => row[i] === value)) continue;
    const number = Number(row[amount]);
    if (!row[amount]?.trim() || !Number.isFinite(number)) throw mismatch(`La columna «${fuente.valor}» de ${where} tiene un valor que no es un número: ${row[amount]}.`);
    sums.set(row[label], (sums.get(row[label]) ?? 0) + number);
  }
  for (const bar of bars) {
    const expected = sums.get(bar.label);
    if (expected === undefined) throw mismatch(`La barra «${bar.label}» no aparece en la columna ${fuente.etiqueta} de ${where}${condition}.`);
    if (Math.abs(expected - bar.value) > 1e-9) throw mismatch(`La barra «${bar.label}» vale ${bar.value}, pero la suma de ${fuente.valor} en ${where} es ${expected}${condition}.`);
  }
  const missing = [...sums.keys()].find(key => !bars.some(bar => bar.label === key));
  if (missing !== undefined) throw mismatch(`Falta la barra «${missing}»: aparece en la columna ${fuente.etiqueta} de ${where}${condition}.`);
}

export function validate(raw: BarChart, context?: BlockContext) {
  const keys = Object.keys(raw);
  if (raw.tipo !== 'barras' || typeof raw.titulo !== 'string' || !raw.titulo.trim()
      || !Array.isArray(raw.valores) || !raw.valores.length || keys.length !== (raw.fuente === undefined ? 3 : 4)
      || !['tipo', 'titulo', 'valores'].every(key => keys.includes(key))) {
    throw Error('Indica tipo: barras, un título, una lista de valores y, si las cifras salen de un libro, su fuente.');
  }
  const labels = new Set<string>();
  let max = 0;
  for (const row of raw.valores) {
    if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== 'string' ||
      !row[0].trim() || labels.has(row[0].trim()) || !Number.isFinite(row[1]) || row[1] < 0) {
      throw Error('Usa pares de etiqueta única e importe numérico igual o mayor que cero.');
    }
    labels.add(row[0].trim());
    max = Math.max(max,row[1]);
  }
  if (raw.fuente !== undefined) checkSource(raw.fuente, raw.valores.map(([label,value]) => ({label:label.trim(),value})), context?.resources);
  return {title:raw.titulo, bars:raw.valores.map(([label,value]) => ({label,value,percent:max ? value/max*100 : 0}))};
}

// Cuenta como apoyo visual en la auditoría (specs/contenido/07-didactica.md §6).
export const visual = true;
