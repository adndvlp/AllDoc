import assert from 'node:assert/strict';
import {test} from 'node:test';

const helper = () => import('../scripts/lib/go-browser-contract.mjs');

test('el WASM del programa conserva su memoria inicial y tiene un máximo efectivo', async () => {
  const {limitGoMemory} = await helper();
  const wasm = Uint8Array.of(0, 97, 115, 109, 1, 0, 0, 0,
    5, 3, 1, 0, 1, 7, 10, 1, 6, 109, 101, 109, 111, 114, 121, 2, 0);
  const {instance} = await WebAssembly.instantiate(limitGoMemory(wasm, 2));
  assert.equal(instance.exports.memory.buffer.byteLength, 65_536);
  assert.equal(instance.exports.memory.grow(1), 1);
  assert.throws(() => instance.exports.memory.grow(1), RangeError);
  assert.throws(() => limitGoMemory(wasm, 0), /Límite Wasm/);
});

test('el límite de salida se comparte y conserva UTF-8 al truncar', async () => {
  const {goOutput} = await helper();
  const output = goOutput(5);
  const encoder = new TextEncoder();
  output.write('stdout', encoder.encode('Café'));
  output.write('stderr', encoder.encode('más'));
  assert.deepEqual(output.read(), {stdout: 'Café', stderr: '', bytes: 5, truncated: true});
  const partial = goOutput(4);
  partial.write('stdout', encoder.encode('Café'));
  assert.deepEqual(partial.read(), {stdout: 'Caf', stderr: '', bytes: 4, truncated: true});
});
