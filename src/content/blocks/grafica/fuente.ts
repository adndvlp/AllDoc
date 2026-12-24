import type {BlockContext} from '../../authoring/contracts.ts';

type Book = readonly {name: string; rows: readonly (readonly string[])[]}[];
/** Filas de una pestaña registrada, ya filtradas, con el nombre de la pestaña y del filtro para los mensajes. */
export type Filas = {donde: string; condicion: string; filas: {textos: string[]; numeros: number[]}[]};

// Las cifras que no coinciden con su fuente incumplen la regla A7 de la auditoría.
export const mismatch = (message: string) => Object.assign(Error(message), {rule: 'A7'});

/**
 * Lee de una pestaña registrada las columnas que nombra `fuente`, tras aplicar su filtro.
 * `textos` y `numeros` son los campos de `fuente` que guardan el nombre de cada columna; un campo de números admite una lista.
 */
export function leer(raw: unknown, textos: string[], numeros: string[], resources?: BlockContext['resources']): Filas {
  const fuente = (raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}) as Record<string, unknown>;
  const fields = ['datos', 'pestana', ...textos, ...numeros];
  const filter = (fuente.filtro ?? {}) as Record<string, unknown>;
  const named = (value: unknown) => typeof value === 'string' || Array.isArray(value) && value.length > 0 && value.every(item => typeof item === 'string');
  if (Object.keys(fuente).some(key => ![...fields, 'filtro'].includes(key))
      || !['datos', 'pestana', ...textos].every(key => typeof fuente[key] === 'string') || !numeros.every(key => named(fuente[key]))
      || typeof filter !== 'object' || Array.isArray(filter) || !Object.values(filter).every(value => typeof value === 'string' || Number.isFinite(value))) {
    throw mismatch(`En fuente usa ${fields.join(', ')} y, si hace falta, filtro con columna: valor.`);
  }
  const donde = `${fuente.datos}/${fuente.pestana}`;
  const sheet = (resources?.get(fuente.datos as string) as Book | undefined)?.find(item => item.name === fuente.pestana);
  if (!sheet) throw mismatch(`La fuente ${donde} no es un libro y una pestaña registrados.`);
  const [head = [], ...rows] = sheet.rows;
  const column = (name: string) => {
    if (!head.includes(name)) throw mismatch(`La columna «${name}» no está en ${donde}. Usa ${head.join(', ')}.`);
    return head.indexOf(name);
  };
  const labels = textos.map(key => column(fuente[key] as string));
  const names = numeros.flatMap(key => [fuente[key]].flat() as string[]);
  const amounts = names.map(column);
  const conditions = Object.entries(filter).map(([name, value]) => [column(name), String(value)] as const);
  const condicion = conditions.length ? ' (' + Object.entries(filter).map(([name, value]) => `${name} = ${value}`).join(', ') + ')' : '';
  const filas = rows.filter(row => conditions.every(([i, value]) => row[i] === value)).map(row => ({
    textos: labels.map(i => row[i]),
    numeros: amounts.map((i, j) => {
      const number = Number(row[i]);
      if (!row[i]?.trim() || !Number.isFinite(number)) throw mismatch(`La columna «${names[j]}» de ${donde} tiene un valor que no es un número: ${row[i]}.`);
      return number;
    }),
  }));
  return {donde, condicion, filas};
}

/** Comprueba que cada etiqueta dibujada vale la suma de su columna y que no falta ninguna. `parte` nombra lo que se dibuja. */
export function comparar(parte: string, dibujo: readonly (readonly [string, readonly (number | null)[]])[], columnas: readonly string[], etiqueta: string,
  {donde, condicion, filas}: Filas) {
  const sums = new Map<string, number[]>();
  for (const {textos: [label], numeros} of filas) sums.set(label, numeros.map((n, i) => n + (sums.get(label)?.[i] ?? 0)));
  for (const [label, numbers] of dibujo) {
    const expected = sums.get(label);
    if (expected === undefined) throw mismatch(`La ${parte} «${label}» no aparece en la columna ${etiqueta} de ${donde}${condicion}.`);
    numbers.forEach((value, i) => {
      if (value === null || Math.abs(expected[i] - value) > 1e-9) {
        throw mismatch(`La ${parte} «${label}» vale ${value}, pero la suma de ${columnas[i]} en ${donde} es ${expected[i]}${condicion}.`);
      }
    });
  }
  const missing = [...sums.keys()].find(key => !dibujo.some(([label]) => label === key));
  if (missing !== undefined) throw mismatch(`Falta la ${parte} «${missing}»: aparece en la columna ${etiqueta} de ${donde}${condicion}.`);
}
