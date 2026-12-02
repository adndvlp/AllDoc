export const cStdinLimit = 32 * 1024;
export const cArgLimit = 32;
export const cArgBytes = 8 * 1024;
const encoder = new TextEncoder();

export function validCStdin(stdin) {
  return typeof stdin === 'string' && stdin.length <= cStdinLimit && encoder.encode(stdin).length <= cStdinLimit;
}

export function validCArgs(args) {
  if (!Array.isArray(args) || args.length > cArgLimit) return false;
  let bytes = 0;
  for (const arg of args) {
    if (typeof arg !== 'string' || arg.length >= cArgBytes || arg.includes('\0')) return false;
    bytes += encoder.encode(arg).length + 1;
    if (bytes > cArgBytes) return false;
  }
  return true;
}

export function readCInput(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)
    || Object.keys(value).some(key => key !== 'stdin' && key !== 'args')) throw new Error('Entrada de C inválida');
  const {stdin, args} = value;
  if (stdin !== undefined && !validCStdin(stdin)) throw new Error('Entrada estándar inválida. El máximo es de 32 KiB UTF-8.');
  if (args !== undefined && !validCArgs(args)) throw new Error('Argumentos inválidos. Se admiten hasta 32 y 8 KiB UTF-8 en total, sin caracteres nulos.');
  return Object.freeze({...((stdin !== undefined) && {stdin}),
    ...((args !== undefined) && {args: Object.freeze([...args])})});
}
