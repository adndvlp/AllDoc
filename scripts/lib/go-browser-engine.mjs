import {goAnalysis, goAssets, goTarget, goVersion, readAsset, sourceLimit, stages} from './go-browser-contract.mjs';

const encoder = new TextEncoder();

export function goCompletionInput(source, position) {
  if (typeof source !== 'string' || !Number.isSafeInteger(position) || position < 0 || position > source.length
    || encoder.encode(source).length > sourceLimit) return null;
  const before = source.slice(0, position);
  const prefix = /[\p{L}\p{Nd}_]*$/u.exec(before)[0];
  const suffix = /^[\p{L}\p{Nd}_]*/u.exec(source.slice(position))[0];
  const from = position - prefix.length;
  const to = position + suffix.length;
  const start = source.slice(0, from);
  return {from, to, prefix, offset: encoder.encode(start).length,
    source: start + 'allDocCompletion' + source.slice(to)};
}

export function createGoEngine() {
  const preparation = {};
  let loading;
  let job;
  let analysis;

  function stop(task) {
    if (!task) return;
    task.cancelled = true;
    task.finish?.({cancelled: true});
  }

  async function prepare(signal = new AbortController().signal, report = () => {}) {
    const started = performance.now();
    loading ??= (async () => {
      const deadline = AbortSignal.any([signal, AbortSignal.timeout(30_000)]);
      const fetchResource = path => fetch(new URL(path, import.meta.url), {credentials: 'omit', redirect: 'error', signal: deadline});
      const response = await fetchResource('manifest.json');
      if (!response.ok) throw new Error('No se pudo abrir el manifiesto de Go');
      const manifest = await response.json();
      if (manifest.versionTag !== 'go' + goVersion || manifest.target !== goTarget
        || !Array.isArray(manifest.assets) || manifest.assets.map(asset => asset.name).join() !== goAssets.join()) throw new Error('Manifiesto Go incompatible');
      const total = manifest.assets.reduce((bytes, asset) => bytes + asset.compressedBytes, 0);
      let loaded = 0;
      const binaries = {};
      for (const asset of manifest.assets) {
        const bytes = await readAsset(asset, fetchResource);
        binaries[asset.name] = asset.name === 'library' ? bytes : await WebAssembly.compile(bytes);
        deadline.throwIfAborted();
        loaded += asset.compressedBytes;
        report({loaded, total});
      }
      const warm = await runStage('warmup', {}, 3_000, preparation);
      deadline.throwIfAborted();
      if (!warm.ready) throw new Error(warm.infrastructure || 'No se pudo preparar el Worker de Go');
      return binaries;
    })().catch(error => {loading = undefined; throw error;});
    await loading;
    return performance.now() - started;
  }

  function runStage(stage, input, timeout, task) {
    return new Promise(resolve => {
      let timer;
      const worker = new Worker(new URL('go-browser-worker.mjs', import.meta.url), {type: 'module'});
      const finish = result => {
        clearTimeout(timer);
        worker.terminate();
        if (task.finish === finish) task.finish = undefined;
        resolve(result);
      };
      task.finish = finish;
      timer = setTimeout(() => finish({timeout: true}), timeout);
      worker.onmessage = ({data}) => finish(data);
      worker.onerror = event => {
        event.preventDefault();
        finish({infrastructure: event.message || 'No se pudo iniciar el Worker de Go'});
      };
      try {worker.postMessage({stage, ...input});}
      catch (error) {finish({infrastructure: error.message});}
    });
  }

  async function run(source, phase = () => {}, execution) {
    if (job) throw new Error('Ya hay una ejecución de Go en curso');
    if (encoder.encode(source).length > sourceLimit) return {phase: 'rejected', detail: 'main.go supera 64 KiB'};
    const task = {cancelled: false};
    job = task;
    stop(analysis);
    try {
      const preparationMs = await prepare();
      const binaries = await loading;
      const deadline = performance.now() + stages.compile.timeout;
      let object;
      const measurements = {};
      for (const [stage, name] of [['check', 'checker'], ['compile', 'compile'], ['link', 'link'], ['execute']]) {
        if (task.cancelled) return {phase: 'cancelled', stage, measurements};
        const timeout = stage === 'execute' ? stages.execute.timeout : Math.min(stages[stage].timeout, deadline - performance.now());
        if (timeout <= 0) return {phase: 'timeout', stage, measurements};
        phase(stage);
        const library = stage === 'compile' || stage === 'link' ? binaries.library : undefined;
        const {artifact, ...result} = await runStage(stage, {module: binaries[name], source, library, object,
          ...(stage === 'execute' && {execution})}, timeout, task);
        if (task.cancelled || result.cancelled) return {phase: 'cancelled', stage, measurements};
        const {ms, memoryBytes} = result;
        if (ms !== undefined) measurements[stage] = {ms, memoryBytes};
        if (result.timeout) return {phase: 'timeout', stage, measurements};
        if (result.infrastructure) return {phase: 'infrastructure', stage, detail: result.infrastructure, measurements};
        if (result.exit !== 0 || stage === 'execute') {
          return {phase: stage, preparationMs, measurements, ...result};
        }
        if ((stage === 'compile' || stage === 'link') && !artifact) {
          return {phase: 'infrastructure', stage, detail: 'Go no produjo el archivo previsto', measurements};
        }
        object = artifact;
      }
    } finally {job = undefined;}
  }

  async function complete(source, position) {
    const input = goCompletionInput(source, position);
    if (!input || job || analysis) return null;
    const task = {cancelled: false};
    analysis = task;
    try {
      await prepare();
      if (task.cancelled) return null;
      const {analyzer, library} = await loading;
      if (task.cancelled) return null;
      const {exit, stdout, truncated} = await runStage('analyze', {...input, module: analyzer, library}, goAnalysis.timeout, task);
      if (task.cancelled || exit !== 0 || truncated) return null;
      const items = JSON.parse(stdout);
      return {from: input.from, to: input.to, items};
    } finally {analysis = undefined;}
  }

  function cancel() {
    stop(job);
    stop(analysis);
    preparation.finish?.({cancelled: true});
  }

  return {prepare, run, complete, cancel};
}
