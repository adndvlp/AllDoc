import type {BlockContext} from '../../authoring/contracts.ts';
import {rustEdition} from '../../rust/curriculum.ts';
import {validate as terminal} from '../terminal/validate.ts';
import {validate as datos} from '../datos/validate.ts';

/**
 * Receta de una ficha especializada (G7). El código, los archivos, las órdenes y la salida esperada
 * siguen en su fuente (specs/<lenguaje>.md o el curso SQL) con sus pruebas. La capa didáctica la cita por su clave.
 */
type Raw = {clave?: unknown};
type CourseExample = {id: string; title: string; code: string; language?: string; filename?: string; commands?: string;
  resultKind?: string; textOutput: string; external?: boolean; expected?: unknown; files?: readonly unknown[]; practiceCode?: string};
type SqlExample = {id: string; title: string; code: string; output: {columns: string[]; rows: string[][]}};
export type Recipes = {
  /** Archivo fuente, para los mensajes: specs/java.md o src/content/notes/sql/select.ts. */
  fuente: string;
  tipo: 'curso' | 'sql';
  /** Carpeta del curso: java, rust, asm… o sql. */
  herramienta: string;
  concepto: string;
  ejemplos: ReadonlyMap<string, CourseExample | SqlExample>;
  /** En SQL, el concepto completo: la vista resuelve con él cada uno de los seis dialectos. */
  sql?: unknown;
};

export function validate(raw: Raw, context?: BlockContext) {
  const extra = Object.keys(raw).find(key => key !== 'clave');
  if (extra) throw Error(`El campo «${extra}» no existe. Usa solo clave.`);
  const recipes = context?.resources.get('receta') as Recipes | undefined;
  if (!recipes) throw Error('Usa receta solo en la capa didáctica de una ficha especializada.');
  if (!context?.example) throw Error('Escribe la receta en el contenido de un ejemplo, antes de ### Resultado.');
  const key = context.example.slice(context.example.lastIndexOf('/') + 1);
  if (typeof raw.clave !== 'string' || !recipes.ejemplos.has(raw.clave)) {
    throw Error(`Escribe en clave una receta de ${recipes.fuente}: ${[...recipes.ejemplos.keys()].join(', ')}.`);
  }
  if (raw.clave !== key) throw Error(`La receta «${raw.clave}» va en ## Ejemplo [${raw.clave}]. Este ejemplo es [${key}].`);
  const example = recipes.ejemplos.get(key)!;
  if (recipes.tipo === 'sql') {
    return {fuente: 'sql' as const, clave: key, ejemplo: example.id, concepto: recipes.sql};
  }
  return {fuente: 'curso' as const, clave: key, herramienta: recipes.herramienta, concepto: recipes.concepto, ejemplo: example as CourseExample};
}

export const visual = false;

// Órdenes que se escriben en la terminal. Una línea con sangría continúa la orden anterior.
function commands(tool: string, example: CourseExample) {
  let text = example.commands;
  if (tool === 'rust' && !text) {
    // Igual que RustExampleCode: rustc compila main.rs y, salvo en un error de compilación, se ejecuta.
    const compile = `rustc ${example.resultKind === 'prueba' ? '--test ' : ''}--edition=${rustEdition} main.rs -o ejemplo`;
    text = example.resultKind === 'error-compilacion' ? compile : compile + '\n./ejemplo';
  }
  const lines: string[] = [];
  for (const line of (text ?? '').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (/^\s/.test(line) && lines.length) lines[lines.length - 1] += ' ' + line.trim();
    else lines.push(line.trim());
  }
  return lines;
}

const limit = 40;

/** Bloque que la capa añade al principio de ### Resultado: lo que muestra la terminal o la tabla de SQLite. */
export function outcome(receta: ReturnType<typeof validate>, context: BlockContext) {
  if (receta.fuente === 'sql') {
    const example = (context.resources.get('receta') as Recipes).ejemplos.get(receta.clave) as SqlExample;
    const {columns, rows} = example.output;
    if (!columns.length) return undefined;
    const shown = rows.slice(0, 20);
    const more = rows.length > shown.length ? ` Se ven las ${shown.length} primeras de ${rows.length} filas.` : '';
    return {tipo: 'datos', datos: datos({
      tablas: [{nombre: 'Resultado en SQLite', columnas: columns, filas: shown}],
      descripcion: `La consulta devuelve ${rows.length === 1 ? 'una fila' : rows.length + ' filas'} con las columnas ${columns.join(', ')}.${more}`,
    }, context)};
  }
  const {ejemplo, herramienta} = receta;
  const written = commands(herramienta, ejemplo);
  const verbatim = typeof ejemplo.expected === 'object' && ejemplo.expected !== null && 'stdout' in ejemplo.expected;
  const output = ejemplo.textOutput.replace(/\n$/, '').split('\n');
  const room = Math.max(1, limit - written.length);
  const shown = output.length > room ? [...output.slice(0, room - 1), '…'] : output;
  const lineas = [...written.map(escribe => ({escribe})), ...shown.map(muestra => ({muestra}))];
  if (!lineas.length) return undefined;
  const said = written.length ? `Escribes ${written.length === 1 ? 'la orden' : 'las órdenes'} ${written.join(' y ')}. ` : '';
  const shows = verbatim ? `La terminal muestra: ${output.join(' / ') || 'nada'}.` : `La terminal resume el resultado: ${output.join(' / ')}.`;
  return {tipo: 'terminal', datos: terminal({lineas, descripcion: said + shows})};
}
