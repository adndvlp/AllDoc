import type {EnvironmentManifest, RunRequest, RuntimeContext, RuntimeEvent, RuntimeSchema} from '../../contracts.ts';
import {record} from '../../guards.ts';
import {isBridgeRequest, type BridgeReply} from '../../isolation/messages.ts';
import {asmEnvironment, asmSchema} from './environment.ts';
import {asmEvents, asmIdentity, isAsmOutcome} from './events.ts';

const files = ['blinkenlib.mjs', 'blinkenlib.wasm', 'nasm.elf', 'ld.elf', 'engine.mjs', 'limits.mjs', 'worker.mjs'] as const;
const digest = async (bytes: ArrayBuffer) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
  value => value.toString(16).padStart(2, '0')).join('');

export async function loadAssemblyBuffers(namespace: string, version: string, names: readonly string[], signal: AbortSignal) {
  const fetchAsset = (url: string) => fetch(url, {credentials: 'omit', redirect: 'error', signal});
  const response = await fetchAsset(`/${namespace}/manifest.json`);
  if (!response.ok) throw new Error('Motor ASM no disponible en el origen de práctica');
  const manifest: unknown = await response.json();
  if (!record(manifest) || manifest.version !== version || !record(manifest.files)) throw new Error('Manifiesto ASM incompatible');
  const assets = manifest.files;
  return Promise.all(names.map(async name => {
    const asset = assets[name];
    if (!record(asset) || typeof asset.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(asset.sha256)
      || typeof asset.bytes !== 'number' || !Number.isSafeInteger(asset.bytes) || asset.bytes < 1 || asset.bytes > 25 * 1024 ** 2) {
      throw new Error('Recurso ASM incompatible');
    }
    const result = await fetchAsset(`/${namespace}/${asset.sha256}/${name}`);
    if (!result.ok) throw new Error('No se pudo descargar ' + name);
    const bytes = await result.arrayBuffer();
    if (bytes.byteLength !== asset.bytes || await digest(bytes) !== asset.sha256) throw new Error('Integridad incorrecta en ' + name);
    return bytes;
  }));
}

type WorkerAssets = {workerURL: string; parameters: object; dispose(): void};
export function assemblyModuleURLs() {
  const urls: string[] = [];
  const moduleURL = (source: string | ArrayBuffer) => {
    const url = URL.createObjectURL(new Blob([source], {type: 'text/javascript'}));
    urls.push(url);
    return url;
  };
  return {moduleURL, dispose: () => urls.forEach(url => URL.revokeObjectURL(url))};
}

async function loadAssets(signal: AbortSignal): Promise<WorkerAssets> {
  const [blink, wasm, nasm, ld, engine, limits, worker] = await loadAssemblyBuffers('asm', asmEnvironment.version, files, signal);
  const {moduleURL, dispose} = assemblyModuleURLs();
  const decode = new TextDecoder();
  const blinkURL = moduleURL(blink);
  const engineURL = moduleURL(decode.decode(engine).replace("'./asm-browser-limits.mjs'", JSON.stringify(moduleURL(limits))));
  const workerURL = moduleURL(decode.decode(worker).replace("'probe:blink'", JSON.stringify(blinkURL))
    .replace("'probe:engine'", JSON.stringify(engineURL)));
  return {workerURL, parameters: {wasm, nasm, ld}, dispose};
}

type ReplyPayload<T = BridgeReply> = T extends BridgeReply ? Omit<T, 'version' | 'session' | 'id'> : never;
const phaseLabels: Readonly<Record<string, string>> = {assembly: 'Ensamblando…', link: 'Enlazando…', execution: 'Ejecutando…', cpu: 'Ejecutando…'};

type AssemblyBridgeSpec = {
  environment: EnvironmentManifest;
  schema: RuntimeSchema;
  languageId: string;
  loadAssets(signal: AbortSignal): Promise<WorkerAssets>;
  command: 'execute' | 'run';
  executeTimeoutMs: number;
  ready(value: unknown): boolean;
  events(request: RunRequest, value: unknown): RuntimeEvent[];
};

