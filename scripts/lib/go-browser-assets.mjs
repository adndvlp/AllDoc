import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {copyFile, mkdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {packFiles, splitCompressedAsset} from './c-browser-assets.mjs';
import {goAnalysis, goPackages, goTarget, goVersion, limitGoMemory, stages} from './go-browser-contract.mjs';
import {prepareBrowserWasiShim, revision, sha256} from './rust-browser-assets.mjs';

export const directory = fileURLToPath(new URL('../../tmp/go-browser-probe/', import.meta.url));
export const dist = join(directory, 'dist');
const files = ['go-browser-contract.mjs', 'go-browser-wasi.mjs', 'go-browser-worker.mjs',
  'go-browser-frame.mjs', 'go-browser-engine.mjs', 'asm-browser-limits.mjs', 'c-browser-contract.mjs',
  'c-browser-input.mjs', 'c-browser-files.mjs', 'c-browser-vfs.mjs'];
const buildArgs = ['build', '-p=1', '-trimpath', '-buildvcs=false', '-ldflags=-s -w'];

export async function prepareGoAssets(go = process.env.ALLDOC_GO_BIN ?? 'go') {
  const cache = join(directory, 'cache');
  const tools = join(directory, 'raw', 'tools');
  await mkdir(cache, {recursive: true});
  await mkdir(tools, {recursive: true});
  await mkdir(dist, {recursive: true});
  const hostEnv = {...process.env, GOCACHE: cache, GOENV: 'off', GOFLAGS: '', GOWORK: 'off', GOTOOLCHAIN: 'local',
    GOPROXY: 'off', GOSUMDB: 'off', GOMAXPROCS: '2'};
  const version = execFileSync(go, ['version'], {env: hostEnv, encoding: 'utf8'}).trim();
  assert.match(version, /^go version go1\.27\.4 \S+\/\S+$/);
  const root = execFileSync(go, ['env', 'GOROOT'], {env: hostEnv, encoding: 'utf8'}).trim();
  const env = {...hostEnv, GOOS: 'wasip1', GOARCH: 'wasm', CGO_ENABLED: '0'};
  const build = args => execFileSync(go, args, {env, stdio: ['ignore', 'pipe', 'inherit']});
  console.log('Compilando las herramientas de Go 1.27.4 para WASI…');
  build([...buildArgs, '-o', tools + '/', 'cmd/compile', 'cmd/link']);
  build([...buildArgs, '-o', join(tools, 'checker'), fileURLToPath(new URL('go-browser-check.go', import.meta.url))]);
  build([...buildArgs, '-o', join(tools, 'analyzer'), fileURLToPath(new URL('go-browser-analyze.go', import.meta.url))]);
  const graph = build(['list', '-p=1', '-deps', '-export', '-trimpath', '-f',
    '{{if .Export}}{{.ImportPath}}\t{{.Export}}{{end}}', ...goPackages]).toString().trim().split('\n').filter(Boolean);
  const packages = [];
  const archives = [];
  const config = [];
  for (const row of graph) {
    const [name, archive] = row.split('\t');
    assert.match(name, /^(?:[\w.-]+\/)*[\w.-]+$/);
    assert.ok(archive);
    const path = 'lib/pkg' + packages.length + '.a';
    const bytes = await readFile(archive);
    packages.push({name, path, bytes: bytes.length, sha256: sha256(bytes)});
    config.push(`packagefile ${name}=/${path}`);
    archives.push([path, bytes]);
  }
  archives.push(['lib/importcfg', Buffer.from(config.join('\n') + '\n')]);
  const assets = [];
  for (const [name, stage] of [['checker', 'check'], ['compile', 'compile'], ['link', 'link']]) {
    const binary = await readFile(join(tools, name));
    assets.push(await splitCompressedAsset(dist, name, limitGoMemory(binary, stages[stage].pages)));
  }
  assets.push(await splitCompressedAsset(dist, 'library', packFiles(archives)));
  assets.push(await splitCompressedAsset(dist, 'analyzer', limitGoMemory(await readFile(join(tools, 'analyzer')), goAnalysis.pages)));
  const shim = await prepareBrowserWasiShim(dist);
  const notices = [
    {name: 'Go', license: 'BSD-3-Clause', path: 'go-LICENSE.txt', source: 'https://go.dev/LICENSE'},
    {name: '@bjorn3/browser_wasi_shim', license: 'MIT or Apache-2.0', path: 'wasi-LICENSES.txt',
      source: 'https://github.com/bjorn3/browser_wasi_shim', mirrorRevision: revision},
  ];
  await copyFile(join(root, 'LICENSE'), join(dist, notices[0].path));
  const rustNotices = await readFile(new URL('../../specs/rust/browser-licenses.txt', import.meta.url), 'utf8');
  const shimNotice = rustNotices.indexOf('browser_wasi_shim — MIT');
  assert.ok(shimNotice >= 0, 'Faltan los avisos del shim WASI');
  await writeFile(join(dist, notices[1].path), rustNotices.slice(shimNotice));
  const worker = [...shim];
  for (const path of files) {
    const data = await readFile(new URL(path, import.meta.url));
    await writeFile(join(dist, path), data);
    worker.push({path, bytes: data.length, sha256: sha256(data)});
  }
  const manifest = {version, target: goTarget, versionTag: 'go' + goVersion, shimRevision: revision, allowed: goPackages,
    packages, assets, worker, notices, stages};
  await writeFile(join(dist, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  return manifest;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await prepareGoAssets();
  console.log('Manifiesto de Go preparado en ' + join(dist, 'manifest.json'));
}
