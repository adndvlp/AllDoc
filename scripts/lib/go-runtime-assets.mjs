import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {cRuntimeCSP, cWorkerCSP} from '../../src/practice/isolation/policy.ts';
import {dist} from './go-browser-assets.mjs';
import {goAssets, goTarget, goVersion} from './go-browser-contract.mjs';
import {sha256} from './rust-browser-assets.mjs';

export async function publishGoRuntime(publish, location, {directory = dist} = {}) {
  const manifest = JSON.parse(await readFile(join(directory, 'manifest.json'), 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error;
    throw new Error('Faltan los recursos de Go. Ejecuta npm run prepare:go:browser');
  }));
  assert.equal(manifest.versionTag, 'go' + goVersion);
  assert.equal(manifest.target, goTarget);
  assert.deepEqual(manifest.assets.map(asset => asset.name), goAssets);
  const parts = manifest.assets.flatMap(asset => asset.parts);
  const verified = new Map();
  for (const item of [...parts, ...manifest.worker]) {
    assert.ok(/^(?:vendor\/browser_wasi_shim\/)?[\w.-]+$/.test(item.path) && !item.path.split('/').some(segment => segment === '.' || segment === '..')
      && !verified.has(item.path), 'Ruta WASI de Go inválida');
    const body = await readFile(join(directory, item.path));
    assert.ok(body.length <= 25 * 1024 ** 2 && item.bytes === body.length && sha256(body) === item.sha256,
      'Integridad incorrecta de ' + item.path);
    verified.set(item.path, body);
  }
  assert.ok(verified.has('go-browser-engine.mjs') && verified.has('go-browser-worker.mjs'), 'Faltan módulos de Go');
  verified.delete('go-browser-frame.mjs');
  for (const name of ['go-LICENSE.txt', 'wasi-LICENSES.txt']) verified.set(name, await readFile(join(directory, name)));
  verified.set('manifest.json', Buffer.from(JSON.stringify({...manifest,
    worker: manifest.worker.filter(({path}) => verified.has(path))})));
  const digest = sha256(JSON.stringify(Array.from(verified, ([name, body]) => [name, sha256(body)])));
  const prefix = `go/${digest}/`;
  const pointer = 'go/release.json';
  for (const [name, body] of verified) await publish(prefix + name, body);
  await publish(pointer, JSON.stringify({directory: '/' + prefix}));
  const frame = 'go/frame.html', worker = prefix + 'go-browser-worker.mjs';
  const framePolicies = {[frame]: cRuntimeCSP(location), [worker]: cWorkerCSP};
  const headers = `\n/go/frame*\n  ! Content-Security-Policy\n  Content-Security-Policy: ${framePolicies[frame]}\n  Cache-Control: no-store\n`
    + `\n/${worker}\n  ! Content-Security-Policy\n  Content-Security-Policy: ${framePolicies[worker]}\n`
    + `\n/${pointer}\n  Cache-Control: no-store\n\n/${prefix}*\n  Cache-Control: public, max-age=31536000, immutable\n`
    + parts.map(({path}) => `\n/${prefix + path}\n  ! Content-Type\n  Content-Type: application/octet-stream\n`).join('');
  return {framePolicies, noStore: [pointer], headers};
}
