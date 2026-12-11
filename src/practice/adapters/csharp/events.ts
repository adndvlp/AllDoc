import type {RunRequest, RuntimeEvent} from '../../contracts.ts';
import {csharpFile} from './environment.ts';

type Diagnostic = {id: string; severity: string; message: string; start: number; length: number; line: number};
export type CsharpOutcome = {phase: 'execution' | 'compilation' | 'runtime-error' | 'timeout' | 'cancelled' | 'infrastructure';
  stdout?: string; stderr?: string; exit?: number | null; error?: string; exception?: string; diagnostics?: Diagnostic[]; truncated?: boolean};

export const csharpIdentity = ({runId, generation, revision}: RunRequest) => ({protocolVersion: 1 as const, runId, generation, revision});

function position(source: string, item: Diagnostic) {
  if (!item.line || !Number.isSafeInteger(item.start) || item.start < 0 || item.start > source.length) return {};
  const lines = source.slice(0, item.start).split(/\r\n|\r|\n/);
  const column = (lines.at(-1)?.length ?? 0) + 1;
  const span = source.slice(item.start, item.start + item.length);
  return {file: csharpFile, line: lines.length, column,
    ...(span && !/[\r\n]/.test(span) ? {endColumn: column + span.length} : {})};
}

export function csharpEvents(request: RunRequest, outcome: CsharpOutcome): RuntimeEvent[] {
  const identity = csharpIdentity(request);
  const source = request.files[0].content;
  const events: RuntimeEvent[] = (outcome.diagnostics ?? []).map(item => ({...identity,
    type: item.severity === 'error' ? 'error' : 'warning', message: `${item.id} · ${item.message}`,
    ...position(source, item)}));
  for (const channel of ['stdout', 'stderr'] as const) {
    if (outcome[channel]) events.push({...identity, type: 'stream', channel, text: outcome[channel]});
  }
  if (outcome.phase === 'runtime-error' || outcome.phase === 'infrastructure') {
    events.push({...identity, type: 'error', message: [outcome.exception, outcome.error].filter(Boolean).join(' · ') || 'Falló la ejecución de C#'});
  }
  if (outcome.phase === 'compilation' && !events.some(event => event.type === 'error')) {
    events.push({...identity, type: 'error', message: 'Roslyn no pudo compilar el programa'});
  }
  if (typeof outcome.exit === 'number') events.push({...identity, type: 'progress', phase: 'Código de salida ' + outcome.exit});
  if (outcome.truncated) events.push({...identity, type: 'progress', phase: 'Salida truncada por el límite de 64 KiB'});
  const reset = outcome.phase === 'cancelled' || outcome.phase === 'timeout' || outcome.phase === 'infrastructure';
  const status = outcome.phase === 'cancelled' || outcome.phase === 'timeout' ? outcome.phase
    : outcome.phase === 'execution' && outcome.exit === 0 ? 'success' : 'error';
  events.push({...identity, type: 'end', status, environmentReset: reset});
  return events;
}
