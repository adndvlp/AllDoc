type Raw = {indicador?: unknown; lineas?: unknown; descripcion?: unknown};

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;

export function validate(raw: Raw) {
  const extra = Object.keys(raw).find(key => !['indicador', 'lineas', 'descripcion'].includes(key));
  if (extra) throw Error(`El campo «${extra}» no existe. Usa indicador, lineas y descripcion.`);
  if (!isText(raw.descripcion)) throw Error('Escribe en descripcion qué ocurre en la terminal para quien no la ve.');
  const prompt = raw.indicador ?? '$';
  if (!isText(prompt) || prompt.length > 16) throw Error('Escribe en indicador el símbolo de la terminal, por ejemplo $ o C:\\>.');
  const list = raw.lineas;
  if (!Array.isArray(list) || !list.length || list.length > 40) throw Error('Añade entre 1 y 40 líneas con escribe o muestra.');
  const lineas = list.map((item, i) => {
    const keys = item && typeof item === 'object' && !Array.isArray(item) ? Object.keys(item) : [];
    const kind = keys[0];
    const text = keys.length === 1 && (kind === 'escribe' || kind === 'muestra') ? (item as Record<string, unknown>)[kind] : undefined;
    if (typeof text !== 'string' && typeof text !== 'number') {
      throw Error(`La línea ${i + 1} debe indicar escribe o muestra, solo uno, seguido de su texto.`);
    }
    if (kind === 'escribe' && !String(text).trim()) throw Error(`La línea ${i + 1} escribe una orden vacía.`);
    return {tipo: kind as 'escribe' | 'muestra', texto: String(text)};
  });
  return {indicador: prompt.trim(), lineas, descripcion: raw.descripcion.trim()};
}

export const visual = true;
