import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {findArchiveMember, splitAsset, sha256} from '../scripts/lib/rust-browser-assets.mjs';
import {captureRustOutput} from '../scripts/lib/rust-browser-output.mjs';

test('la prueba de Rust extrae solo el miembro previsto del archivo fijado', () => {
  assert.equal(findArchiveMember('rustc/\nrustc/rustc.wasm\n', 'rustc.wasm'), 'rustc/rustc.wasm');
  assert.throws(() => findArchiveMember('rustc/a.wasm\n', 'rustc.wasm'), /rustc\.wasm/);
  assert.throws(() => findArchiveMember('rustc/rustc.wasm\nother/rustc.wasm\n', 'rustc.wasm'), /rustc\.wasm/);
  assert.throws(() => findArchiveMember('../rustc.wasm\n', 'rustc.wasm'), /rustc\.wasm/);
});

test('limita los bytes capturados entre los canales y no corta una secuencia UTF-8 visible', () => {
  const output = captureRustOutput(7);
  output.append('compiler', Buffer.from('C'));
  output.append('stdout', Uint8Array.of(0xc3));
  output.append('stdout', Uint8Array.of(0xa9, 0x0a));
  output.append('stderr', Buffer.from('x💡'));
  assert.equal(output.text('stdout'), 'é\n');
  assert.equal(output.text('stderr'), 'x');
  assert.equal(output.truncated, true);
  const invalid = captureRustOutput(2);
  invalid.append('stdout', Uint8Array.of(0x61, 0xff));
  assert.equal(invalid.text('stdout'), 'a');
  assert.equal(invalid.truncated, true);
});

test('la prueba de Rust divide un asset en partes verificables y conserva sus bytes', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-rust-chunks-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const bytes = Buffer.from([0, 1, 2, 3, 4, 5, 6]);
  const asset = await splitAsset(directory, 'rustc.wasm', bytes, 3);
  assert.equal(asset.sha256, sha256(bytes));
  assert.equal(asset.bytes, bytes.length);
  assert.deepEqual(asset.parts.map(part => part.bytes), [3, 3, 1]);
  const parts = await Promise.all(asset.parts.map(async part => {
    const content = await readFile(join(directory, part.path));
    assert.equal(part.sha256, sha256(content));
    return content;
  }));
  assert.deepEqual(Buffer.concat(parts), bytes);
});
