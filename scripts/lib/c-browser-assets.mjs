import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, readdir, readFile, rename, rm, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {capLinearMemory, wasmPageBytes} from './asm-browser-limits.mjs';
import {isSysrootPath, partLimit} from './c-browser-contract.mjs';
import {prepareBrowserWasiShim, revision, sha256} from './rust-browser-assets.mjs';

export const directory = fileURLToPath(new URL('../../tmp/c-browser-probe/', import.meta.url));
export const cppDirectory = fileURLToPath(new URL('../../tmp/cpp-browser-probe/', import.meta.url));
export const version = '0.1.1';
export const cEngineFiles = ['c-browser-engine.mjs', 'c-browser-compiler.mjs', 'c-browser-guest.mjs',
  'c-browser-contract.mjs', 'c-browser-input.mjs', 'c-browser-project.mjs', 'c-browser-files.mjs', 'c-browser-vfs.mjs', 'asm-browser-limits.mjs'];
const archiveName = 'browsercc-' + version + '.tgz';
const toolMemory = 224 * 1024 ** 2;

export function packFiles(files) {
  const seen = new Set();
  const index = files.map(([path, bytes]) => {
    if (!isSysrootPath(path) || seen.has(path)) throw new Error('Ruta inválida o repetida en el sysroot: ' + path);
    seen.add(path);
    return [path, bytes.byteLength];
  });
  const header = Buffer.from(JSON.stringify(index));
  const size = Buffer.alloc(4);
  size.writeUInt32LE(header.length);
  return Buffer.concat([size, header, ...files.map(([, bytes]) => bytes)]);
}

export async function splitCompressedAsset(destination, name, bytes, partBytes = partLimit) {
  if (!Number.isInteger(partBytes) || partBytes < 1 || partBytes > partLimit) throw new Error('Límite de parte inválido');
  const compressed = gzipSync(bytes, {level: 6});
  const parts = [];
  for (let offset = 0; offset < compressed.length; offset += partBytes) {
    const chunk = compressed.subarray(offset, offset + partBytes);
    const hash = sha256(chunk);
    const path = `${name}-${hash}.gz.part-${parts.length}`;
    await writeFile(join(destination, path), chunk);
    parts.push({path, bytes: chunk.length, sha256: hash});
  }
  return {name, bytes: bytes.length, sha256: sha256(bytes), compressedBytes: compressed.length, parts};
}

// Conserva el CRT, libc, libm, builtins y las cabeceras de Clang/WASI sin el PCH ni libc++.
function omitted(path) {
  return path === 'include/c++' || path.startsWith('include/c++/')
    || /(?:^|\/)c\+\+(?:\/|$)|(?:^|\/)libc\+\+(?:abi)?\.a$|(?:^|\/)bits\/stdc\+\+\.h$|\.pch$/.test(path);
}

async function collectTree(root, parents, files, notices, cpp) {
  const entries = await readdir(join(root, parents), {withFileTypes: true});
  entries.sort((left, right) => left.name < right.name ? -1 : left.name > right.name ? 1 : 0);
  for (const entry of entries) {
    const path = parents ? parents + '/' + entry.name : entry.name;
    if (cpp ? path.endsWith('.pch') : omitted(path)) continue;
    if (entry.isDirectory()) await collectTree(root, path, files, notices, cpp);
    else if (entry.isFile() && isSysrootPath(path)) files.push([path, await readFile(join(root, path))]);
    else if (entry.isFile() && /license|notice|copying/i.test(path)) notices.push([path, await readFile(join(root, path), 'utf8')]);
    else if (!entry.isFile()) throw new Error('Tipo de entrada inesperado en el sysroot: ' + path);
  }
}

function extractMember(archive, name) {
  return execFileSync('tar', ['-xOf', archive, name], {maxBuffer: 60 * 1024 ** 2});
}

async function packageDigest(path) {
  const archive = await readFile(path);
  return 'sha512-' + createHash('sha512').update(archive).digest('base64');
}

async function lockDigest() {
  const lock = await readFile(new URL('../../specs/verification/c-point-3/browsercc-integrity.txt', import.meta.url), 'utf8');
  const expected = lock.trim();
  if (!/^sha512-[A-Za-z\d+/]{86}==$/.test(expected)) throw new Error('Falta fijar la integridad SHA-512 de browsercc');
  return expected;
}

