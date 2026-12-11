import type {RunRequest, RuntimeEvent} from '../../contracts.ts';
import type {CFileChange} from '../../../../scripts/lib/c-browser-files.mjs';

type CompilerLog = {stderr?: string; truncated?: boolean};
export type COutcome = {
  phase: string; stdout?: string; stderr?: string; exit?: number | null; error?: string;
  diagnostic?: CompilerLog; truncated?: boolean; compileMs?: number; linkMs?: number; execMs?: number;
  files?: readonly CFileChange[];
};
export const cPhases: Readonly<Record<string, string>> = {
  compiling: 'Compilando C17…', linking: 'Enlazando con LLD…', executing: 'Ejecutando en WASI…',
};
export const cIdentity = ({runId, generation, revision}: RunRequest) =>
  ({protocolVersion: 1 as const, runId, generation, revision});

function editorColumn(text: string, byte: number) {
  if (byte < 1) return undefined;
  const encoder = new TextEncoder();
  let position = 1;
  let offset = 1;
  for (const character of text) {
    offset += encoder.encode(character).length;
    if (offset > byte) break;
    position += character.length;
  }
  return byte <= offset ? position : undefined;
}

function compilerDiagnostics(request: RunRequest, log: string): RuntimeEvent[] {
  const identity = cIdentity(request);
  const prefix = request.files.length > 1 ? '/project/' : '/';
  const sources = new Map(request.files.map(file => [prefix + file.path, file]));
  return log.split('\n').flatMap(diagnostic => {
    const match = /^([^:]+):(\d+):(\d+):((?:\{[^}]*\})+:)? (warning|(?:fatal )?error): (.+)$/.exec(diagnostic);
    if (!match) return [];
    const [, path, row, byte, ranges, severity, detail] = match;
    const file = sources.get(path.startsWith('/') ? path : '/' + path);
    if (!file) return [];
    const type = severity === 'warning' ? 'warning' as const : 'error' as const;
    const message = (type === 'warning' ? 'Advertencia de compilación. ' : 'Error de compilación. ') + detail;
    const line = Number(row);
    const text = file.content.split('\n')[line - 1];
    if (text === undefined) return [{...identity, type, message}];
    const column = editorColumn(text, Number(byte));
    if (column === undefined) return [{...identity, type, message}];
    const sameLine = [...(ranges ?? '').matchAll(/\{(\d+):(\d+)-(\d+):(\d+)\}/g)]
      .find(([, start, from, end, to]) => start === row && end === row && Number(from) <= Number(byte) && Number(byte) < Number(to));
    const rangeStart = sameLine && editorColumn(text, Number(sameLine[2]));
    const endColumn = sameLine ? editorColumn(text, Number(sameLine[4])) : undefined;
    return [{...identity, type, message, file: file.path, line, column: rangeStart ?? column,
      ...(endColumn !== undefined && endColumn > (rangeStart ?? column) && {endColumn})}];
  });
}

export function cEvents(request: RunRequest, result: COutcome): RuntimeEvent[] {
  const identity = cIdentity(request);
  const events: RuntimeEvent[] = [];
  const progress = (phase: string) => events.push({...identity, type: 'progress', phase});
  const failure = (message: string) => events.push({...identity, type: 'error', message});
  if (result.diagnostic?.stderr) events.push(...compilerDiagnostics(request, result.diagnostic.stderr));
  if (result.phase === 'compile') {
    if (!events.some(event => event.type === 'error')) failure('Error de compilación. ' + (result.diagnostic?.stderr || 'Clang no generó un objeto.'));
  } else if (result.phase === 'link') {
    failure('Error de enlace. ' + (result.diagnostic?.stderr || 'LLD no generó un módulo.'));
  } else if (result.phase === 'execution') {
    for (const channel of ['stdout', 'stderr'] as const) {
      const text = result[channel];
      if (text) events.push({...identity, type: 'stream', channel, text});
    }
    if (result.files?.length) events.push({...identity, type: 'c-files', files: result.files});
    if (result.error) failure('Error de ejecución. ' + result.error);
    if (typeof result.exit === 'number') {
      if (result.exit !== 0) failure('El programa terminó con código ' + result.exit + '.');
      else progress('Código de salida 0');
    }
  } else if (result.phase === 'infrastructure') {
    failure(result.error ?? (request.files[0].languageId === 'cpp' ? 'No se pudo ejecutar C++20' : 'No se pudo ejecutar C17'));
  }
  if (result.truncated || result.diagnostic?.truncated) progress('Salida truncada por el límite de 64 KiB');
  const timings = [
    ['Compilación', result.compileMs], ['Enlace', result.linkMs], ['Ejecución', result.execMs],
  ].flatMap(([label, ms]) => typeof ms === 'number' && Number.isFinite(ms) ? [`${label} ${Math.round(ms)} ms`] : []);
  if (timings.length) progress(timings.join(' · '));
  const status = result.phase === 'cancelled' ? 'cancelled' : result.phase === 'timeout' ? 'timeout'
    : result.phase === 'execution' && result.exit === 0 && !result.error ? 'success' : 'error';
  events.push({...identity, type: 'end', status, environmentReset: false});
  return events;
}
