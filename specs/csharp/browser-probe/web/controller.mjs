const utf8 = new TextEncoder();

export function probeInput(source, {stdin = '', args = []} = {}) {
  if (typeof source !== 'string' || utf8.encode(source).length > 64 * 1024) throw new Error('El código supera 64 KiB de UTF-8');
  if (typeof stdin !== 'string' || utf8.encode(stdin).length > 8 * 1024) throw new Error('La entrada supera 8 KiB de UTF-8');
  if (!Array.isArray(args) || args.length > 32 || args.some(arg => typeof arg !== 'string' || arg.length > 256 || arg.includes('\0'))) {
    throw new Error('Los argumentos deben ser hasta 32 textos de 256 caracteres');
  }
  return {source, stdin, args};
}

export function controlProbe(create, limits = {preparation: 45_000, compilation: 10_000, execution: 3_000}) {
  let worker;
  let preparation;
  let prepared = false;
  let pending;
  let analysis;
  let sequence = 0;

  function finishAnalysis(result) {
    if (!analysis) return;
    const current = analysis;
    analysis = undefined;
    clearTimeout(current.timer);
    current.resolve(result);
  }

  function terminate(reason) {
    const active = worker;
    worker = undefined;
    prepared = false;
    finishAnalysis(null);
    active?.terminate();
    if (preparation) {
      clearTimeout(preparation.timer);
      preparation.reject(new Error(reason));
      preparation = undefined;
    }
  }

  function finish(result, discard = false) {
    const current = pending;
    if (!current) return false;
    pending = undefined;
    clearTimeout(current.timer);
    if (discard) terminate(result.error ?? result.phase);
    current.resolve(result);
    return true;
  }

  function prepare() {
    if (prepared) return Promise.resolve(prepared);
    if (preparation) return preparation.promise;
    const active = create();
    worker = active;
    const {promise, resolve, reject} = Promise.withResolvers();
    preparation = {promise, reject, timer: setTimeout(() => terminate('Tiempo de preparación agotado'), limits.preparation)};
    const fail = error => {
      if (worker !== active) return;
      if (!finish({phase: 'infrastructure', error}, true)) terminate(error);
    };
    active.addEventListener('error', event => fail(event.message || 'El Worker de C# falló'));
    active.addEventListener('messageerror', () => fail('El Worker devolvió un mensaje inválido'));
    active.addEventListener('message', ({data}) => {
      if (worker !== active) return;
      if (data?.type === 'error') {fail(data.error); return;}
      if (data?.type === 'ready' && preparation) {
        clearTimeout(preparation.timer);
        preparation = undefined;
        prepared = data;
        resolve(data);
      }
      if (data?.type === 'completion' && analysis?.id === data.id) finishAnalysis(data.failed ? null : {suggestions: data.result});
      if (!pending || pending.id !== data?.id) return;
      if (data.type === 'executing' && pending.stage === 'compiling') {
        clearTimeout(pending.timer);
        pending.stage = 'executing';
        pending.timer = setTimeout(() => finish({phase: 'timeout', stage: 'execution'}, true), limits.execution);
        pending.onExecuting?.();
      }
      if (data.type === 'result') finish(data.result);
    });
    try {active.postMessage({type: 'prepare'});} catch (error) {fail(error.message);}
    return promise;
  }

  function run(source, input, onExecuting) {
    const draft = probeInput(source, input);
    if (!prepared || pending) throw new Error('El Worker debe estar preparado y libre');
    const id = ++sequence;
    const {promise, resolve} = Promise.withResolvers();
    pending = {id, resolve, stage: 'compiling', onExecuting,
      timer: setTimeout(() => finish({phase: 'timeout', stage: 'compilation'}, true), limits.compilation)};
    try {worker.postMessage({type: 'run', id, draft});}
    catch (error) {finish({phase: 'infrastructure', error: error.message}, true);}
    return promise;
  }

  function complete(source, position) {
    if (!prepared || pending || analysis || typeof source !== 'string' || utf8.encode(source).length > 64 * 1024
      || !Number.isInteger(position) || position < 0 || position > source.length) return Promise.resolve(null);
    const id = ++sequence;
    const {promise, resolve} = Promise.withResolvers();
    // Un análisis lento vence para el editor. Su respuesta libera la plaza del Worker.
    analysis = {id, resolve, timer: setTimeout(() => resolve(null), 1_000)};
    try {worker.postMessage({type: 'complete', id, source, position});}
    catch {finishAnalysis(null);}
    return promise;
  }

  return {prepare, run, complete, cancel: () => finish({phase: 'cancelled'}, true), phase: () => pending?.stage,
    reset() {if (!finish({phase: 'cancelled'}, true)) terminate('Worker reiniciado');}};
}