export function connectAssemblyBridge(port: MessagePort, session: string, spec: AssemblyBridgeSpec) {
  const controller = new AbortController();
  let worker: Worker | undefined;
  let assets: WorkerAssets | undefined;
  let preparing = false;
  let active: string | undefined;
  let sequence = 0;
  let interrupt: (() => void) | undefined;
  const send = (id: number, reply: ReplyPayload) => port.postMessage({version: 1, session, id, ...reply});
  function stop() {
    worker?.terminate();
    worker = undefined;
    interrupt?.();
  }

  function call(type: 'prepare' | 'execute' | 'run', payload: object, onPhase?: (phase: string) => void) {
    const target = worker;
    if (!target || interrupt) throw new Error('Motor ASM no disponible u ocupado');
    return new Promise<unknown>((resolve, reject) => {
      const id = ++sequence;
      const timer = setTimeout(() => fail('Tiempo máximo de ' + (type === 'prepare' ? 'preparación' : 'ejecución de ASM')), type === 'prepare' ? 8_000 : spec.executeTimeoutMs);
      const clean = () => {
        clearTimeout(timer);
        target.onmessage = target.onerror = null;
        interrupt = undefined;
      };
      function fail(message: string) {clean(); stop(); reject(new Error(message));}
      interrupt = () => {clean(); reject(new Error('Motor ASM detenido'));};
      target.onmessage = ({data}: MessageEvent<unknown>) => {
        if (!record(data) || data.id !== id) return;
        if (typeof data.phase === 'string' && Object.hasOwn(phaseLabels, data.phase)) {
          onPhase?.(phaseLabels[data.phase]);
          return;
        }
        if (data.error) {fail(String(data.error)); return;}
        clean(); resolve(spec.command === 'run' ? data.outcome : data.result);
      };
      target.onerror = error => {error.preventDefault(); fail(error.message || 'No se pudo iniciar el Worker de ASM');};
      try {target.postMessage({type, id, ...payload});}
      catch (error) {fail(String(error));}
    });
  }

  async function startWorker() {
    if (worker) return;
    if (!assets) throw new Error('Motor ASM sin preparar');
    worker = new Worker(assets.workerURL, {type: 'module', name: 'alldoc-' + spec.environment.runtime.id});
    const ready = await call('prepare', assets.parameters);
    if (!spec.ready(ready)) {stop(); throw new Error('No se pudo verificar el motor de ASM');}
  }

  port.onmessage = ({data}) => {
    if (!isBridgeRequest(data, session)) return;
    const {id, command, payload} = data;
    void (async () => {
      if (command === 'init') {
        const {profile, environment} = payload as RuntimeContext;
        if (preparing || assets || profile.runtimeId !== spec.environment.runtime.id || environment.version !== spec.environment.version) {
          throw new Error('Contexto ASM incompatible');
        }
        preparing = true;
        try {
          assets = await spec.loadAssets(controller.signal);
          controller.signal.throwIfAborted();
          await startWorker();
        } finally {preparing = false;}
      } else if (!assets || preparing) throw new Error('Motor ASM sin preparar');
      else if (command === 'inspect') {send(id, {kind: 'result', value: spec.schema}); return;}
      else if (command === 'run') {
        const request = payload as RunRequest;
        if (active || request.files[0].languageId !== spec.languageId) throw new Error('Archivo incompatible con el motor de ASM');
        active = request.runId;
        try {
          await startWorker();
          const outcome = await call(spec.command, {source: request.files[0].content, steps: 0, reportPhases: true},
            phase => send(id, {kind: 'event', event: {...asmIdentity(request), type: 'progress', phase}}));
          for (const event of spec.events(request, outcome)) send(id, {kind: 'event', event});
        } finally {active = undefined;}
      } else if (command === 'cancel') {
        if (active === payload) stop();
      } else if (command === 'reset') {
        if (active) throw new Error('ASM está ocupado');
        stop();
      } else throw new Error('Comando de ASM no disponible');
      send(id, {kind: 'result'});
    })().catch(error => send(id, {kind: 'failure', message: String(error instanceof Error ? error.message : error).slice(0, 4000)}));
  };
  port.start();
  window.addEventListener('pagehide', () => {controller.abort(); stop(); assets?.dispose(); port.close();}, {once: true});
}

export function connectAsmBridge(port: MessagePort, session: string) {
  connectAssemblyBridge(port, session, {environment: asmEnvironment, schema: asmSchema, loadAssets,
    languageId: 'nasm', command: 'execute', executeTimeoutMs: 9_000,
    ready: value => record(value) && value.deniesMemoryGrowth === true,
    events(request, value) {
      if (!isAsmOutcome(value)) throw new Error('Respuesta incompatible del Worker de ASM');
      return asmEvents(request, value);
    }});
}
