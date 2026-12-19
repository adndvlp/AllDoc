import type {Block} from '../../authoring/contracts.ts';

export function validate(raw: {start: number | null; items: Block[][]}) {
  if (!raw.items.length || raw.items.some(item => !item.length)) throw Error('Completa las entradas de la lista.');
  return raw;
}

// No cuenta como apoyo visual: el lector lo lee como texto (specs/contenido/07-didactica.md §6).
export const visual = false;
