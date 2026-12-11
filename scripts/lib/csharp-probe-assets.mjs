import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {copyFile, mkdir, mkdtemp, readFile, readdir, rename, writeFile} from 'node:fs/promises';
import {basename, dirname, join, relative, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import sdkPin from '../../specs/csharp/global.json' with {type: 'json'};

export const probeDirectory = fileURLToPath(new URL('../../tmp/csharp-browser-probe/', import.meta.url));
export const sourceDirectory = fileURLToPath(new URL('../../specs/csharp/browser-probe/', import.meta.url));
export const maxAssetBytes = 25 * 1024 ** 2;
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
export const csharpReferenceNames = ['System.Runtime.dll', 'System.Console.dll', 'System.Threading.Tasks.dll',
  'System.Collections.dll', 'System.Linq.dll', 'System.Threading.dll', 'System.Memory.dll',
  'System.Text.Json.dll', 'System.Text.RegularExpressions.dll'];

async function files(directory) {
  return (await readdir(directory, {recursive: true, withFileTypes: true}))
    .filter(entry => entry.isFile()).map(entry => join(entry.parentPath, entry.name)).sort();
}

function dotnet(args, capture = false) {
  const run = spawnSync('dotnet', args, {cwd: sourceDirectory, encoding: 'utf8', stdio: capture ? 'pipe' : 'inherit',
    env: {...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1'}, timeout: 360_000});
  if (run.error) throw run.error;
  if (run.status !== 0) throw new Error(`dotnet ${args[0]} terminó con ${run.status}: ${run.stderr ?? ''}`);
  return run.stdout?.trim();
}

export async function prepareCsharpProbe() {
  const selected = sdkPin.sdk.version;
  const sdkLine = dotnet(['--list-sdks'], true).split(/\r?\n/).find(line => line.startsWith(selected + ' '));
  const sdkPath = /\[([^\]]+)\]/.exec(sdkLine ?? '')?.[1];
  if (!sdkPath) throw new Error('Falta el SDK fijado .NET ' + selected);
  if (dotnet(['--version'], true) !== selected) throw new Error('El proyecto seleccionó un SDK distinto de ' + selected);
  const frameworkVersion = '10.0.16';
  const referencePath = join(dirname(sdkPath), 'packs', 'Microsoft.NETCore.App.Ref', frameworkVersion, 'ref', 'net10.0');
  await mkdir(probeDirectory, {recursive: true});
  const staging = await mkdtemp(join(probeDirectory, 'build-'));
  const artifacts = join(staging, 'artifacts');
  dotnet(['build', 'CSharpBrowserProbe.csproj', '--configuration', 'Release', '--disable-build-servers',
    '--artifacts-path', artifacts, '-p:ProbeReferences=' + referencePath]);
  const outputs = await files(artifacts);
  const runtimeScripts = outputs.filter(path => basename(path) === 'dotnet.js' && basename(dirname(path)) === '_framework');
  const published = runtimeScripts.filter(path => path.startsWith(join(artifacts, 'bin') + sep));
  const candidates = published.length ? published : runtimeScripts;
  if (candidates.length !== 1) throw new Error('Se esperaba un único _framework/dotnet.js en ' + artifacts);
  const framework = dirname(candidates[0]);
  const runtimeFiles = (await files(framework)).filter(path => !/\.(?:br|gz|map)$/.test(path));
  const bundle = join(staging, 'site');
  await mkdir(bundle, {recursive: true});
  const assets = [];
  for (const fullPath of runtimeFiles) {
    const path = '_framework/' + relative(framework, fullPath).replaceAll('\\', '/');
    const target = join(bundle, path);
    const bytes = await readFile(fullPath);
    if (bytes.length > maxAssetBytes) throw new Error('Activo excede 25 MiB: ' + path);
    await mkdir(dirname(target), {recursive: true});
    await writeFile(target, bytes);
    const gzip = gzipSync(bytes, {level: 6});
    const gzipped = gzip.length < bytes.length;
    if (gzipped) await writeFile(target + '.gz', gzip);
    assets.push({path, bytes: bytes.length, sha256: sha256(bytes), httpBytes: gzipped ? gzip.length : bytes.length, gzipped});
  }
  for (const name of ['frame.html', 'frame.mjs', 'controller.mjs', 'engine.mjs', 'worker.mjs', 'resources.mjs']) {
    await copyFile(resolve(sourceDirectory, 'web', name), join(bundle, name));
  }
  const references = [];
  for (const name of csharpReferenceNames) {
    references.push({name, sha256: sha256(await readFile(join(referencePath, name)))});
  }
  const assetList = outputs.find(path => basename(path) === 'project.assets.json');
  if (!assetList) throw new Error('Falta el inventario de dependencias restauradas');
  const packages = Object.entries(JSON.parse(await readFile(assetList, 'utf8')).libraries)
    .filter(([, value]) => value.type === 'package').map(([name, value]) => ({name, sha512: value.sha512}));
  const commit = spawnSync('git', ['rev-parse', 'HEAD'], {encoding: 'utf8'}).stdout?.trim() || null;
  const manifest = {version: sha256(JSON.stringify(assets)), commit, sdk: selected, frameworkVersion, tfm: 'net10.0', roslyn: '5.0.0',
    trimmed: false, aot: false, threaded: false, references, packages, assets};
  await writeFile(join(bundle, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  const pointer = join(probeDirectory, 'prepared.txt');
  await writeFile(pointer + '.tmp', relative(probeDirectory, bundle) + '\n');
  await rename(pointer + '.tmp', pointer);
  console.log(`C# · ${assets.length} recursos · ${assets.reduce((size, asset) => size + asset.httpBytes, 0)} bytes comprimidos`);
  return bundle;
}

export async function readCsharpProbe() {
  const pointer = (await readFile(join(probeDirectory, 'prepared.txt'), 'utf8')).trim();
  if (!/^build-[a-zA-Z0-9]+\/site$/.test(pointer)) throw new Error('Directorio de preparación inválido');
  const directory = resolve(probeDirectory, pointer);
  const manifest = JSON.parse(await readFile(join(directory, 'manifest.json'), 'utf8'));
  if (manifest.sdk !== sdkPin.sdk.version || manifest.roslyn !== '5.0.0'
    || sha256(JSON.stringify(manifest.assets)) !== manifest.version) throw new Error('El manifiesto no coincide con la toolchain fijada');
  return {directory, manifest};
}
