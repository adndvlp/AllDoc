import type {Inline} from '../../authoring/contracts.ts';

export function validate(raw: Inline[]) {
  if (!raw.length) throw Error('Escribe un párrafo con contenido.');
  return raw;
}

// No cuenta como apoyo visual: el lector lo lee como texto (specs/contenido/07-didactica.md §6).
export const visual = false;
