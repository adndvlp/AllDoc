import {spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {mkdir, readFile, rename, writeFile} from 'node:fs/promises';
import {basename, dirname, join} from 'node:path';
import {pipeline} from 'node:stream/promises';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {createZstdDecompress} from 'node:zlib';
import {webLingsEngine} from './rust-browser-output.mjs';

export const evidenceDirectory = fileURLToPath(new URL('../../tmp/rust-browser-probe/', import.meta.url));
export const revision = 'd0cd7a9f3af7d8249b3948ac0e19d2afc0d01633';
export const release = 'artifacts-test-7';
const pagesLimit = 25 * 1024 ** 2;
const archives = [
  {name: 'rustc-wasm.tar.zst', member: 'rustc.wasm', magic: '\x00asm', sha256: 'a96f6d53afff3c95d6387def27f6ddb53a02575679dc6c981d60797c32dcd022', contentHash: '41412081eefc3e08ec5664ed0748902a7e575e1f267898dcc64d412702df7e83'},
  {name: 'wasip1-sysroot.tar.zst', member: 'sysroot-wasip1.bundle', magic: 'RIWB1\n', sha256: '4eedff7b0cd4330bfe226734b67751a97fac5572ac55392e93f9d3e4886a277d', contentHash: '6dba13d6077cb7936ed6661cd1087bc9e92dc1d8b35903ecf22881c97ac3980b'},
];
const workerFiles = {
  'worker.js': '0a3e85ea7e52db6baed2a1f26d62ad4fdead07a9',
  'vendor/browser_wasi_shim/index.js': 'ee618558c431843a728588303a7808d2db440603',
  'vendor/browser_wasi_shim/wasi.js': '2e0f610121bb58e667b283a8102773ec0d272be6',
  'vendor/browser_wasi_shim/fd.js': '28382033801bad9ed6a6ff2d09fe2b5c4affd487',
  'vendor/browser_wasi_shim/fs_mem.js': '230a3a1e887c42f8be4b64aeb42604bd2823ab1f',
  'vendor/browser_wasi_shim/fs_opfs.js': '271958e6339cb6779209325083f4fd777440afce',
  'vendor/browser_wasi_shim/strace.js': 'f7eea1c5b039ff68058c42fd450a485c5807969e',
  'vendor/browser_wasi_shim/wasi_defs.js': '73156d7e1526a819c4942ce9aecfea66feb7bf20',
  'vendor/browser_wasi_shim/debug.js': 'bba3e42cc17b2d8ceb9fa337bb1482c358864421',
};

export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const gitHash = bytes => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');

export function findArchiveMember(listing, filename) {
  const matches = listing.split('\n').filter(path => basename(path) === filename);
  if (matches.length !== 1 || !/^(?:\.\/)?(?:[\w-]+\/)*[\w.-]+$/.test(matches[0])) {
    throw new Error('El archivo publicado debe contener una ruta válida y única para ' + filename);
  }
  return matches[0];
}

export async function splitAsset(directory, name, bytes, partBytes = 16 * 1024 ** 2) {
  const parts = [];
  for (let at = 0; at < bytes.length; at += partBytes) {
    const content = bytes.subarray(at, at + partBytes);
    const path = name + '.part-' + parts.length;
    await writeFile(join(directory, path), content);
    parts.push({path, bytes: content.length, sha256: sha256(content)});
  }
  return {name, bytes: bytes.length, sha256: sha256(bytes), parts};
}

export async function prepareBrowserWasiShim(destination) {
  const shim = [];
  for (const file of ['debug.js', 'fd.js', 'fs_mem.js', 'wasi.js', 'wasi_defs.js']) {
    const name = 'vendor/browser_wasi_shim/' + file;
    const blob = workerFiles[name];
    const upstream = 'https://raw.githubusercontent.com/AngelOnFira/weblings/' + revision + '/app/public/' + name;
    const rustCache = join(evidenceDirectory, 'dist', 'weblings', name);
    const cached = await readFile(rustCache).catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    const path = join(destination, name);
    if (cached && gitHash(cached) === blob) {
      await mkdir(dirname(path), {recursive: true});
      await writeFile(path, cached);
    }
    const bytes = await cachedDownload(upstream, path, data => gitHash(data) === blob);
    shim.push({path: name, bytes: bytes.length, sha256: sha256(bytes), gitBlob: blob});
  }
  return shim;
}

async function cachedDownload(url, path, verify) {
  const cached = await readFile(path).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (cached && verify(cached)) return cached;
  const response = await fetch(url, {signal: AbortSignal.timeout(180_000)}).catch(error => {
    throw new Error('No se pudo descargar ' + url + ' (' + (error.cause?.code ?? error.message) + ')');
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} al descargar ${url}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!verify(bytes)) throw new Error('Integridad incorrecta al descargar ' + url);
  await mkdir(dirname(path), {recursive: true});
  await writeFile(path, bytes);
  return bytes;
}

async function runTar(archive, args) {
  const child = spawn('tar', args, {stdio: ['pipe', 'pipe', 'pipe']});
  let stderr = '';
  child.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk; });
  const completion = new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', code => code === 0 ? resolve() : reject(new Error(`tar (${code}): ${stderr.trim()}`)));
  });
  const [chunks] = await Promise.all([
    Array.fromAsync(child.stdout), completion,
    pipeline(createReadStream(archive), createZstdDecompress(), child.stdin),
  ]);
  return Buffer.concat(chunks);
}

