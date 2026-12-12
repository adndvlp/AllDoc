import {isBridgeReply, isBridgeRequest} from './messages.ts';
import {trustedMessageOrigin} from './policy.ts';

declare const __APP_ORIGIN__: string;
declare const __CPP_PRACTICE_PREVIEW__: boolean;
declare const __CSHARP_PRACTICE_PREVIEW__: boolean;
declare const __GO_PRACTICE_PREVIEW__: boolean;
declare const __ASM_ARM_PREVIEW__: boolean;
declare const __ASM_ARM_A64_PREVIEW__: boolean;
let connected = false;
window.addEventListener('message', (event) => {
  const data = event.data;
  if (connected || event.source !== parent || !trustedMessageOrigin(event.origin, __APP_ORIGIN__)
    || data?.version !== 1 || data.kind !== 'connect' || typeof data.session !== 'string'
    || data.session.length > 256 || !data.session || event.ports.length !== 1) return;
  connected = true;
  const port = event.ports[0]; const session: string = data.session;
  if (__GO_PRACTICE_PREVIEW__ && (location.pathname === '/go/frame.html' || location.pathname === '/go/frame')) {
    void import('../adapters/go/bridge.ts').then(({connectGoBridge}) => {
      const close = connectGoBridge(port, session);
      window.addEventListener('pagehide', close, {once: true});
    });
    return;
  }
  if (__CSHARP_PRACTICE_PREVIEW__ && (location.pathname === '/csharp/frame.html' || location.pathname === '/csharp/frame')) {
    void import('../adapters/csharp/bridge.ts').then(({connectCsharpBridge}) => {
      const close = connectCsharpBridge(port, session);
      window.addEventListener('pagehide', close, {once: true});
    });
    return;
  }
  if (location.pathname === '/c/frame.html' || location.pathname === '/c/frame') {
    void import('../adapters/c/bridge.ts').then(({connectCBridge}) => connectCBridge(port, session));
    return;
  }
  if (__CPP_PRACTICE_PREVIEW__ && (location.pathname === '/cpp/frame.html' || location.pathname === '/cpp/frame')) {
    void import('../adapters/c/bridge.ts').then(({connectCBridge}) => connectCBridge(port, session, 'c++20'));
    return;
  }
  const armThumb = location.pathname === '/asm-arm/thumb-frame.html';
  const armA64 = __ASM_ARM_A64_PREVIEW__ && location.pathname === '/asm-arm-a64/frame.html';
  if (__ASM_ARM_PREVIEW__ && (armA64 || armThumb || location.pathname === '/asm-arm/frame.html')) {
    void import('../adapters/asm-arm/bridge.ts').then(({connectAsmArmBridge}) =>
      connectAsmArmBridge(port, session, armA64 ? 'armv8a-a64' : armThumb ? 'armv6m-thumb' : 'armv6-a32'));
    return;
  }
  if (location.pathname === '/asm/frame.html' || location.pathname === '/asm/frame') {
    void import('../adapters/asm/bridge.ts').then(({connectAsmBridge}) => connectAsmBridge(port, session));
    return;
  }
  let worker: Worker | null = null;
  const pending = new Set<number>();
  const failure = (id: number, message: string) => {pending.delete(id); port.postMessage({version: 1, session, id, kind: 'failure', message});};
  port.onmessage = ({data: request}) => {
    if (!isBridgeRequest(request, session) || pending.has(request.id) || pending.size > 8) return;
    pending.add(request.id);
    if (request.command === 'init') {
      if (worker) {failure(request.id, 'Motor ya inicializado'); return;}
      const runtimeId = (request.payload as import('../contracts.ts').RuntimeContext).profile.runtimeId;
      worker = runtimeId === 'pyodide'
        ? new Worker(new URL('../adapters/python/worker.ts', import.meta.url), {name: 'alldoc-python'})
        : runtimeId === 'ironcalc'
          ? new Worker(new URL('../adapters/excel/worker.ts', import.meta.url), {name: 'alldoc-excel'})
          : runtimeId === 'webr'
            ? new Worker(new URL('../adapters/r/worker.ts', import.meta.url), {name: 'alldoc-r'})
            : runtimeId === 'rust-wasip1'
              ? new Worker(new URL('../adapters/rust/worker.ts', import.meta.url), {name: 'alldoc-rust'})
            : new Worker(new URL('../adapters/sqlite/worker.ts', import.meta.url), {name: 'alldoc-sqlite'});
      worker.onmessage = ({data: reply}) => {
        if (!isBridgeReply(reply, session) || !pending.has(reply.id)) return;
        if (reply.kind !== 'event') pending.delete(reply.id);
        port.postMessage(reply);
      };
      worker.onerror = (error) => {
        error.preventDefault();
        for (const id of [...pending]) failure(id, 'No se pudo cargar el motor de práctica');
        worker?.terminate(); worker = null;
      };
    }
    if (request.command === 'cancel' || request.command === 'dispose') {
      worker?.terminate(); worker = null;
      for (const id of [...pending]) if (id !== request.id) failure(id, 'Motor detenido');
      pending.delete(request.id); port.postMessage({version: 1, session, id: request.id, kind: 'result', value: {environmentReset: true}}); return;
    }
    if (!worker) {failure(request.id, 'Motor no disponible'); return;}
    worker.postMessage(request);
  };
  port.start();
  window.addEventListener('pagehide', () => {worker?.terminate(); port.close();}, {once: true});
});
