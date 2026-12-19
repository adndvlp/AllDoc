type Raw = {casillas?: unknown; desde?: unknown; grupos?: unknown; resaltar?: unknown; fuera?: unknown; descripcion?: unknown};

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const integers = (value: unknown, field: string): number[] => {
  const list = value === undefined ? [] : [value].flat();
  if (!list.every(Number.isSafeInteger) || new Set(list).size !== list.length) throw Error(`Escribe en ${field} posiciones enteras sin repetir.`);
  return list as number[];
};

export function validate(raw: Raw) {
  const fields = ['casillas', 'desde', 'grupos', 'resaltar', 'fuera', 'descripcion'];
  const extra = Object.keys(raw).find(key => !fields.includes(key));
  if (extra) throw Error(`El campo «${extra}» no existe. Usa ${fields.join(', ')}.`);
  if (!isText(raw.descripcion)) throw Error('Escribe en descripcion lo que muestran las casillas para quien no las ve.');
  const values = raw.casillas;
  if (!Array.isArray(values) || !values.length || values.length > 24 || !values.every(item => typeof item === 'string' || Number.isFinite(item))) {
    throw Error('Escribe en casillas entre 1 y 24 valores de texto o número.');
  }
  const start = raw.desde ?? 0;
  if (!Number.isSafeInteger(start)) throw Error('Usa un entero en desde: es el índice de la primera casilla.');
  const first = start as number, last = first + values.length - 1;
  // Las posiciones sin casilla muestran, por ejemplo, el índice que queda justo después del final.
  const outside = integers(raw.fuera, 'fuera').sort((a, b) => a - b);
  for (const index of outside) if (index >= first && index <= last) throw Error(`La posición ${index} ya tiene casilla. En fuera indica posiciones sin casilla.`);
  const indices = [...outside.filter(index => index < first), ...values.map((_, i) => first + i), ...outside.filter(index => index > last)];
  if (indices.some((index, i) => i && index !== indices[i - 1] + 1)) throw Error('Las posiciones sin casilla van justo antes o después de las casillas.');
  const low = indices[0], high = indices.at(-1)!;
  const marked = new Set(integers(raw.resaltar, 'resaltar'));
  for (const index of marked) if (index < low || index > high) throw Error(`La posición ${index} no existe en la maqueta. Usa una posición de ${low} a ${high}.`);
  const list = raw.grupos ?? [];
  if (!Array.isArray(list)) throw Error('Escribe en grupos una lista con nombre, desde y hasta.');
  const taken = new Set<number>();
  const grupos = list.map((item: Record<string, unknown>) => {
    const name = isText(item?.nombre) ? item.nombre.trim() : '';
    if (!name || !Number.isSafeInteger(item.desde) || !Number.isSafeInteger(item.hasta)) throw Error('Cada grupo necesita nombre, desde y hasta.');
    const from = item.desde as number, to = item.hasta as number;
    if (from > to || from < first || to > last) throw Error(`El grupo «${name}» debe quedar entre las posiciones ${first} a ${last}, de menor a mayor.`);
    for (let index = from; index <= to; index++) {
      if (taken.has(index)) throw Error(`El grupo «${name}» se solapa con otro en la posición ${index}.`);
      taken.add(index);
    }
    return {nombre: name, desde: from, hasta: to, columna: from - low + 1, ancho: to - from + 1};
  });
  const casillas = indices.map(index => {
    const exists = index >= first && index <= last;
    return {indice: index, valor: exists ? String(values[index - first]) : '', existe: exists, resaltada: marked.has(index),
      grupo: grupos.find(group => index >= group.desde && index <= group.hasta)?.nombre ?? null};
  });
  return {casillas, grupos, descripcion: raw.descripcion.trim()};
}

export const visual = true;
