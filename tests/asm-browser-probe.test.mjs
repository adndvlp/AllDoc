import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {verifyAsset} from '../scripts/lib/asm-browser-assets.mjs';
import {captureOutput, nasmDiagnostic, readCpuState} from '../scripts/lib/asm-browser-engine.mjs';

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
