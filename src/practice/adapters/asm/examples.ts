import {asmHelloExample, asmToolKey} from './environment.ts';

const exampleByNote = new Map([
  ['herramientas/primer-programa', 'hola-asm-elf64'],
  ['entrada-salida/write', 'limitar-longitud'],
  ['modulos/macro', 'sumar-inmediato'],
  ['simd/definicion', 'sumar-cuatro-carriles'],
  ['ejercicios/estadisticas', 'informe-elf64'],
]);

const exampleId = (note: string, example: string) => `asm/${note}/${example}`;

export const asmRecipeExampleIds = Array.from(exampleByNote, ([note, example]) => exampleId(note, example))
  .filter(id => id !== asmHelloExample);

export function asmPracticeExample(conceptId: string): string | undefined {
  const prefix = asmToolKey + '/';
  if (!conceptId.startsWith(prefix)) return undefined;
  const slug = conceptId.slice(prefix.length);
  const example = exampleByNote.get(slug);
  return example && exampleId(slug, example);
}
