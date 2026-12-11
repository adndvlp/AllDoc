import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {maxAssetBytes, readCsharpProbe, sha256} from './csharp-probe-assets.mjs';
import {runtimePolicy} from './csharp-probe-http.mjs';

export async function publishCsharpRuntime(publish, {appOrigin, runtimeOrigin}, prepared = readCsharpProbe) {
  const {directory, manifest} = await prepared();
  const entries = new Map();
  for (const asset of manifest.assets) {
    const {path} = asset;
    if (!/^_framework\/[a-zA-Z0-9_.-]+(?:\/[a-zA-Z0-9_.-]+)*$/.test(path)
      || path.split('/').some(part => part === '.' || part === '..') || entries.has(path)) throw new Error('Ruta de C# inválida');
    const body = await readFile(join(directory, path));
    if (body.length !== asset.bytes || body.length > maxAssetBytes || sha256(body) !== asset.sha256) throw new Error('Integridad incorrecta de ' + path);
    entries.set(path, body);
  }
  for (const name of ['engine.mjs', 'controller.mjs', 'resources.mjs', 'worker.mjs']) entries.set(name, await readFile(join(directory, name)));
  entries.set('manifest.json', Buffer.from(JSON.stringify(manifest)));
  const digest = sha256(JSON.stringify(Array.from(entries, ([name, bytes]) => [name, sha256(bytes)])));
  const root = `csharp/${digest}/`;
  const paths = Array.from(entries.keys(), name => '/' + root + name);
  const policy = runtimePolicy(appOrigin, runtimeOrigin, paths, '/' + root);
  const framePolicies = Object.fromEntries(['csharp/frame.html', root + 'worker.mjs', root + 'resources.mjs',
    ...Array.from(entries.keys()).filter(name => name.startsWith('_framework/') && /\.[cm]?js$/.test(name)).map(name => root + name),
  ].map(name => [name, policy('/' + name)]));
  for (const [name, body] of entries) await publish(root + name, body);
  const pointer = 'csharp/release.json';
  await publish(pointer, JSON.stringify({directory: '/' + root}));
  const headers = Object.entries(framePolicies).map(([path, csp]) => `\n/${path === 'csharp/frame.html' ? 'csharp/frame*' : path}\n  ! Content-Security-Policy\n  Content-Security-Policy: ${csp}\n`).join('')
    + `\n/csharp/frame*\n  ! Cache-Control\n  Cache-Control: no-store\n\n/${pointer}\n  ! Cache-Control\n  Cache-Control: no-store\n`
    + `\n/${root}*\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable\n`;
  return {framePolicies, noStore: [pointer], headers};
}
