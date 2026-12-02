import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {pinnedLinker, verifyAsset, verifyBuiltLinker} from '../scripts/lib/asm-browser-assets.mjs';
import {captureOutput, nasmDiagnostic, readCpuState} from '../scripts/lib/asm-browser-engine.mjs';
import {capLinearMemory, createScratchBudget} from '../scripts/lib/asm-browser-limits.mjs';

test('el inventario comprueba los bytes fijados antes de cargar un artefacto', () => {
  const binary = Buffer.from([0, 97, 115, 109, 1, 0, 0, 0]);
  const blob = createHash('sha1').update('blob 8\0').update(binary).digest('hex');
  assert.equal(verifyAsset({name: 'blink.wasm', blob, format: 'wasm'}, binary).bytes, 8);
  assert.throws(() => verifyAsset({name: 'blink.wasm', blob, format: 'wasm'}, Buffer.alloc(8)), /integridad/);
});

test('stdout y stderr comparten un límite de bytes durante la ejecución', () => {
  const capture = captureOutput(4);
  for (const byte of [65, 66, 67]) capture.write('stdout', byte);
  for (const byte of [68, 69, 70]) capture.write('stderr', byte);
  assert.deepEqual(capture.result(), {stdout: 'ABC', stderr: 'D', bytes: 4, truncated: true});
});

test('la salida conserva UTF-8 cuando Blink entrega bytes con signo', () => {
  const capture = captureOutput(5);
  for (const byte of [0x41, -61, -77]) capture.write('stdout', byte);
  for (const byte of [null, -129, 256, -61, -79, 0x42]) capture.write('stderr', byte);
  assert.deepEqual(capture.result(), {stdout: 'Aó', stderr: 'ñ', bytes: 5, truncated: true});
});

test('el diagnóstico conserva la línea publicada por NASM y el estado lee registros de 64 bits', () => {
  assert.deepEqual(nasmDiagnostic('/main.asm:8: error: invalid combination of opcode and operands'),
    {file: 'main.asm', line: 8, message: 'invalid combination of opcode and operands'});
  assert.equal(nasmDiagnostic('un error sin ubicación'), null);
  const heap = new Uint8Array(256);
  const data = new DataView(heap.buffer);
  data.setUint32(0, 1, true);
  data.setUint32(7 * 4, 128, true);
  data.setUint32(22 * 4, 136, true);
  data.setUint32(128, 0x800, true);
  data.setBigUint64(136, 0x1122334455667788n, true);
  assert.deepEqual(readCpuState(heap, 0), {rax: '0x1122334455667788', of: 1, cf: 0});
});

test('la memoria Wasm tiene un máximo impuesto por el motor antes de instanciar', () => {
  const original = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0,
    5, 3, 1, 0, 1,
    7, 5, 1, 1, 109, 2, 0);
  const {exports: {m}} = new WebAssembly.Instance(new WebAssembly.Module(capLinearMemory(original, 2)));
  assert.equal(m.grow(1), 1);
  assert.throws(() => m.grow(1), RangeError);
  assert.equal(m.buffer.byteLength, 2 * 65536);
});

test('la cuota de archivos acumula reservas y conserva la capacidad cargada al renombrar o truncar', () => {
  const quota = createScratchBudget(8);
  const first = {}, second = {};
  assert.equal(quota.reserve(first, 5), true);
  assert.equal(quota.reserve(second, 4), false);
  assert.equal(quota.reserve(first, 1), true);
  assert.equal(quota.reserve(second, 3), true);
  assert.equal(quota.reserve(first, 6), false);
  assert.equal(quota.used(), 8);
});

test('un enlazador generado acredita tanto la fuente fijada como los bytes del ejecutable', () => {
  const elf = Buffer.alloc(64);
  Buffer.from([0x7f, 69, 76, 70, 2, 1]).copy(elf);
  elf.writeUInt16LE(62, 18);
  const binarySha256 = createHash('sha256').update(elf).digest('hex');
  const build = {...pinnedLinker, binarySha256, compiler: 'GCC de prueba', musl: '1.2.4-2'};
  assert.equal(verifyBuiltLinker(build, elf).sha256, binarySha256);
  assert.throws(() => verifyBuiltLinker({...build, sourceSha512: 'otra fuente'}, elf), /fuente/);
  assert.throws(() => verifyBuiltLinker({...build, binarySha256: 'otros bytes'}, elf), /integridad/);
});
