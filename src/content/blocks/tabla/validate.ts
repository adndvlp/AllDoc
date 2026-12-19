import type {Inline} from '../../authoring/contracts.ts';

export function validate(raw: {head: Inline[][]; rows: Inline[][][]}) {
  if (!raw.head.length || raw.head.some(cell => !cell.length) || !raw.rows.length ||
      raw.rows.some(row => row.length !== raw.head.length)) {
    throw Error('Incluye encabezados y filas con el mismo número de columnas.');
  }
  return raw;
}

// No cuenta como apoyo visual: el lector lo lee como texto (specs/contenido/07-didactica.md §6).
export const visual = false;
