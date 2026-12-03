import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {packFiles, splitCompressedAsset} from '../scripts/lib/c-browser-assets.mjs';
import {boundedOutput, readAsset, readSysroot, sourceLimit, validateSource} from '../scripts/lib/c-browser-contract.mjs';
import {cFileBytesLimit, cFileCountLimit, cFilePath, isCFileChanges, isCFileSeed} from '../scripts/lib/c-browser-files.mjs';

test('C: un sysroot binario mantiene datos y rechaza rutas ambiguas', () => {
  const header = Buffer.from('#define example 1\n');
  const library = Buffer.from([0, 127, 128, 255]);
  const files = [['include/example.h', header], ['lib/libc.a', library]];
  const packed = packFiles(files);
  assert.deepEqual([...readSysroot(packed)].map(([path, bytes]) => [path, Buffer.from(bytes)]), files);
  assert.throws(() => packFiles([['include/../main.c', header]]), /ruta/i);
  assert.throws(() => packFiles([files[0], files[0]]), /ruta/i);
  assert.throws(() => readSysroot(packed.subarray(0, -1)), /sysroot/i);
});

test('C: partes comprimidas reproducibles, acotadas y comprobadas antes de descomprimir', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-c-assets-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const bytes = Buffer.from('texto\n'.repeat(12));
  const asset = await splitCompressedAsset(directory, 'sysroot', bytes, 7);
  assert.ok(asset.parts.length > 1 && asset.parts.every(part => part.bytes <= 7));
  assert.deepEqual(asset, await splitCompressedAsset(directory, 'sysroot', bytes, 7));
  const fetchPart = async path => new Response(await readFile(join(directory, path)));
  assert.deepEqual(Buffer.from(await readAsset(asset, fetchPart)), bytes);
  const damaged = join(directory, asset.parts[0].path);
  await writeFile(damaged, Buffer.alloc(asset.parts[0].bytes));
  await assert.rejects(readAsset(asset, fetchPart), /integridad/i);
  await assert.rejects(readAsset({...asset, parts: [{...asset.parts[0], path: '../fuera'}]}, fetchPart), /parte/i);
});

test('C: los flujos comparten cuota en bytes y mantienen UTF-8 separado', () => {
  const output = boundedOutput(5);
  output.write('stdout', Uint8Array.of(0xc3));
  output.write('stderr', Uint8Array.of(0x78));
  output.write('stdout', Uint8Array.of(0xa9, 0x61));
  output.write('stderr', Uint8Array.of(0x79, 0x7a));
  assert.deepEqual(output.read(), {stdout: 'éa', stderr: 'xy', bytes: 5, truncated: true});
  const partial = boundedOutput(1);
  partial.write('stdout', Uint8Array.of(0xc3, 0xa9));
  assert.equal(partial.read().stdout, '');
});

test('C: el tamaño de fuente se comprueba con bytes UTF-8', () => {
  assert.equal(validateSource('x'.repeat(sourceLimit)).byteLength, sourceLimit);
  assert.throws(() => validateSource('é'.repeat(sourceLimit)), /64 KiB/);
  assert.throws(() => validateSource(null), /fuente/i);
});

test('C: la carpeta virtual acepta rutas relativas y verifica las cuotas antes de usar la semilla', () => {
  const file = {path: 'datos/medición.bin', bytes: Uint8Array.of(0, 255)};
  assert.equal(cFilePath('./datos//medición.bin'), file.path);
  for (const path of ['/datos/medición.bin', 'datos/../fuera.bin', 'datos\\fuera.bin']) {
    assert.equal(cFilePath(path), null);
  }
  assert.equal(isCFileSeed([file]), true);
  assert.equal(isCFileSeed([file, file]), false);
  assert.equal(isCFileSeed([file, {path: 'datos', bytes: file.bytes}]), false);
  assert.equal(isCFileSeed([file, {path: 'grande.bin', bytes: new Uint8Array(cFileBytesLimit)}]), false);
  const added = Array.from({length: cFileCountLimit}, (_, i) => ({...file, path: `nuevo${i}.bin`}));
  const removed = added.map((_, i) => ({path: `previo${i}.bin`, bytes: null}));
  assert.equal(isCFileSeed(added), true);
  assert.equal(isCFileSeed([...added, file]), false);
  assert.equal(isCFileSeed(removed), false);
  assert.equal(isCFileChanges([...added, ...removed]), true);
  assert.equal(isCFileChanges([...added, ...removed, file]), false);
});
