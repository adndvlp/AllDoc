import {readAsset, validateSource} from './c-browser-contract.mjs';
import {readCInput} from './c-browser-input.mjs';
import {isCFileSeed} from './c-browser-files.mjs';
import {cEntryFile, cppEntryFile, isCProject} from './c-browser-project.mjs';

function openWorker(url, waitsForReady = false) {
  const worker = new Worker(url, {type: 'module'});
  let active;
  let closed = false;
  function stop(phase, error) {
    if (closed) return;
    closed = true;
    worker.terminate();
    active?.finish({phase, error});
  }
  function exchange(message, timeout, progress) {
    if (active || closed) throw new Error('Worker de C ocupado o detenido');
    return new Promise(resolve => {
      let timer;
      function deadline(ms) {
        clearTimeout(timer);
        timer = setTimeout(() => stop('timeout'), ms);
      }
      active = {
        finish(result) {clearTimeout(timer); active = undefined; resolve(result);},
        deadline, progress,
      };
      deadline(timeout);
      try {if (message) worker.postMessage(message);}
      catch (error) {stop('infrastructure', error.message);}
    });
  }
  worker.onmessage = ({data}) => {
    if (data.phase === 'executing' || data.phase === 'linking') {
      if (data.phase === 'executing') active?.deadline(2000);
      active?.progress?.(data.phase);
    } else active?.finish(data);
  };
  worker.onerror = event => {
    event.preventDefault();
    stop('infrastructure', event.message || 'No se pudo abrir el Worker de C');
  };
  return {stop, exchange, closed: () => closed, ready: waitsForReady ? exchange(undefined, 4000) : null};
}

export function createCEngine(base, standard = 'c17') {
  if (standard !== 'c17' && standard !== 'c++20') throw new Error('Estándar incompatible');
  const cpp = standard === 'c++20';
  const entry = cpp ? cppEntryFile : cEntryFile;
  const label = cpp ? 'C++20' : 'C17';
  let toolchain;
  let compiler;
  const guests = [];
  let active;
  let running;

  async function checked(result) {
    const value = await result;
    if (value.phase !== 'ready') throw new Error(value.error ?? 'No se pudo preparar el motor ' + label);
    return value;
  }
  async function startCompiler() {
    if (!toolchain) throw new Error('Compilador ' + label + ' sin preparar');
    compiler = openWorker(new URL('c-browser-compiler.mjs', base));
    const ready = await checked(compiler.exchange({action: 'prepare', standard, ...toolchain}, 15_000));
    if (ready.version !== '20.1.2') throw new Error('Versión de Clang incompatible');
    return ready;
  }
  async function reserveGuest() {
    const guest = openWorker(new URL('c-browser-guest.mjs', base), true);
    guests.push(guest);
    await checked(guest.ready);
  }
  function cancel() {
    if (running) running.cancelled = true;
    active?.stop('cancelled');
  }
  function dispose() {
    cancel();
    compiler?.stop('cancelled');
    compiler = undefined;
    for (const guest of guests.splice(0)) guest.stop('cancelled');
    toolchain = undefined;
  }
  async function prepare(signal, guestCount = 1, progress) {
    const response = await fetch(new URL('manifest.json', base), {credentials: 'omit', redirect: 'error', signal});
    if (!response.ok) throw new Error('HTTP ' + response.status + ' al preparar C');
    const {assets, version, standard: actualStandard, clang, target} = await response.json();
    if (version !== '0.1.1' || actualStandard !== standard || clang !== '20.1.2' || target !== 'wasm32-unknown-wasi'
      || !Array.isArray(assets) || assets.map(asset => asset.name).join(',') !== 'clang,lld,sysroot') {
      throw new Error('Manifiesto de C incompatible');
    }
    const bytes = {};
    let loaded = 0;
    const total = progress ? assets.reduce((sum, asset) => sum + asset.compressedBytes, 0) : 0;
    const fetchPart = path => fetch(new URL(path, base), {credentials: 'omit', redirect: 'error', signal});
    for (const asset of assets) {
      const source = await readAsset(asset, fetchPart);
      if (progress) {
        loaded += asset.compressedBytes;
        progress({loaded, total});
      }
      bytes[asset.name] = asset.name === 'sysroot' ? source : await WebAssembly.compile(source);
    }
    signal.throwIfAborted();
    toolchain = bytes;
    const abort = () => dispose();
    signal.addEventListener('abort', abort, {once: true});
    try {
      const [ready] = await Promise.all([startCompiler(), ...Array.from({length: guestCount}, () => reserveGuest())]);
      signal.throwIfAborted();
      if (cpp) return {clang: ready.version, lld: ready.lldVersion};
    } catch (error) {dispose(); throw error;}
    finally {signal.removeEventListener('abort', abort);}
  }
  async function run(source, progress, value = {}, files) {
    if (!cpp && typeof source === 'string') validateSource(source);
    const project = typeof source === 'string' ? [{path: entry, content: source}] : source;
    if (!isCProject(project, standard)) throw new Error(cpp ? 'Ruta, archivo o tamaño inválido para main.cpp'
      : 'Ruta, archivo o tamaño de proyecto C inválido');
    const input = readCInput(value);
    if (files !== undefined && (cpp || !isCFileSeed(files))) throw new Error(cpp ? 'C++20 no abre archivos del usuario' : 'Datos de C inválidos');
    if (running) throw new Error('El motor ' + label + ' está ocupado');
    const job = {cancelled: false};
    running = job;
    try {
      if (!compiler || compiler.closed()) {
        const started = startCompiler();
        active = compiler;
        await started;
      }
      if (job.cancelled) return {phase: 'cancelled'};
      active = compiler;
      progress?.('compiling');
      const {guest: wasm, ...compiled} = await compiler.exchange({action: 'compile', project}, 15_000, progress);
      if (!wasm) return compiled;
      while (guests[0]?.closed()) guests.shift();
      if (!guests.length) {
        const reserved = reserveGuest();
        active = guests[0];
        await reserved;
      }
      if (job.cancelled) return {phase: 'cancelled'};
      const guest = guests[0];
      active = guest;
      const result = await guest.exchange({action: 'execute', guest: wasm, input, files}, 4000, progress);
      return {...compiled, ...result};
    } catch (error) {
      if (job.cancelled) return {phase: 'cancelled'};
      throw error;
    } finally {active = undefined; running = undefined;}
  }
  return {prepare, run, reserveGuest, cancel, dispose};
}
