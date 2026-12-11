import {controlProbe} from './controller.mjs';

async function preload(base, signal, progress) {
  const response = await fetch(new URL('manifest.json', base), {credentials: 'omit', signal});
  if (!response.ok) throw new Error('Manifiesto de C# no disponible');
  const {assets} = await response.json();
  if (!Array.isArray(assets) || !assets.length || assets.length > 500) throw new Error('Inventario de C# inválido');
  const bin = assets.filter(asset => !/\.[cm]?js$/.test(asset.path));
  let loaded = 0;
  const total = bin.reduce((sum, asset) => sum + asset.bytes, 0);
  if (!Number.isSafeInteger(total) || total <= 0 || total > 128 * 1024 ** 2) throw new Error('Tamaño del entorno de C# inválido');
  const entries = [];
  for (let index = 0; index < bin.length; index += 6) {
    entries.push(...await Promise.all(bin.slice(index, index + 6).map(async asset => {
      if (!/^_framework\/[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_.-]+)*$/.test(asset.path)
        || asset.path.split('/').some(part => part === '..' || part === '.')) throw new Error('Ruta de recurso inválida');
      const transfer = await fetch(new URL(asset.path, base), {credentials: 'omit', signal});
      if (!transfer.ok) throw new Error('Descarga incompleta: ' + asset.path);
      const bytes = await transfer.arrayBuffer();
      const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), byte => byte.toString(16).padStart(2, '0')).join('');
      if (bytes.byteLength !== asset.bytes || hash !== asset.sha256) throw new Error('Integridad incorrecta: ' + asset.path);
      loaded += bytes.byteLength;
      progress?.({loaded, total});
      return [asset.path, bytes];
    })));
  }
  return entries;
}

export function createCsharpEngine(base = new URL('./', import.meta.url)) {
  let resources;
  const controller = controlProbe(() => {
    const worker = new Worker(new URL('worker.mjs', base), {type: 'module'});
    worker.postMessage({type: 'resources', entries: resources});
    return worker;
  });
  return {...controller, async prepare(signal, progress) {
    const deadline = signal ? AbortSignal.any([signal, AbortSignal.timeout(45_000)]) : AbortSignal.timeout(45_000);
    const stop = () => controller.reset();
    deadline.addEventListener('abort', stop, {once: true});
    try {
      deadline.throwIfAborted();
      resources ??= await preload(base, deadline, progress);
      deadline.throwIfAborted();
      return await controller.prepare();
    } finally {deadline.removeEventListener('abort', stop);}
  }};
}
