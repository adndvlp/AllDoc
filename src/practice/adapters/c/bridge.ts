import type {PreparationProgress, RunRequest, RuntimeContext} from '../../contracts.ts';
import {isBridgeRequest, type BridgeReply} from '../../isolation/messages.ts';
import {cAssetPath, cEnvironment, cRuntimeId, cSchema, isCFileDataset} from './environment.ts';
import {cppAssetPath, cppEnvironment, cppRuntimeId} from '../cpp/environment.ts';
import {encodeWorkspaceKey} from '../../workspace-key.ts';
import {cEvents, cIdentity, cPhases, type COutcome} from './events.ts';
import type {CFileSeed} from '../../../../scripts/lib/c-browser-files.mjs';
import type {CSourceFile} from '../../../../scripts/lib/c-browser-project.mjs';

type Engine = {
  prepare(signal: AbortSignal, guests: number, progress?: (value: PreparationProgress) => void): Promise<void>;
  run(source: readonly CSourceFile[], progress: (phase: string) => void, input?: RunRequest['input'], files?: readonly CFileSeed[]): Promise<COutcome>;
  cancel(): void;
  dispose(): void;
};
type Payload<T = BridgeReply> = T extends BridgeReply ? Omit<T, 'version' | 'session' | 'id'> : never;

export function connectCBridge(port: MessagePort, session: string, standard: 'c17' | 'c++20' = 'c17') {
  const cpp = standard === 'c++20';
  const label = cpp ? 'C++20' : 'C17';
  let workspaceId: string | undefined;
  let engine: Engine | undefined;
  let seed: readonly CFileSeed[] | undefined;
  let supportsProject = false;
  let preparation: AbortController | undefined;
  let active: {runId: string; stop: boolean} | undefined;
  const send = (id: number, response: Payload) => port.postMessage({version: 1, session, id, ...response});

  async function prepare(requestId?: number) {
    if (preparation) throw new Error('El motor ' + label + ' se está preparando');
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(new Error('Tiempo máximo de preparación de ' + label)), 60_000);
    preparation = abort;
    try {
      const base = new URL(cpp ? cppAssetPath : cAssetPath, location.href);
      const {createCEngine} = await import(/* webpackIgnore: true */ new URL('c-browser-engine.mjs', base).href);
      abort.signal.throwIfAborted();
      const worker = createCEngine(base, standard) as Engine;
      await worker.prepare(abort.signal, 2, cpp && requestId !== undefined
        ? progress => send(requestId, {kind: 'preparation', progress}) : undefined);
      engine = worker;
    } finally {clearTimeout(timer); preparation = undefined;}
  }

  function dispose() {
    preparation?.abort();
    engine?.dispose();
    engine = undefined;
  }

  port.onmessage = ({data}) => {
    if (!isBridgeRequest(data, session)) return;
    const {id, command, payload} = data;
    void (async () => {
      if (command === 'init') {
        const {profile, environment, dataset} = payload as RuntimeContext;
        if (engine || preparation || profile.runtimeId !== (cpp ? cppRuntimeId : cRuntimeId)
          || environment.version !== (cpp ? cppEnvironment.version : cEnvironment.version)) {
          throw new Error('Contexto ' + label + ' incompatible');
        }
        if (cpp) workspaceId = encodeWorkspaceKey(profile.toolKey, profile.id, dataset.reference, profile.defaultExampleId);
        seed = !cpp && isCFileDataset(dataset.reference) ? dataset.files : undefined;
        supportsProject = profile.capabilities.multipleFiles;
        await prepare(id);
      } else if (command === 'dispose') {dispose(); seed = undefined; supportsProject = false; workspaceId = undefined;}
      else if (!engine || preparation) throw new Error('Motor ' + label + ' sin preparar');
      else if (command === 'inspect') {send(id, {kind: 'result', value: cSchema}); return;}
      else if (command === 'cancel') {
        if (active && active.runId === payload) {active.stop = true; engine.cancel();}
      } else if (command === 'reset') {
        if (active) throw new Error('Motor ' + label + ' ocupado');
        dispose();
        await prepare();
      } else if (command === 'run') {
        const request = payload as RunRequest;
        if (active || request.files[0].languageId !== (cpp ? 'cpp' : 'c')
          || (cpp && request.workspaceId !== workspaceId) || (!supportsProject && request.files.length > 1)) {
          throw new Error('Ejecución ' + label + ' incompatible');
        }
        const run = {runId: request.runId, stop: false};
        const identity = cIdentity(request);
        active = run;
        try {
          const result = await engine.run(request.files, phase => {
            if (!run.stop && Object.hasOwn(cPhases, phase)) send(id, {kind: 'event', event: {
              ...identity, type: 'progress', phase: cpp && phase === 'compiling' ? 'Compilando C++20…' : cPhases[phase],
            }});
          }, request.input, seed);
          if (!run.stop) for (const event of cEvents(request, result)) send(id, {kind: 'event', event});
        } catch (error) {if (!run.stop) throw error;}
        finally {active = undefined;}
      } else throw new Error('Comando ' + label + ' no disponible');
      send(id, {kind: 'result'});
    })().catch(error => send(id, {kind: 'failure', message: (error instanceof Error ? error.message : String(error)).slice(0, 4000)}));
  };
  port.start();
  window.addEventListener('pagehide', () => {dispose(); port.close();}, {once: true});
}
