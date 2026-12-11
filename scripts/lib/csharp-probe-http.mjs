import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {maxAssetBytes, sha256} from './csharp-probe-assets.mjs';

export const frameCsp = app => `default-src 'none'; script-src 'self'; worker-src 'self'; connect-src 'self'; frame-ancestors ${app}; base-uri 'none'`;
export const appCsp = runtime => `default-src 'none'; script-src 'self'; frame-src ${runtime}; frame-ancestors 'none'; base-uri 'none'`;

export function runtimePolicy(app, runtime, paths, root = '/') {
  const modules = new Set([root + 'resources.mjs', ...Array.from(paths).filter(path =>
    path.startsWith(root + '_framework/') && /\.[cm]?js$/.test(path))]);
  const allowed = Array.from(modules, path => runtime + path).join(' ');
  // WebKit aplica worker-src a los imports estáticos del Worker de módulo.
  const worker = `default-src 'none'; script-src 'wasm-unsafe-eval' ${allowed}; connect-src 'none'; worker-src ${allowed}; base-uri 'none'`;
  const frame = frameCsp(app);
  return path => path === root + 'worker.mjs' || modules.has(path) ? worker : frame;
}

function mime(path) {
  if (path === '/' || path.endsWith('.html')) return 'text/html; charset=utf-8';
  if (/\.[cm]?js$/.test(path)) return 'text/javascript; charset=utf-8';
  if (path.endsWith('.wasm')) return 'application/wasm';
  if (path.endsWith('.json')) return 'application/json';
  return 'application/octet-stream';
}

export function probeHandler(paths, policy) {
  return (request, response) => {
    const path = request.url;
    const method = request.method;
    if (method !== 'GET' && method !== 'HEAD') {response.writeHead(405).end(); return;}
    const entry = paths.get(path);
    if (!entry) {response.writeHead(404).end(); return;}
    const gzip = entry.gzip && /(?:^|,|\s)gzip(?:,|\s|$)/i.test(request.headers['accept-encoding'] ?? '');
    const body = gzip ? entry.gzip : entry.body;
    response.writeHead(200, {'Content-Type': mime(path), 'Content-Length': body.length,
      'Content-Security-Policy': policy(path), 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
      'Cache-Control': path.startsWith('/_framework/') ? 'public, max-age=31536000, immutable' : 'no-store',
      ...(entry.gzip ? {Vary: 'Accept-Encoding'} : {}), ...(gzip ? {'Content-Encoding': 'gzip'} : {})});
    response.end(method === 'HEAD' ? undefined : body);
  };
}

function listen() {
  const server = createServer();
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

export async function withCsharpProbeServer({directory, manifest}, run) {
  const runtimePaths = new Map();
  for (const entry of manifest.assets) {
    const {path, sha256: hash, bytes, gzipped, httpBytes} = entry;
    if (!/^_framework\/[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_.-]+)*$/.test(path) || path.split('/').includes('..')) {
      throw new Error('Ruta fuera del inventario de C#');
    }
    const body = await readFile(join(directory, path));
    if (body.length !== bytes || body.length > maxAssetBytes || sha256(body) !== hash) throw new Error('Integridad de ' + path);
    const gzip = gzipped ? await readFile(join(directory, path + '.gz')) : undefined;
    if (gzip && (gzip.length !== httpBytes || !gunzipSync(gzip, {maxOutputLength: bytes}).equals(body))) {
      throw new Error('Integridad de la compresión de ' + path);
    }
    runtimePaths.set('/' + path, {body, gzip});
  }
  for (const name of ['manifest.json', 'frame.html', 'frame.mjs', 'worker.mjs', 'controller.mjs', 'engine.mjs', 'resources.mjs']) {
    runtimePaths.set('/' + name, {body: await readFile(join(directory, name))});
  }

  const site = await listen();
  let sandbox;
  try {
    sandbox = await listen();
    const app = 'http://127.0.0.1:' + site.address().port;
    const runtime = 'http://127.0.0.1:' + sandbox.address().port;
    sandbox.on('request', probeHandler(runtimePaths, runtimePolicy(app, runtime, runtimePaths.keys())));
    const html = '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
      + '<title>Medición de C#</title><button>Abrir prototipo</button><iframe title="Prototipo C#" hidden sandbox="allow-scripts allow-same-origin"'
      + ` data-src="${runtime}/frame.html"></iframe><script type="module" src="/open.mjs"></script></html>`;
    const open = `document.querySelector('button').addEventListener('click', () => {
      const frame = document.querySelector('iframe');
      frame.src = frame.dataset.src;
      frame.hidden = false;
    }, {once: true});`;
    site.on('request', probeHandler(new Map([['/', {body: Buffer.from(html)}], ['/open.mjs', {body: Buffer.from(open)}]]), () => appCsp(runtime)));
    return await run({app, runtime});
  } finally {
    sandbox?.closeAllConnections();
    sandbox?.close();
    site.closeAllConnections();
    site.close();
  }
}