export async function prepareCAssets(standard = 'c17') {
  if (standard !== 'c17' && standard !== 'c++20') throw new Error('Estándar incompatible');
  const cpp = standard === 'c++20';
  const destination = cpp ? cppDirectory : directory;
  const dist = join(destination, 'dist');
  const archive = join(directory, archiveName);
  const integrity = await lockDigest();
  await mkdir(directory, {recursive: true});
  let digest = await packageDigest(archive).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  if (digest == null) {
    execFileSync('npm', ['pack', 'browsercc@' + version, '--pack-destination', directory, '--silent'], {stdio: 'inherit'});
    digest = await packageDigest(archive);
  }
  if (digest !== integrity) throw new Error('Integridad incorrecta de ' + archiveName);
  await mkdir(dist, {recursive: true});
  const temporary = await mkdtemp(join(destination, 'extract-'));
  try {
    const packaging = JSON.parse(extractMember(archive, 'package/package.json'));
    if (packaging.name !== 'browsercc' || packaging.version !== version) throw new Error('Paquete browsercc incompatible');
    const root = join(temporary, 'sysroot.tar');
    await writeFile(root, extractMember(archive, 'package/dist/sysroot.tar'));
    const sysroot = join(temporary, 'sysroot');
    await mkdir(sysroot);
    execFileSync('tar', ['-xf', root, '-C', sysroot]);
    const files = [];
    const notices = [];
    await collectTree(sysroot, '', files, notices, cpp);
    const assets = [];
    const scripts = [];
    for (const name of ['clang', 'lld']) {
      const upstream = extractMember(archive, 'package/dist/' + name + '.wasm');
      const bounded = capLinearMemory(upstream, toolMemory / wasmPageBytes);
      assets.push({...await splitCompressedAsset(dist, name, bounded), upstreamSha256: sha256(upstream)});
      const path = name + '.js';
      const bytes = extractMember(archive, 'package/dist/' + path);
      await writeFile(join(dist, path), bytes);
      scripts.push({path, bytes: bytes.length, sha256: sha256(bytes)});
    }
    assets.push({...await splitCompressedAsset(dist, 'sysroot', packFiles(files)), upstreamSha256: sha256(await readFile(root))});
    const license = [extractMember(archive, 'package/LICENSE'),
      Buffer.from(notices.map(([path, text]) => '\n\n' + path + '\n' + text).join(''))];
    if (cpp) {
      const shared = await readFile(new URL('../../specs/c/browser-licenses.txt', import.meta.url), 'utf8');
      const components = shared.indexOf('--- llvm/llvm-project/LICENSE.TXT ---');
      if (components === -1) throw new Error('Faltan los avisos de la toolchain');
      license.push(Buffer.from('\n\nAllDoc · Prototipo C++20\n'
        + 'libc++/libc++abi 19.1.5: https://github.com/llvm/llvm-project/tree/llvmorg-19.1.5\n\n' + shared.slice(components)));
    }
    const noticeBytes = Buffer.concat(license);
    const licensePath = 'licenses.txt';
    await writeFile(join(dist, licensePath), noticeBytes);
    const manifest = {version, integrity, target: 'wasm32-unknown-wasi', standard,
      clang: '20.1.2', wasiSdk: '25.0', toolMemory, sysrootFiles: files.length, assets, scripts,
      shimRevision: revision, shim: await prepareBrowserWasiShim(dist),
      license: {path: licensePath, bytes: noticeBytes.length, sha256: sha256(noticeBytes)}};
    const output = join(dist, 'manifest.json');
    await writeFile(output + '.tmp', JSON.stringify(manifest, null, 2) + '\n');
    await rename(output + '.tmp', output);
    return manifest;
  } finally {
    await rm(temporary, {recursive: true, force: true});
  }
}

export async function publishCAssets(write, prefix, standard = 'c17') {
  if (standard !== 'c17' && standard !== 'c++20') throw new Error('Estándar incompatible');
  const cpp = standard === 'c++20';
  const label = cpp ? 'C++20' : 'C17';
  const dist = join(cpp ? cppDirectory : directory, 'dist');
  const manifest = JSON.parse(await readFile(join(dist, 'manifest.json'), 'utf8').catch(error => {
    if (error.code === 'ENOENT') throw new Error(cpp ? 'Falta preparar C++. Ejecuta npm run prepare:cpp:browser'
      : 'Falta preparar C. Ejecuta npm run prepare:c:browser');
    throw error;
  }));
  if (manifest.version !== version || manifest.integrity !== await lockDigest() || manifest.standard !== standard
    || manifest.clang !== '20.1.2' || manifest.target !== 'wasm32-unknown-wasi' || manifest.shimRevision !== revision) {
    throw new Error('Manifiesto del compilador ' + label + ' incompatible');
  }
  const binaries = manifest.assets.flatMap(asset => asset.parts);
  const code = [...manifest.scripts, ...manifest.shim];
  for (const item of [...binaries, ...code, manifest.license]) {
    if (!/^(?:[\w-]+\/)*[\w.-]+$/.test(item.path) || item.path.split('/').some(segment => segment === '.' || segment === '..')) {
      throw new Error('Ruta de recurso ' + label + ' incompatible');
    }
    const bytes = await readFile(join(dist, item.path));
    if (bytes.length !== item.bytes || sha256(bytes) !== item.sha256 || bytes.length > partLimit) {
      throw new Error('Integridad incorrecta en ' + item.path);
    }
    if (!cpp && item === manifest.license) {
      const notices = await readFile(new URL('../../specs/c/browser-licenses.txt', import.meta.url));
      await write(prefix + item.path, Buffer.concat([bytes, Buffer.from('\n\n'), notices]));
    } else await write(prefix + item.path, bytes);
  }
  for (const file of cEngineFiles) await write(prefix + file, await readFile(new URL('./' + file, import.meta.url)));
  await write(prefix + 'manifest.json', JSON.stringify({
    version: manifest.version, clang: manifest.clang, standard: manifest.standard, target: manifest.target, assets: manifest.assets,
  }) + '\n');
  return binaries.map(asset => prefix + asset.path);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const manifest = await prepareCAssets();
    const bytes = manifest.assets.reduce((total, asset) => total + asset.compressedBytes, 0);
    console.log('C17 preparado, ' + (bytes / 1024 ** 2).toFixed(1) + ' MiB comprimidos');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
