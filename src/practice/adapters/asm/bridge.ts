import type {RunRequest, RuntimeContext} from '../../contracts.ts';
import {record} from '../../guards.ts';
import {isBridgeRequest, type BridgeReply} from '../../isolation/messages.ts';
import {asmEnvironment, asmSchema} from './environment.ts';
import {asmEvents, asmIdentity, isAsmOutcome, type AsmPhase} from './events.ts';

const files = ['blinkenlib.mjs', 'blinkenlib.wasm', 'nasm.elf', 'ld.elf', 'engine.mjs', 'limits.mjs', 'worker.mjs'] as const;
const runtimeVersion = asmEnvironment.version;
const digest = async (bytes: ArrayBuffer) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
  value => value.toString(16).padStart(2, '0')).join('');

async function loadAssets(signal: AbortSignal) {
  const fetchAsset = (url: string) => fetch(url, {credentials: 'omit', redirect: 'error', signal});
  const response = await fetchAsset('/asm/manifest.json');
  if (!response.ok) throw new Error('Motor ASM no disponible en el origen de práctica');
  const manifest: unknown = await response.json();
  if (!record(manifest) || manifest.version !== runtimeVersion || !record(manifest.files)) throw new Error('Manifiesto ASM incompatible');
  const assets = manifest.files;
  const buffers = await Promise.all(files.map(async name => {
    const asset = assets[name];
    if (!record(asset) || typeof asset.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(asset.sha256)
      || typeof asset.bytes !== 'number' || !Number.isSafeInteger(asset.bytes) || asset.bytes < 1 || asset.bytes > 25 * 1024 ** 2) {
      throw new Error('Recurso ASM incompatible');
    }
    const result = await fetchAsset(`/asm/${asset.sha256}/${name}`);
    if (!result.ok) throw new Error('No se pudo descargar ' + name);
    const bytes = await result.arrayBuffer();
    if (bytes.byteLength !== asset.bytes || await digest(bytes) !== asset.sha256) throw new Error('Integridad incorrecta en ' + name);
    return bytes;
  }));
  const [blink, wasm, nasm, ld, engine, limits, worker] = buffers;
  const urls: string[] = [];
  const moduleURL = (source: string | ArrayBuffer) => {
    const url = URL.createObjectURL(new Blob([source], {type: 'text/javascript'}));
    urls.push(url);
    return url;
  };
  const decode = new TextDecoder();
  const blinkURL = moduleURL(blink);
  const engineURL = moduleURL(decode.decode(engine).replace("'./asm-browser-limits.mjs'", JSON.stringify(moduleURL(limits))));
  const workerURL = moduleURL(decode.decode(worker).replace("'probe:blink'", JSON.stringify(blinkURL))
    .replace("'probe:engine'", JSON.stringify(engineURL)));
  return {workerURL, wasm, nasm, ld, dispose: () => urls.forEach(url => URL.revokeObjectURL(url))};
}

type ReplyPayload<T = BridgeReply> = T extends BridgeReply ? Omit<T, 'version' | 'session' | 'id'> : never;
const phaseLabels = {assembly: 'Ensamblando…', link: 'Enlazando…', execution: 'Ejecutando…'} as const;

export function connectAsmBridge(port: MessagePort, session: string) {
  const controller = new AbortController();
  let worker: Worker | undefined;
  let assets: Awaited<ReturnType<typeof loadAssets>> | undefined;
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

  function call<T>(type: 'prepare' | 'execute', payload: object, onPhase?: (phase: AsmPhase) => void) {
    const target = worker;
    if (!target || interrupt) throw new Error('Motor ASM no disponible u ocupado');
    return new Promise<T>((resolve, reject) => {
      const id = ++sequence;
      const timer = setTimeout(() => fail('Tiempo máximo de ' + (type === 'prepare' ? 'preparación' : 'ejecución de ASM')), type === 'prepare' ? 8_000 : 9_000);
      const clean = () => {
        clearTimeout(timer);
        target.onmessage = target.onerror = null;
        interrupt = undefined;
      };
      function fail(message: string) {clean(); stop(); reject(new Error(message));}
      interrupt = () => {clean(); reject(new Error('Motor ASM detenido'));};
      target.onmessage = ({data}) => {
        if (data?.id !== id) return;
        if (typeof data.phase === 'string' && Object.hasOwn(phaseLabels, data.phase)) {
          onPhase?.(data.phase as AsmPhase);
          return;
        }
        if (data.error) {fail(String(data.error)); return;}
        clean(); resolve(data.result as T);
      };
      target.onerror = error => {error.preventDefault(); fail(error.message || 'No se pudo iniciar el Worker de ASM');};
      try {target.postMessage({type, id, ...payload});}
      catch (error) {fail(String(error));}
    });
  }

  async function startWorker() {
    if (worker) return;
    if (!assets) throw new Error('Motor ASM sin preparar');
    const {workerURL, wasm, nasm, ld} = assets;
    worker = new Worker(workerURL, {type: 'module', name: 'alldoc-asm'});
    const ready = await call<{deniesMemoryGrowth: boolean}>('prepare', {wasm, nasm, ld});
    if (!ready?.deniesMemoryGrowth) {stop(); throw new Error('ASM no pudo imponer el límite de memoria');}
  }

  port.onmessage = ({data}) => {
    if (!isBridgeRequest(data, session)) return;
    const {id, command, payload} = data;
    void (async () => {
      if (command === 'init') {
        const {profile, environment} = payload as RuntimeContext;
        if (preparing || assets || profile.runtimeId !== asmEnvironment.runtime.id || environment.version !== runtimeVersion) {
          throw new Error('Contexto ASM incompatible');
        }
        preparing = true;
        try {
          assets = await loadAssets(controller.signal);
          controller.signal.throwIfAborted();
          await startWorker();
        } finally {preparing = false;}
      } else if (!assets || preparing) throw new Error('Motor ASM sin preparar');
      else if (command === 'inspect') {send(id, {kind: 'result', value: asmSchema}); return;}
      else if (command === 'run') {
        const request = payload as RunRequest;
        if (active || request.files[0].languageId !== 'nasm') throw new Error('ASM requiere un único main.asm');
        active = request.runId;
        try {
          await startWorker();
          const outcome = await call<unknown>('execute', {source: request.files[0].content, steps: 0, reportPhases: true},
            phase => send(id, {kind: 'event', event: {...asmIdentity(request), type: 'progress', phase: phaseLabels[phase]}}));
          if (!isAsmOutcome(outcome)) throw new Error('Respuesta incompatible del Worker de ASM');
          for (const event of asmEvents(request, outcome)) send(id, {kind: 'event', event});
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
