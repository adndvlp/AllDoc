export const asmFamilyCases = [
  {note: 'entrada-salida/write', example: 'limitar-longitud',
    edits: [['mov edx, 4', 'mov edx, 7'], ['cmp rax, 4', 'cmp rax, 7']],
    before: {code: 0, stdout: 'ABCD'}, after: {code: 0, stdout: 'ABCDxyz'}},
  {note: 'modulos/macro', example: 'sumar-inmediato', edits: [['sumar edi, 5', 'sumar edi, 9']],
    before: {code: 12, stdout: ''}, after: {code: 16, stdout: ''}},
  {note: 'simd/definicion', example: 'sumar-cuatro-carriles', edits: [['b: dd 10, 20, 30, 40', 'b: dd 10, 20, 30, 41']],
    before: {code: 0, stdout: ''}, after: {code: 1, stdout: ''}},
  {note: 'ejercicios/estadisticas', example: 'informe-elf64', edits: [['%define CASO 0', '%define CASO 1']],
    before: {code: 0, stdout: 'n=6 sum=19 min=-7 max=12\n'}, after: {code: 0, stdout: 'n=0 sum=0 min=NA max=NA\n'}},
] as const;

export function editAsmSource(source: string, edits: readonly (readonly [string, string])[]): string {
  for (const [before, after] of edits) {
    if (source.indexOf(before) < 0 || source.indexOf(before) !== source.lastIndexOf(before) || before === after) {
      throw new Error('La edición debe cambiar una sola aparición: ' + before);
    }
    source = source.replace(before, after);
  }
  return source;
}
