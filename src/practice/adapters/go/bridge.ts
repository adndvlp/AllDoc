import type {CompletionRequest, CompletionResult, PreparationProgress, RunRequest, RuntimeContext} from '../../contracts.ts';
import {isBridgeRequest, type BridgeReply} from '../../isolation/messages.ts';
import {isCompletionResult} from '../../protocol.ts';
import {encodeWorkspaceKey} from '../../workspace-key.ts';
import {goFile, goRuntimeId, goSchema, goSourceBytes} from './environment.ts';
import {goEvents, goIdentity, type GoOutcome, type GoStage} from './events.ts';
import {goB6Recipe} from '../../../../scripts/lib/go-b6-recipes.mjs';

type Execution = {input?: RunRequest['input']; files?: RuntimeContext['dataset']['files']};

type GoEngine = {
  prepare(signal: AbortSignal, progress: (value: PreparationProgress) => void): Promise<number>;
  run(source: string, phase: (stage: GoStage) => void, execution?: Execution): Promise<GoOutcome>;
  complete(source: string, position: number): Promise<Pick<CompletionResult, 'items' | 'from' | 'to'> | null>;
  cancel(): void;
};
type Payload<T = BridgeReply> = T extends BridgeReply ? Omit<T, 'version' | 'session' | 'id'> : never;
const phases: Record<GoStage, string> = {
  check: 'Comprobando main.go…', compile: 'Compilando Go…', link: 'Enlazando para WASI…', execute: 'Ejecutando Go en WASI…',
};

async function loadEngine(signal: AbortSignal): Promise<GoEngine> {
  const response = await fetch('/go/release.json', {credentials: 'omit', redirect: 'error', signal});
  if (!response.ok) throw new Error('No se encontró el runtime de Go');
  const {directory} = await response.json();
  if (typeof directory !== 'string' || !/^\/go\/[a-f0-9]{64}\/$/.test(directory)) throw new Error('Versión de Go inválida');
  const url = new URL(directory + 'go-browser-engine.mjs', location.origin);
  const {createGoEngine} = await import(/* webpackIgnore: true */ url.href);
  return createGoEngine() as GoEngine;
}

export function connectGoBridge(port: MessagePort, session: string, prepareEngine = loadEngine) {
  const lifetime = new AbortController();
  let engine: GoEngine | undefined;
  let workspace: string | undefined;
  let inputKey: 'stdin' | 'args' | undefined;
  let files: Execution['files'];
  let prepared = false;
  let lastId = -1;
  let active: {run: RunRequest; done: Promise<void>} | undefined;
  const send = (id: number, payload: Payload) => {
    if (!lifetime.signal.aborted) port.postMessage({version: 1, session, id, ...payload});
  };
  const close = () => {lifetime.abort(); engine?.cancel(); port.close();};

  port.onmessage = ({data}) => {
    if (lifetime.signal.aborted || !isBridgeRequest(data, session) || data.id <= lastId) return;
    const {id, command, payload} = data;
    lastId = id;
    void (async () => {
      if (command === 'init') {
        const {profile, dataset} = payload as RuntimeContext;
        if (workspace || profile.runtimeId !== goRuntimeId) throw new Error('Contexto de Go incompatible');
        workspace = encodeWorkspaceKey(profile.toolKey, profile.id, dataset.reference, profile.defaultExampleId);
        const recipe = goB6Recipe(profile.defaultExampleId);
        inputKey = recipe?.input;
        if (recipe?.files) files = dataset.files;
        engine = await prepareEngine(lifetime.signal);
        lifetime.signal.throwIfAborted();
        await engine.prepare(lifetime.signal, progress => send(id, {kind: 'preparation', progress}));
        lifetime.signal.throwIfAborted();
        prepared = true;
        send(id, {kind: 'result'});
        return;
      }
      if (command === 'dispose') {send(id, {kind: 'result'}); close(); return;}
      if (!engine || !prepared) throw new Error('Motor de Go sin preparar');
      if (command === 'inspect') {send(id, {kind: 'result', value: goSchema}); return;}
      if (command === 'complete') {
        const request = payload as CompletionRequest;
        const {requestId, workspaceId, file, generation, revision, document, position} = request;
        if (workspaceId !== workspace || file !== goFile || new TextEncoder().encode(document).length > goSourceBytes) {
          throw new Error('Análisis de Go incompatible');
        }
        const options = active ? null : await engine.complete(document, position);
        const value = {requestId, workspaceId, file, generation, revision, ...(options ?? {from: position, to: position, items: []})};
        if (!isCompletionResult(value, request)) throw new Error('Sugerencias de Go incompatibles');
        send(id, {kind: 'result', value});
        return;
      }
      if (command === 'cancel') {
        if (active && active.run.runId === payload) {
          engine.cancel();
          await active.done;
        }
        send(id, {kind: 'result', value: {environmentReset: false}});
        return;
      }
      if (command === 'reset' && !active) {send(id, {kind: 'result'}); return;}
      if (command !== 'run') throw new Error('Operación de Go incompatible');
      const run = payload as RunRequest;
      if (active || run.workspaceId !== workspace || run.entryFile !== goFile || run.files[0].languageId !== 'go') {
        throw new Error('Ejecución de Go incompatible');
      }
      if (inputKey ? run.input?.[inputKey] === undefined || Object.keys(run.input).length !== 1 : run.input !== undefined) {
        throw new Error('Entrada incompatible para esta receta de Go');
      }
      const execution = run.input || files ? {input: run.input, files} : undefined;
      const identity = goIdentity(run);
      const done = engine.run(run.files[0].content, phase => send(id, {kind: 'event',
        event: {...identity, type: 'progress', phase: phases[phase]}}), execution)
        .catch((error: unknown): GoOutcome => ({phase: 'infrastructure', detail: error instanceof Error ? error.message : String(error)}))
        .then(result => {
          for (const event of goEvents(run, result)) send(id, {kind: 'event', event});
          send(id, {kind: 'result'});
        }).finally(() => {active = undefined;});
      active = {run, done};
      await done;
    })().catch(error => send(id, {kind: 'failure', message: error instanceof Error ? error.message : String(error)}));
  };
  port.start();
  return close;
}