export async function prepareRustBrowserAssets(directory = evidenceDirectory) {
  const distribution = join(directory, 'dist');
  await mkdir(distribution, {recursive: true});
  const assets = [];
  for (const archive of archives) {
    console.log('Preparando ' + archive.member);
    const url = `https://github.com/AngelOnFira/wasm-rustc/releases/download/${release}/${archive.name}`;
    const path = join(directory, archive.name);
    const compressed = await cachedDownload(url, path, bytes => sha256(bytes) === archive.sha256);
    const listing = await runTar(path, ['-tf', '-']);
    const member = findArchiveMember(listing.toString(), archive.member);
    const bytes = await runTar(path, ['-xOf', '-', member]);
    if (!bytes.subarray(0, archive.magic.length).equals(Buffer.from(archive.magic))) throw new Error('Formato incorrecto: ' + member);
    if (sha256(bytes) !== archive.contentHash) throw new Error('Rust: checksum incorrecto en ' + member);
    assets.push({...await splitAsset(distribution, archive.member, bytes), archive: archive.name,
      archiveBytes: compressed.length, archiveSha256: archive.sha256});
  }
  const worker = [];
  for (const [name, gitBlob] of Object.entries(workerFiles)) {
    const url = `https://raw.githubusercontent.com/AngelOnFira/weblings/${revision}/app/public/${name}`;
    const path = 'weblings/' + name;
    const bytes = await cachedDownload(url, join(distribution, path), content => gitHash(content) === gitBlob);
    worker.push({path, bytes: bytes.length, sha256: sha256(bytes)});
  }
  const manifest = {revision, release, target: 'wasm32-wasip1', edition: '2024', pagesLimit, assets, worker};
  const output = join(distribution, 'manifest.json');
  await writeFile(output + '.tmp', JSON.stringify(manifest, null, 2) + '\n');
  await rename(output + '.tmp', output);
  console.log('Manifiesto preparado en ' + output);
  return manifest;
}

export async function publishRustAssets(write, directory = evidenceDirectory) {
  const dist = join(directory, 'dist');
  const manifest = JSON.parse(await readFile(join(dist, 'manifest.json'), 'utf8').catch(error => {
    if (error.code === 'ENOENT') throw new Error('Falta preparar Rust. Ejecuta npm run prepare:rust:runtime');
    throw error;
  }));
  if (manifest.release !== release || manifest.revision !== revision || manifest.edition !== '2024'
    || manifest.target !== 'wasm32-wasip1' || manifest.assets?.length !== archives.length) throw new Error('Manifiesto de Rust incompatible');
  const emit = (name, bytes) => write('rust/' + release + '/' + name, bytes);
  for (const [index, archive] of archives.entries()) {
    const asset = manifest.assets[index];
    if (asset.name !== archive.member || asset.sha256 !== archive.contentHash || !Array.isArray(asset.parts)) throw new Error('Asset de Rust incompatible');
    const hash = createHash('sha256');
    let total = 0;
    for (const [index, part] of asset.parts.entries()) {
      if (part.path !== asset.name + '.part-' + index || part.bytes > 16 * 1024 ** 2) throw new Error('Parte de Rust incompatible');
      const bytes = await readFile(join(dist, part.path));
      if (bytes.length !== part.bytes || sha256(bytes) !== part.sha256) throw new Error('Parte de Rust alterada: ' + part.path);
      hash.update(bytes); total += bytes.length;
      await emit(part.path, bytes);
    }
    if (total !== asset.bytes || hash.digest('hex') !== archive.contentHash) throw new Error('Checksum de Rust incorrecto: ' + asset.name);
  }
  for (const [name, blob] of Object.entries(workerFiles)) {
    const path = 'weblings/' + name;
    const bytes = await readFile(join(dist, path));
    if (gitHash(bytes) !== blob) throw new Error('Código de Weblings alterado: ' + path);
    if (name === 'worker.js') await emit('weblings/engine.js', webLingsEngine(bytes.toString('utf8')));
    else await emit(path, bytes);
  }
  await emit('manifest.json', JSON.stringify({release, target: manifest.target, edition: manifest.edition, assets: manifest.assets}) + '\n');
  await emit('output.mjs', await readFile(new URL('./rust-browser-output.mjs', import.meta.url)));
  await emit('licenses.txt', await readFile(new URL('../../specs/rust/browser-licenses.txt', import.meta.url)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { await prepareRustBrowserAssets(); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
