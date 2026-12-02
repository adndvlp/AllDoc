import type {RunRequest, RuntimeEvent} from '../../contracts.ts';
import {cFile} from './environment.ts';

type CompilerLog = {stderr?: string; truncated?: boolean};
export type COutcome = {
  phase: string; stdout?: string; stderr?: string; exit?: number | null; error?: string;
  diagnostic?: CompilerLog; truncated?: boolean; compileMs?: number; linkMs?: number; execMs?: number;
};
export const cPhases: Readonly<Record<string, string>> = {
  compiling: 'Compilando C17…', linking: 'Enlazando con LLD…', executing: 'Ejecutando en WASI…',
};
export const cIdentity = ({runId, generation, revision}: RunRequest) =>
  ({protocolVersion: 1 as const, runId, generation, revision});

function editorColumn(source: string, line: number, byte: number) {
  const text = source.split('\n')[line - 1];
  if (text === undefined) return undefined;
  const encoder = new TextEncoder();
  let position = 1;
  let offset = 1;
  for (const character of text) {
    offset += encoder.encode(character).length;
    if (offset > byte) break;
    position += character.length;
  }
  return position;
}

export function cEvents(request: RunRequest, result: COutcome): RuntimeEvent[] {
  const identity = cIdentity(request);
  const events: RuntimeEvent[] = [];
  const progress = (phase: string) => events.push({...identity, type: 'progress', phase});
  const failure = (message: string) => events.push({...identity, type: 'error', message});
  if (result.phase === 'compile') {
    const source = request.files[0].content;
    const diagnostics = (result.diagnostic?.stderr ?? '').split('\n');
    for (const diagnostic of diagnostics) {
      const location = /^(?:\/)?main\.c:(\d+):(\d+): (?:fatal )?error: (.+)$/.exec(diagnostic);
      if (location) {
        const line = Number(location[1]);
        events.push({...identity, type: 'error', file: cFile, line, column: editorColumn(source, line, Number(location[2])),
          message: 'Error de compilación. ' + location[3]});
      }
    }
    if (!events.length) failure('Error de compilación. ' + (result.diagnostic?.stderr || 'Clang no generó un objeto.'));
  } else if (result.phase === 'link') {
    failure('Error de enlace. ' + (result.diagnostic?.stderr || 'LLD no generó un módulo.'));
  } else if (result.phase === 'execution') {
    for (const warning of (result.diagnostic?.stderr ?? '').split('\n').filter(line => line.includes('warning:'))) {
      progress(('Advertencia de compilación. ' + warning).slice(0, 256));
    }
    for (const channel of ['stdout', 'stderr'] as const) {
      const text = result[channel];
      if (text) events.push({...identity, type: 'stream', channel, text});
    }
    if (result.error) failure('Error de ejecución. ' + result.error);
    if (typeof result.exit === 'number') {
      if (result.exit !== 0) failure('El programa terminó con código ' + result.exit + '.');
      else progress('Código de salida 0');
    }
  } else if (result.phase === 'infrastructure') {
    failure(result.error ?? 'No se pudo ejecutar C17');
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
