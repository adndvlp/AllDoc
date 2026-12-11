import type {CompletionRequest, CompletionResult, PreparationProgress, RunRequest, RuntimeContext, Workspace} from '../../contracts.ts';
import {isBridgeRequest, type BridgeReply} from '../../isolation/messages.ts';
import {encodeWorkspaceKey} from '../../workspace-key.ts';
import {csharpCompletionVerified, csharpFile, csharpSchema, csharpSchemaForDataset, csharpRuntimeId, csharpSourceBytes} from './environment.ts';
import {csharpEvents, csharpIdentity, type CsharpOutcome} from './events.ts';

export type CsharpEngine = {
  prepare(signal: AbortSignal, progress: (value: PreparationProgress) => void): Promise<{roslyn: string; runtime: string; networkBlocked: boolean}>;
  run(source: string, input: Workspace['input'], executing: () => void): Promise<CsharpOutcome>;
  complete(source: string, position: number): Promise<{suggestions: Pick<CompletionResult, 'from' | 'to' | 'items'> | null} | null>;
  cancel(): boolean;
  reset(): void;
};
type Payload<T = BridgeReply> = T extends BridgeReply ? Omit<T, 'version' | 'session' | 'id'> : never;

async function loadEngine(signal: AbortSignal): Promise<CsharpEngine> {
  const response = await fetch('/csharp/release.json', {credentials: 'omit', signal});
  if (!response.ok) throw new Error('No se encontró el runtime de C#');
  const {directory} = await response.json();
  if (typeof directory !== 'string' || !/^\/csharp\/[a-f0-9]{64}\/$/.test(directory)) throw new Error('Versión de C# inválida');
  const url = new URL('engine.mjs', new URL(directory, location.origin));
  const {createCsharpEngine} = await import(/* webpackIgnore: true */ url.href);
  return createCsharpEngine() as CsharpEngine;
}

export function connectCsharpBridge(port: MessagePort, session: string, createEngine = loadEngine) {
  const lifetime = new AbortController();
  let engine: CsharpEngine | undefined;
  let workspaceId: string | undefined;
  let prepared = false;
  let schema = csharpSchema;
  let lastId = -1;
  let active: RunRequest | undefined;
  const send = (id: number, payload: Payload) => {
    if (!lifetime.signal.aborted) port.postMessage({version: 1, session, id, ...payload});
  };
  const close = () => {lifetime.abort(); engine?.reset(); port.close();};

  port.onmessage = ({data}) => {
    if (!isBridgeRequest(data, session) || data.id <= lastId || lifetime.signal.aborted) return;
    const {id, command, payload} = data;
    lastId = id;
    void (async () => {
      if (command === 'init') {
        const {profile, dataset} = payload as RuntimeContext;
        if (workspaceId || profile.runtimeId !== csharpRuntimeId) throw new Error('Contexto de C# incompatible');
        workspaceId = encodeWorkspaceKey(profile.toolKey, profile.id, dataset.reference, profile.defaultExampleId);
        schema = csharpSchemaForDataset(dataset.reference);
        engine = await createEngine(lifetime.signal);
        lifetime.signal.throwIfAborted();
        const ready = await engine.prepare(lifetime.signal, progress => send(id, {kind: 'preparation', progress}));
        if (ready.roslyn !== '5.0.0.0' || ready.runtime !== '.NET 10.0.16' || !ready.networkBlocked) {
          throw new Error('Versión o aislamiento de C# incompatible');
        }
        prepared = true;
        send(id, {kind: 'result'});
        return;
      }
      if (command === 'dispose') {send(id, {kind: 'result'}); close(); return;}
      if (!engine || !prepared) throw new Error('Motor de C# sin preparar');
      if (command === 'inspect') {send(id, {kind: 'result', value: schema}); return;}
      if (command === 'complete') {
        const {requestId, workspaceId: requestedWorkspace, file, generation, revision, document, position} = payload as CompletionRequest;
        if (!csharpCompletionVerified || active || requestedWorkspace !== workspaceId || file !== csharpFile
          || new TextEncoder().encode(document).length > csharpSourceBytes) throw new Error('Análisis de C# incompatible');
        const result = await engine.complete(document, position);
        send(id, {kind: 'result', value: {requestId, workspaceId, file, generation, revision,
          ...(result?.suggestions ?? {from: position, to: position, items: []})}});
        return;
      }
      if (command === 'cancel' && active?.runId === payload) {
        prepared = false;
        engine.cancel();
        send(id, {kind: 'result', value: {environmentReset: true}});
        return;
      }
      if (command !== 'run') throw new Error('Operación de C# incompatible');
      const run = payload as RunRequest;
      if (active || run.workspaceId !== workspaceId || run.files[0].languageId !== 'csharp') {
        throw new Error('Ejecución de C# incompatible');
      }
      active = run;
      const identity = csharpIdentity(run);
      const phase = (name: string) => send(id, {kind: 'event', event: {...identity, type: 'progress', phase: name}});
      try {
        phase('Compilando C# con Roslyn…');
        const outcome = await engine.run(run.files[0].content, run.input, () => phase('Ejecutando en .NET WebAssembly…'));
        for (const event of csharpEvents(run, outcome)) {
          if (event.type === 'end' && event.environmentReset) prepared = false;
          send(id, {kind: 'event', event});
        }
        send(id, {kind: 'result'});
      } finally {active = undefined;}
    })().catch(error => send(id, {kind: 'failure', message: error instanceof Error ? error.message : String(error)}));
  };
  port.start();
  return close;
}
