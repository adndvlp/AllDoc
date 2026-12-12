import {createRequire} from 'node:module';
import {mkdir, writeFile, readFile} from 'node:fs/promises';
import {dirname, resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {validateRuntimeLocation, validateLocalPreview, runtimeCSP, asmRuntimeCSP, cRuntimeCSP, cWorkerCSP} from '../src/practice/isolation/policy.ts';
import {cAssetPath} from '../src/practice/adapters/c/environment.ts';
import {cppAssetPath} from '../src/practice/adapters/cpp/environment.ts';
import {asmEnvironment} from '../src/practice/adapters/asm/environment.ts';
import {pythonPackages} from '../src/practice/adapters/python/packages.ts';
import {compatiblePythonPin} from './lib/python-assets.ts';
import {publishRAssets, readRLock, rRepoPath} from './lib/r-assets.mjs';
import {publishRustAssets} from './lib/rust-browser-assets.mjs';
import {publishAsmAssets} from './lib/asm-browser-assets.mjs';
import {publishCAssets} from './lib/c-browser-assets.mjs';
import {readVerifiedCppRecipes} from './lib/cpp-web-recipes.mjs';
import {readVerifiedGoRecipes} from './lib/go-browser-recipes.mjs';
const require = createRequire(import.meta.url);
const webpack = require('webpack');
const root = fileURLToPath(new URL('../', import.meta.url));

export async function buildRuntime({appOrigin = process.env.PRACTICE_APP_ORIGIN ?? 'http://127.0.0.1:3000',
  runtimeOrigin = process.env.PRACTICE_ORIGIN ?? 'http://localhost:3001', outDir = '.runtime-build',
  cppPreview = process.env.PRACTICE_CPP_PREVIEW === '1',
  csharpPreview = process.env.PRACTICE_CSHARP_PREVIEW === '1',
  goPreview = process.env.PRACTICE_GO_PREVIEW === '1',
  armPreview = process.env.PRACTICE_ASM_ARM_PREVIEW === '1',
  armPreviewA64 = process.env.PRACTICE_ASM_ARM_A64_PREVIEW === '1'} = {}) {
  const location = validateRuntimeLocation(appOrigin, runtimeOrigin);
  if (armPreview) validateLocalPreview(location.appOrigin, location.runtimeOrigin);
  if (csharpPreview) validateLocalPreview(location.appOrigin, location.runtimeOrigin, 'C#');
  if (goPreview) validateLocalPreview(location.appOrigin, location.runtimeOrigin, 'Go');
  if (!compatiblePythonPin(require('pyodide/package.json').version, pythonPackages)) throw new Error('Cambió Pyodide. Ejecuta npm run prepare:python antes de compilar el runtime');
  const rLock = await readRLock(root);
  const rRepository = rRepoPath(rLock);
  const output = resolve(root, outDir);
  const cppRecipes = cppPreview ? readVerifiedCppRecipes() : [];
  const goRecipes = goPreview ? readVerifiedGoRecipes() : [];
  const csharpEvidence = csharpPreview ? (await import('./lib/csharp-web-recipes.mjs')).readCsharpBrowserEvidence()
    : {recipes: [], completion: false};
  const stats = await new Promise((yes, no) => {
    const compiler = webpack({mode: 'production', context: root, entry: './src/practice/isolation/frame.ts',
      target: 'web', devtool: false, output: {path: output, filename: 'frame.[contenthash:12].js', chunkFilename: '[name].[contenthash:12].js', clean: true, publicPath: '/'},
      resolve: {extensions: ['.ts', '.js', '.mjs'], conditionNames: ['browser', 'import', '...']},
      module: {rules: [
        {test: /[/\\]pyodide[/\\](?:pyodide(?:\.asm)?\.mjs|pyodide\.asm\.wasm|python_stdlib\.zip)$/, type: 'asset/resource',
          generator: {filename: 'python/' + pythonPackages.runtimeVersion + '/[name][ext]'}},
        {test: /\.ts$/, exclude: /node_modules/, use: {loader: resolve(root, 'scripts/lib/runtime-typescript-loader.cjs')}},
      ]},
      plugins: [new webpack.DefinePlugin({__APP_ORIGIN__: JSON.stringify(location.appOrigin), __WEBR_REPO_PATH__: JSON.stringify(rRepository),
        __GO_PRACTICE_PREVIEW__: JSON.stringify(goPreview),
        __GO_VERIFIED_RECIPES__: JSON.stringify(goRecipes),
        __ASM_ARM_PREVIEW__: JSON.stringify(armPreview), __ASM_ARM_A64_PREVIEW__: JSON.stringify(armPreview && armPreviewA64),
        __CPP_PRACTICE_PREVIEW__: JSON.stringify(cppPreview), __CPP_VERIFIED_RECIPES__: JSON.stringify(cppRecipes),
        __CSHARP_PRACTICE_PREVIEW__: JSON.stringify(csharpPreview), __CSHARP_VERIFIED_RECIPES__: JSON.stringify(csharpEvidence.recipes),
        __CSHARP_SEMANTIC_COMPLETION__: JSON.stringify(csharpEvidence.completion)}), {
        apply(compiler) {compiler.hooks.thisCompilation.tap('AllDocPythonPackages', (compilation) => {
          compilation.hooks.processAssets.tapPromise({name: 'AllDocPythonPackages', stage: webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL}, async () => {
            // La distribución ya está minificada. Volver a transformar el glue
            // de Emscripten separaría los bytes publicados de los verificados.
            for (const asset of compilation.getAssets()) {
              if (asset.name.startsWith('python/') && asset.name.endsWith('.mjs')) compilation.updateAsset(asset.name, asset.source, {...asset.info, minimized: true});
            }
            for (const item of Object.values(pythonPackages.lock.packages)) {
              const source = resolve(root, '.python-packages', pythonPackages.runtimeVersion, item.file_name);
              let bytes;
              try {bytes = await readFile(source);} catch {throw new Error('Faltan paquetes Python. Ejecuta npm run prepare:python');}
              if (createHash('sha256').update(bytes).digest('hex') !== item.sha256) throw new Error('Checksum Python incorrecto. Ejecuta npm run prepare:python');
              compilation.emitAsset('python/' + pythonPackages.runtimeVersion + '/' + item.file_name, new webpack.sources.RawSource(bytes));
            }
          });
        });},
      }],
      performance: {hints: false}, optimization: {minimize: true}});
    compiler.run((error, result) => compiler.close(() => {
      if (error) no(error); else if (result.hasErrors()) no(new Error(result.toString({all: false, errors: true}))); else yes(result);
    }));
  });
  const assets = stats.compilation.getAssets().map(({name}) => name);
  const entry = assets.find((name) => /^frame\..*\.js$/.test(name));
  await mkdir(output, {recursive: true});
  const frame = `<!doctype html><html><head><meta charset="utf-8"><title>AllDoc practice runtime</title><script defer src="/${entry}"></script></head><body></body></html>`;
  await writeFile(resolve(output, 'frame.html'), frame);
  const ironCalc = dirname(require.resolve('@ironcalc/wasm/wasm_bg.wasm'));
  const notices = await Promise.all(['LICENSE-MIT', 'THIRD-PARTY-NOTICES.md'].map(name => readFile(resolve(ironCalc, name), 'utf8')));
  const license = 'ironcalc-licenses.txt';
  await writeFile(resolve(output, license), notices.join('\n\n'));
  const runtimeAssets = [];
  const publish = async (name, bytes) => {
    const path = resolve(output, name);
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, bytes);
    runtimeAssets.push(name);
  };
  await publishRAssets(root, rLock, publish);
  await publishRustAssets(publish);
  const cPrefix = cAssetPath.slice(1);
  const cParts = await publishCAssets(publish, cPrefix);
  await publish('c/frame.html', frame);
  await publishAsmAssets(publish, asmEnvironment.version, {required: process.env.PRACTICE_REQUIRE_ASM === '1'});
  await publish('asm/frame.html', frame);
  const compiledPrefixes = [cPrefix];
  const compiledFrames = ['c/frame.html'];
  if (cppPreview) {
    const cppPrefix = cppAssetPath.slice(1);
    cParts.push(...await publishCAssets(publish, cppPrefix, 'c++20'));
    await publish('cpp/frame.html', frame);
    compiledPrefixes.push(cppPrefix);
    compiledFrames.push('cpp/frame.html');
  }
  const cWorkers = compiledPrefixes.flatMap(prefix => ['c-browser-compiler.mjs', 'c-browser-guest.mjs'].map(name => prefix + name));
  const framePolicies = {'asm/frame.html': asmRuntimeCSP(location),
    ...Object.fromEntries(compiledFrames.map(name => [name, cRuntimeCSP(location)])),
    ...Object.fromEntries(cWorkers.map(name => [name, cWorkerCSP]))};
  if (armPreview) {
    const {publishAsmArmPreview} = await import('./lib/asm-arm-preview-assets.mjs');
    await publishAsmArmPreview(publish, {includeA64: armPreviewA64});
    const frames = ['asm-arm/frame.html', 'asm-arm/thumb-frame.html'];
    if (armPreviewA64) frames.push('asm-arm-a64/frame.html');
    for (const name of frames) {
      await publish(name, frame);
      framePolicies[name] = asmRuntimeCSP(location);
    }
  }
  let csharp;
  if (csharpPreview) {
    const {publishCsharpRuntime} = await import('./lib/csharp-runtime-assets.mjs');
    csharp = await publishCsharpRuntime(publish, location);
    await publish('csharp/frame.html', frame);
    Object.assign(framePolicies, csharp.framePolicies);
  }
  let go;
  if (goPreview) {
    const {publishGoRuntime} = await import('./lib/go-runtime-assets.mjs');
    go = await publishGoRuntime(publish, location);
    await publish('go/frame.html', frame);
    Object.assign(framePolicies, go.framePolicies);
  }
  const files = ['frame.html', ...assets, license, ...runtimeAssets];
  const integrity = Object.fromEntries(await Promise.all(files.map(async (name) => [name, createHash('sha256').update(await readFile(resolve(output, name))).digest('hex')])));
  const noStore = [...(csharp?.noStore ?? []), ...(go?.noStore ?? [])];
  const manifest = {...location, csp: runtimeCSP(location), framePolicies, files, integrity, ...(noStore.length && {noStore})};
  await writeFile(resolve(output, 'runtime-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  const headers = `/*\n  Content-Security-Policy: ${manifest.csp}\n  Referrer-Policy: no-referrer\n  X-Content-Type-Options: nosniff\n`
    + `\n/asm/frame*\n  ! Content-Security-Policy\n  Content-Security-Policy: ${manifest.framePolicies['asm/frame.html']}\n  ! Cache-Control\n  Cache-Control: no-store\n\n/asm/manifest.json\n  ! Cache-Control\n  Cache-Control: no-store\n\n/asm/:digest/*\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable\n`
    + `\n/c/frame*\n  ! Content-Security-Policy\n  Content-Security-Policy: ${framePolicies['c/frame.html']}\n  ! Cache-Control\n  Cache-Control: no-store\n`
    + (cppPreview ? `\n/cpp/frame*\n  ! Content-Security-Policy\n  Content-Security-Policy: ${framePolicies['cpp/frame.html']}\n  ! Cache-Control\n  Cache-Control: no-store\n` : '')
    + cWorkers.map(name => `\n/${name}\n  ! Content-Security-Policy\n  Content-Security-Policy: ${framePolicies[name]}\n`).join('')
    + compiledPrefixes.map(prefix => `\n/${prefix}manifest.json\n  ! Cache-Control\n  Cache-Control: no-store\n`).join('')
    + cParts.map(name => `\n/${name}\n  ! Content-Type\n  Content-Type: application/octet-stream\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable\n`).join('')
    + (csharp?.headers ?? '') + (go?.headers ?? '');
  await writeFile(resolve(output, '_headers'), headers);
  return manifest;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await buildRuntime(); console.log('Runtime de práctica estático: .runtime-build');
}
