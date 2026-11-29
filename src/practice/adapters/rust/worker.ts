import type {RunRequest} from '../../contracts.ts';
import {isBridgeRequest, type BridgeReply} from '../../isolation/messages.ts';
import {rustAssetPath, rustFile, rustSchema} from './environment.ts';
import {rustEvents} from './events.ts';

type Part = {path: string; bytes: number; sha256: string};
type Asset = {name: string; bytes: number; sha256: string; parts: Part[]};
type Engine = {
  initEngine(input: {module: WebAssembly.Module; bundle: ArrayBuffer}): Promise<void>;
  runJob(input: {source: string}, status: (text: string) => void): Promise<unknown>;
};

const base = new URL(rustAssetPath, location.href);
const digest = async (bytes: Uint8Array<ArrayBuffer>) =>
  Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), byte => byte.toString(16).padStart(2, '0')).join('');

async function loadAsset(asset: Asset, name: string) {
  if (asset?.name !== name || !Number.isSafeInteger(asset.bytes) || asset.bytes <= 0 || asset.bytes > 100 * 1024 ** 2
    || !Array.isArray(asset.parts) || asset.parts.length > 7) throw new Error('Manifiesto de Rust incompatible');
  const bytes = new Uint8Array(asset.bytes);
  let offset = 0;
  for (const [index, part] of asset.parts.entries()) {
    if (part.path !== name + '.part-' + index || !Number.isSafeInteger(part.bytes)
      || part.bytes <= 0 || part.bytes > 16 * 1024 ** 2 || offset + part.bytes > bytes.length) {
      throw new Error('Parte del compilador Rust incompatible');
    }
    const response = await fetch(new URL(part.path, base), {credentials: 'omit', redirect: 'error'});
    if (!response.ok) throw new Error('No se pudo descargar ' + name);
    const chunk = new Uint8Array(await response.arrayBuffer());
    if (chunk.length !== part.bytes || await digest(chunk) !== part.sha256) throw new Error('Parte alterada del compilador Rust');
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  if (offset !== bytes.length || await digest(bytes) !== asset.sha256) throw new Error('Integridad incorrecta del compilador Rust');
  return bytes.buffer;
}

async function loadEngine(): Promise<Engine> {
  const response = await fetch(new URL('manifest.json', base), {credentials: 'omit', redirect: 'error'});
  if (!response.ok) throw new Error('Compilador Rust no disponible en este origen');
  const manifest = await response.json();
  if (manifest.release !== 'artifacts-test-7' || manifest.target !== 'wasm32-wasip1' || manifest.edition !== '2024') {
    throw new Error('Versión del compilador Rust incompatible');
  }
  const engine = await import(/* webpackIgnore: true */ new URL('weblings/engine.js', base).href) as Engine;
  const module = await WebAssembly.compile(await loadAsset(manifest.assets[0], 'rustc.wasm'));
  const bundle = await loadAsset(manifest.assets[1], 'sysroot-wasip1.bundle');
  await engine.initEngine({module, bundle});
  return engine;
}

type Payload = Omit<Extract<BridgeReply, {kind: 'result'}>, 'version' | 'session' | 'id'>
  | Omit<Extract<BridgeReply, {kind: 'failure'}>, 'version' | 'session' | 'id'>
  | Omit<Extract<BridgeReply, {kind: 'event'}>, 'version' | 'session' | 'id'>;
let engine: Engine | null = null;
let session: string | undefined;
let busy = false;
self.onmessage = ({data}: MessageEvent) => {
  if (!data || typeof data.session !== 'string' || !isBridgeRequest(data, session ?? data.session)) return;
  const reply = (payload: Payload) => self.postMessage({version: 1, session: data.session, id: data.id, ...payload});
  if (busy) {reply({kind: 'failure', message: 'Rust está ocupado'}); return;}
  busy = true;
  void (async () => {
    if (data.command === 'init' && !engine) {
      const {profile} = data.payload as import('../../contracts.ts').RuntimeContext;
      if (profile.runtimeId !== 'rust-wasip1') throw new Error('Contexto de Rust incompatible');
      session = data.session;
      engine = await loadEngine();
    } else if (!engine) throw new Error('Rust sin inicializar');
    else if (data.command === 'inspect') {reply({kind: 'result', value: rustSchema}); return;}
    else if (data.command === 'run') {
      const request = data.payload as RunRequest;
      if (request.entryFile !== rustFile || request.files[0]?.languageId !== 'rust') throw new Error('Rust requiere main.rs');
      const outcome = await engine.runJob({source: request.files[0].content}, () => {});
      for (const event of rustEvents(request, outcome)) reply({kind: 'event', event});
    } else if (data.command !== 'reset') throw new Error('Comando de Rust no disponible');
    reply({kind: 'result'});
  })().catch(error => reply({kind: 'failure', message: String(error instanceof Error ? error.message : error).slice(0, 4000)}))
    .finally(() => {busy = false;});
};
