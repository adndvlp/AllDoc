import type {RunRequest, RuntimeEvent} from '../../contracts.ts';
import {counter, record} from '../../guards.ts';
import {asmFile} from './environment.ts';

export const asmPhases = {assembly: 'Ensamblado', link: 'Enlace', execution: 'Ejecución'} as const;
export type AsmPhase = keyof typeof asmPhases;
export type AsmOutcome = {
  phase: AsmPhase;
  event: {kind: 'exit'; code: number} | {kind: 'signal'; signal: number} | {kind: 'timeout' | 'halt'};
  stdout: string;
  stderr: string;
  truncated: boolean;
  diagnostic?: {file: 'main.asm'; line: number; message: string} | null;
};

export function isAsmOutcome(value: unknown): value is AsmOutcome {
  if (!record(value) || typeof value.phase !== 'string' || !Object.hasOwn(asmPhases, value.phase)
    || typeof value.stdout !== 'string' || typeof value.stderr !== 'string' || typeof value.truncated !== 'boolean'
    || value.stdout.length + value.stderr.length > 64 * 1024 || !record(value.event)) return false;
  const event = value.event;
  const diagnostic = value.diagnostic;
  return (event.kind === 'timeout' || event.kind === 'halt' || (event.kind === 'exit' && Number.isSafeInteger(event.code))
    || (event.kind === 'signal' && counter(event.signal)))
    && (diagnostic == null || (record(diagnostic) && diagnostic.file === asmFile
      && counter(diagnostic.line) && diagnostic.line > 0 && typeof diagnostic.message === 'string'));
}

export function asmIdentity(request: RunRequest) {
  return {protocolVersion: 1 as const, runId: request.runId, generation: request.generation, revision: request.revision};
}

export function asmEvents(request: RunRequest, outcome: AsmOutcome): RuntimeEvent[] {
  const identity = asmIdentity(request);
  const phase = asmPhases[outcome.phase];
  const event = outcome.event;
  const success = outcome.phase === 'execution' && event.kind === 'exit' && event.code === 0;
  const events: RuntimeEvent[] = [];
  for (const channel of ['stdout', 'stderr'] as const) {
    if (outcome[channel]) events.push({...identity, type: 'stream', channel, text: outcome[channel]});
  }
  if (outcome.truncated) events.push({...identity, type: 'progress', phase: 'Salida truncada (64 KiB)'});
  if (success) {
    events.push({...identity, type: 'progress', phase: 'Código de salida 0'});
  } else {
    const reason = event.kind === 'exit' ? `código de salida ${event.code}`
      : event.kind === 'signal' ? `señal ${event.signal}`
        : event.kind === 'timeout' ? 'tiempo máximo' : 'motor detenido';
    const diagnostic = outcome.diagnostic;
    events.push({...identity, type: 'error', message: `${phase} · ${reason}${diagnostic ? ' · ' + diagnostic.message : ''}`,
      ...(diagnostic && {file: diagnostic.file, line: diagnostic.line})});
  }
  events.push({...identity, type: 'end', status: success ? 'success' : event.kind === 'timeout' ? 'timeout' : 'error', environmentReset: false});
  return events;
}
