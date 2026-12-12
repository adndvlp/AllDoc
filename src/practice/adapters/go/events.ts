import type {RunRequest, RuntimeEvent} from '../../contracts.ts';
import {goFile} from './environment.ts';
import type {CFileChange} from '../../../../scripts/lib/c-browser-files.mjs';

export type GoStage = 'check' | 'compile' | 'link' | 'execute';
export type GoOutcome = {phase: GoStage | 'timeout' | 'cancelled' | 'infrastructure' | 'rejected';
  stage?: GoStage; stdout?: string; stderr?: string; exit?: number | null; trap?: string; detail?: string; truncated?: boolean;
  files?: readonly CFileChange[]};

export const goIdentity = ({runId, generation, revision}: RunRequest) => ({protocolVersion: 1 as const, runId, generation, revision});

const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', {fatal: true, ignoreBOM: true});

function location(lines: readonly string[], rawLine: string, rawColumn: string | undefined) {
  const line = Number(rawLine);
  if (!Number.isInteger(line) || line < 1 || line > lines.length) return {};
  if (!rawColumn) return {file: goFile, line};
  const offset = Number(rawColumn) - 1;
  const bytes = encoder.encode(lines[line - 1]);
  if (!Number.isInteger(offset) || offset < 0 || offset > bytes.length) return {file: goFile, line};
  try {return {file: goFile, line, column: decoder.decode(bytes.subarray(0, offset)).length + 1};}
  catch {return {file: goFile, line};}
}

export function goEvents(request: RunRequest, result: GoOutcome): RuntimeEvent[] {
  const identity = goIdentity(request);
  const {phase, exit, stdout, stderr, detail, stage, trap, truncated} = result;
  const events: RuntimeEvent[] = [];
  if (phase === 'execute') {
    if (stdout) events.push({...identity, type: 'stream', channel: 'stdout', text: stdout});
    if (stderr) events.push({...identity, type: 'stream', channel: 'stderr', text: stderr});
    if (result.files?.length) events.push({...identity, type: 'c-files', files: result.files});
    if (exit !== 0) events.push({...identity, type: 'error', message: trap || 'El programa Go terminó con error'});
    if (typeof exit === 'number') events.push({...identity, type: 'progress', phase: 'Código de salida ' + exit});
  } else if (phase === 'check' || phase === 'compile' || phase === 'link') {
    const lines = request.files[0].content.split(/\r?\n/);
    const label = phase === 'link' ? 'Error de enlace de Go' : 'Error de compilación de Go';
    const diagnostics = [stdout, stderr].filter(Boolean).join('\n').trim();
    for (const message of (diagnostics || trap || label).split('\n').filter(Boolean).slice(0, 32)) {
      const match = /^main\.go:(\d+):(?:(\d+):)?\s*(.*)$/.exec(message);
      events.push({...identity, type: 'error', message: match ? match[3] : message,
        ...(match && location(lines, match[1], match[2]))});
    }
  } else if (phase === 'infrastructure' || phase === 'rejected') {
    events.push({...identity, type: 'error', message: detail || 'No se pudo preparar el runtime de Go'});
  } else if (phase === 'timeout') {
    events.push({...identity, type: 'progress', phase: stage === 'execute'
      ? 'Plazo de ejecución agotado' : 'Plazo de compilación agotado'});
  }
  if (truncated) events.push({...identity, type: 'progress', phase: 'Salida truncada por el límite de 64 KiB'});
  const status = phase === 'cancelled' || phase === 'timeout' ? phase : phase === 'execute' && exit === 0 ? 'success' : 'error';
  events.push({...identity, type: 'end', status, environmentReset: phase === 'infrastructure'});
  return events;
}
