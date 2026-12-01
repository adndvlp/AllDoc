const exampleByNote = new Map([
  ['herramientas/primer-programa', 'hola-asm-elf64'],
  ['entrada-salida/write', 'limitar-longitud'],
  ['modulos/macro', 'sumar-inmediato'],
  ['simd/definicion', 'sumar-cuatro-carriles'],
  ['ejercicios/estadisticas', 'informe-elf64'],
]);

export function asmPracticeExample(conceptId: string): string | undefined {
  const prefix = 'lenguajes/asm/';
  if (!conceptId.startsWith(prefix)) return undefined;
  const slug = conceptId.slice(prefix.length);
  const example = exampleByNote.get(slug);
  return example && `asm/${slug}/${example}`;
}
