import {createHash} from 'node:crypto';
import {mkdir, readFile, rename, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {brotliCompressSync, gzipSync} from 'node:zlib';

export const probeDirectory = fileURLToPath(new URL('../../tmp/asm-browser-probe/', import.meta.url));
export const playgroundRevision = '9aabe1b9e39cd7369c752d984ef4e9bed1896df3';
export const blinkRevision = '2a8d1161bc1d921ee2d4132ef811a44c39f81867';
export const nasmRevision = '97baa411775b48963826d437ce51f796263f7246';
export const singleAssetLimit = 25 * 1024 ** 2;
export const assets = [
  {name: 'blinkenlib.mjs', source: 'blinkenlib.js', blob: '679840199cc05d8bac4ccd4da51c6d9978d7ada3', format: 'js'},
  {name: 'blinkenlib.wasm', source: 'blinkenlib.wasm', blob: '5ba7d769bb5a80fdebbe35366cecdee643587f51', format: 'wasm'},
  {name: 'nasm.elf', source: 'assemblers/nasm.3.00.elf', blob: '99fb08ef038abd15e1e71caeafc46a7be507bbe4', format: 'elf'},
  {name: 'ld.elf', source: 'assemblers/gnu-ld.2.43.50.elf', blob: '6f60a5ac9e33bce23811d1d1074ac8f765fd90d1', format: 'elf'},
];

export function verifyAsset(asset, binary) {
  if (!binary.length || binary.length > singleAssetLimit) throw new Error('Tamaño inválido de ' + asset.name);
  const blob = createHash('sha1').update(`blob ${binary.length}\0`).update(binary).digest('hex');
  if (blob !== asset.blob) throw new Error('Error de integridad en ' + asset.name);
  if (asset.format === 'wasm' && !WebAssembly.validate(binary)) throw new Error('WASM inválido');
  if (asset.format === 'elf'
      && (binary.subarray(0, 6).toString('hex') !== '7f454c460201' || binary.readUInt16LE(18) !== 62)) {
    throw new Error('Se requiere ELF64 x86-64 en ' + asset.name);
  }
  return {name: asset.name, blob, bytes: binary.length, sha256: createHash('sha256').update(binary).digest('hex'),
    gzipBytes: gzipSync(binary, {level: 9}).length, brotliBytes: brotliCompressSync(binary).length};
}

export async function prepareAssets(directory = join(probeDirectory, 'assets'), {includeLinker = true} = {}) {
  await mkdir(directory, {recursive: true});
  const inventory = [];
  for (const asset of assets) {
    if (!includeLinker && asset.name === 'ld.elf') continue;
    const path = join(directory, asset.name);
    const url = `https://raw.githubusercontent.com/robalb/x86-64-playground/${playgroundRevision}/webapp/src/assets/${asset.source}`;
    let binary = await readFile(path).catch(error => {
      if (error.code !== 'ENOENT') throw error;
    });
    if (binary) {
      inventory.push({...verifyAsset(asset, binary), url});
      continue;
    }
    const response = await fetch(url, {signal: AbortSignal.timeout(60_000)}).catch(error => {
      throw new Error(`${asset.name}: ${error.cause?.code ?? error.message}`);
    });
    if (!response.ok) throw new Error(`${asset.name}: HTTP ${response.status}`);
    binary = Buffer.from(await response.arrayBuffer());
    inventory.push({...verifyAsset(asset, binary), url});
    await writeFile(path + '.tmp', binary);
    await rename(path + '.tmp', path);
  }
  return {playgroundRevision, blinkRevision, nasmRevision, files: inventory};
}
