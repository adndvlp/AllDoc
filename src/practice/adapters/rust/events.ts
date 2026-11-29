import type {RunRequest, RuntimeEvent} from '../../contracts.ts';
import {eventBytes} from '../../protocol.ts';
import {counter, record} from '../../guards.ts';
import {rustFile} from './environment.ts';

const encoder = new TextEncoder();
const limit = 1_048_576;
const plain = (text: string) => text.replace(/\x1b\[[0-9;]*m/g, '').replaceAll('/work/prog.rs', rustFile);
const location = (value: unknown) => counter(value) && value > 0 ? value : undefined;

export function rustEvents(request: RunRequest, outcome: unknown): RuntimeEvent[] {
  if (!record(outcome) || typeof outcome.ok !== 'boolean') throw new Error('Respuesta incompatible del compilador Rust');
  const identity = {protocolVersion: 1 as const, runId: request.runId, generation: request.generation, revision: request.revision};
  const end: RuntimeEvent = {...identity, type: 'end', status: outcome.ok ? 'success' : 'error', environmentReset: false};
  const cutoff: RuntimeEvent = {...identity, type: 'progress', phase: 'Salida truncada por el límite de 1 MiB'};
  let budget = limit - eventBytes(end, encoder) - eventBytes(cutoff, encoder);
  let truncated = outcome.truncated === true;
  const events: RuntimeEvent[] = [];

  // Se acotan los bytes de los mensajes, incluidos escapes JSON y metadatos.
  function push(event: RuntimeEvent) {
    const size = eventBytes(event, encoder);
    if (size > budget) {truncated = true; return false;}
    budget -= size;
    events.push(event);
    return true;
  }

  const diagnostics = Array.isArray(outcome.diagnostics) ? outcome.diagnostics : [];
  for (const diagnostic of diagnostics) {
    if (!record(diagnostic) || typeof diagnostic.message !== 'string') continue;
    const message = (typeof diagnostic.code === 'string' && /^E\d+$/.test(diagnostic.code) ? diagnostic.code + ': ' : '')
      + plain(diagnostic.message);
    if (diagnostic.level === 'warning') {
      push({...identity, type: 'stream', channel: 'stderr', text: 'Advertencia: ' + message});
    } else if (diagnostic.level === 'error') {
      const line = location(diagnostic.line), column = location(diagnostic.col);
      push({...identity, type: 'error', message, ...(line && {file: rustFile, line, column})});
    }
  }
  if (!outcome.ok && !events.some(event => event.type === 'error')) {
    const message = outcome.compileFailed ? 'No se pudo compilar Rust'
      : typeof outcome.runtimeError === 'string' ? plain(outcome.runtimeError) : 'El programa Rust terminó con error';
    push({...identity, type: 'error', message});
  }

  const streams = (['stdout', 'stderr'] as const).flatMap(channel => {
    const text = outcome[channel];
    return typeof text === 'string' && text ? [{...identity, type: 'stream' as const, channel, text}] : [];
  });
  for (const [index, event] of streams.entries()) {
    const remainingChannels = streams.length - index;
    const available = remainingChannels === 1 ? budget : Math.floor(budget / remainingChannels);
    if (eventBytes(event, encoder) <= available) {push(event); continue;}
    truncated = true;
    let from = 0;
    let to = event.text.length;
    while (from < to) {
      const at = Math.ceil((from + to) / 2);
      if (eventBytes({...event, text: event.text.slice(0, at)}, encoder) <= available) from = at;
      else to = at - 1;
    }
    const end = /[\uD800-\uDBFF]$/.test(event.text.slice(0, from)) ? from - 1 : from;
    if (end > 0) push({...event, text: event.text.slice(0, end)});
  }
  if (truncated) events.push(cutoff);
  events.push(end);
  return events;
}
