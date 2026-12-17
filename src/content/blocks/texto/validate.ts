import type {Inline} from '../../authoring/contracts.ts';

export function validate(raw: Inline[]) {
  if (!raw.length) throw Error('Escribe un párrafo con contenido.');
  return raw;
}
