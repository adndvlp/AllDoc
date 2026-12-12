import assert from 'node:assert/strict';
import {execFileSync, spawnSync} from 'node:child_process';
import {createReadStream} from 'node:fs';
import {mkdir, mkdtemp, readFile, rename, rm, writeFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {arch, platform, release, totalmem} from 'node:os';
import {join} from 'node:path';
import {pipeline} from 'node:stream/promises';
import {setTimeout as delay} from 'node:timers/promises';
import {chromium, firefox, webkit} from '@playwright/test';
import {validateRuntimeLocation} from '../src/practice/isolation/policy.ts';
import {outputLimit} from './lib/c-browser-contract.mjs';
import {directory, dist} from './lib/go-browser-assets.mjs';
import {goPackages, goTarget, goVersion, sourceLimit, stages, wasmPageBytes} from './lib/go-browser-contract.mjs';
import {goRecipeCases, goRecipeEvidence, goRecipeFingerprint, verifiedGoRecipes} from './lib/go-browser-recipes.mjs';
import {browserRecipeOutcomes, nativeRecipeOutcomes} from './lib/go-verify-browser-recipes.mjs';
import {sha256} from './lib/rust-browser-assets.mjs';
import {createRuntimeHandler} from './lib/runtime-http.mjs';

const browserFilter = process.argv.find(arg => arg.startsWith('--browser='))?.split('=')[1];
const profileFilter = process.argv.find(arg => arg.startsWith('--profile='))?.split('=')[1];
const samples = Number(process.argv.find(arg => arg.startsWith('--samples='))?.split('=')[1] ?? 5);
const recipeMode = process.argv.includes('--recipes');
const recordRecipes = process.argv.includes('--record-recipes');
assert.ok(!recordRecipes || (recipeMode && !browserFilter && !profileFilter), 'La acreditación requiere los tres motores');
const bandwidth = process.argv.includes('--local') ? null : 50;
assert.ok(Number.isInteger(samples) && samples >= 1 && samples <= 10, 'Usa de 1 a 10 muestras');
const go = process.env.ALLDOC_GO_BIN ?? 'go';

const profiles = [
  {name: 'escritorio', options: {viewport: {width: 1280, height: 800}}},
  {name: 'tableta emulada', options: {viewport: {width: 768, height: 1024}, isMobile: true, hasTouch: true}},
  {name: 'celular emulado', options: {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}},
];
const engines = [['chromium', chromium, profiles], ['firefox', firefox, profiles.slice(0, 1)], ['webkit', webkit, profiles.slice(0, 1)]];
assert.ok(engines.some(([name, , sizes]) => (!browserFilter || browserFilter === name)
  && sizes.some(({name}) => !profileFilter || profileFilter === name)), 'No se encontró el navegador o tamaño solicitado');

const source = (body, imported = '"fmt"') => 'package main\nimport ' + imported + '\nfunc main() { ' + body + ' }\n';
const sum = second => source('fmt.Println(2 + ' + second + ')');
const diagnostics = [
  {name: 'nombre sin declarar', code: source('fmt.Println(noExiste)'), message: 'undefined: noExiste'},
  {name: 'declaración corta repetida', code: source('n := 3; n := 5; fmt.Println(n)'), message: 'no new variables on left side of :='},
  {name: 'importación sin usar', code: source(''), message: '"fmt" imported and not used', line: 2},
  {name: 'fuera del ámbito', code: source('if true { n := 3; fmt.Println(n) }; fmt.Println(n)'), message: 'undefined: n'},
];
const fixtures = [
  {name: 'variables, operadores y control', code: source('n := 3; for i := 1; i < 4; i++ { n += i }; fmt.Println(n)')},
  {name: 'texto Unicode y mapa', code: source('m := map[string]int{strings.ToUpper("café"): 2}; fmt.Println(m["CAFÉ"], len([]rune("café")))', '("fmt"; "strings")')},
  {name: 'funciones y tipos', code: 'package main\nimport "fmt"\ntype total int\nfunc twice(n total) total { return n * 2 }; func main() { fmt.Println(twice(6)) }\n'},
  {name: 'punteros e interfaces', code: 'package main\nimport "fmt"\ntype stock int\nfunc (n *stock) inc() { *n++ }; func main() { n := stock(3); var x interface{inc()} = &n; x.inc(); fmt.Println(n) }\n'},
  {name: 'genéricos y slices', code: 'package main\nimport ("fmt"; "slices")\nfunc head[T any](xs []T) T { return xs[0] }; func main() { xs := []int{3,1,2}; slices.Sort(xs); fmt.Println(head(xs)) }\n'},
];

const scripts = "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'";
const workerCsp = scripts + "; connect-src 'none'";
const frameCsp = app => scripts + "; connect-src 'self'; worker-src 'self'; frame-ancestors " + app;
const markup = '<!doctype html><meta charset="utf-8"><title>Prueba técnica de Go</title>'
  + '<label for="source">Código Go</label><textarea id="source"></textarea>'
  + '<button id="run">Ejecutar</button><button id="stop" disabled>Detener</button><output></output><pre id="result"></pre>'
  + '<script type="module" src="go-browser-frame.mjs"></script>';

function listen(server, host) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, host, () => resolve('http://' + host + ':' + server.address().port));
  });
}

async function* throttle(chunks) {
  const started = performance.now();
  let bytes = 0;
  for await (const chunk of chunks) {
    bytes += chunk.length;
    await delay(Math.max(0, bytes / (bandwidth * 125) - (performance.now() - started)));
    yield chunk;
  }
}

async function openOrigins(manifest) {
  await writeFile(join(dist, 'frame.html'), markup);
  const files = ['frame.html', 'manifest.json', ...manifest.worker.map(file => file.path)];
  const parts = new Map(manifest.assets.flatMap(asset => asset.parts).map(part => ['/' + part.path, part]));
  files.push(...[...parts.values()].map(file => file.path));
  let locations;
  let handle;
  const requests = [];
  const app = createServer((request, response) => {
    requests.push({host: 'app', path: request.url, method: request.method});
    if (request.method !== 'GET' || request.url !== '/') return response.writeHead(404).end();
    response.writeHead(200, {'Content-Type': 'text/html',
      'Content-Security-Policy': "default-src 'none'; frame-src " + locations.runtimeOrigin});
    response.end('<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1">'
      + '<iframe title="Go" sandbox="allow-scripts allow-same-origin" src="' + locations.runtimeOrigin + '/frame.html"></iframe>');
  });
  const runtime = createServer((request, response) => {
    requests.push({host: 'runtime', path: request.url, method: request.method, credentials: Boolean(request.headers.cookie || request.headers.authorization)});
    const part = parts.get(request.url);
    if (!bandwidth || !part || request.method !== 'GET') return handle(request, response);
    response.writeHead(200, {'Content-Type': 'application/octet-stream', 'Content-Length': part.bytes,
      'Content-Security-Policy': frameCsp(locations.appOrigin), 'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer', 'Cache-Control': 'public, max-age=31536000, immutable', Connection: 'close'});
    const input = createReadStream(join(dist, part.path), {highWaterMark: 256 * 1024});
    pipeline(input, throttle, response).catch(() => response.destroy());
  });
  const close = () => {app.close(); runtime.close();};
  try {
    const appOrigin = await listen(app, '127.0.0.1');
    const runtimeOrigin = await listen(runtime, 'localhost');
    locations = validateRuntimeLocation(appOrigin, runtimeOrigin);
    handle = createRuntimeHandler({directory: dist, manifest: {...locations, files, csp: frameCsp(appOrigin),
      framePolicies: {'go-browser-worker.mjs': workerCsp}}});
    return {...locations, requests, close};
  } catch (error) {
    close();
    throw error;
  }
}

async function openFrame(context, locations) {
  const page = await context.newPage();
  await page.goto(locations.appOrigin);
  const frame = page.frames().find(item => item.url() === locations.runtimeOrigin + '/frame.html');
  assert.ok(frame, 'No se encontró el frame aislado');
  await frame.waitForFunction(() => Boolean(globalThis.goProbe));
  return {page, frame};
}

async function start(frame, code) {
  await frame.getByLabel('Código Go').fill(code);
  await frame.getByRole('button', {name: 'Ejecutar'}).click();
}

async function run(frame, code) {
  await start(frame, code);
  return frame.evaluate(() => globalThis.goProbe.state.pending);
}

function expectOutput(result, stdout) {
  assert.equal(result.phase, 'execute', JSON.stringify(result));
  assert.equal(result.exit, 0, JSON.stringify(result));
  assert.equal(result.stdout, stdout);
  assert.equal(result.stderr, '');
}

async function isolation({page, frame}, context, locations) {
  await page.evaluate(() => {
    window.localStorage.setItem('marker', 'solo-allDoc');
    document.cookie = 'go_probe_marker=solo-allDoc';
  });
  const checked = await frame.evaluate(() => {
    function blocked(read) {
      try {read(); return false;} catch (error) {return error.name === 'SecurityError';}
    }
    return {parentDOM: blocked(() => parent.document.body), parentStorage: blocked(() => parent.localStorage.getItem('marker')),
      cookie: document.cookie.includes('go_probe_marker'), storage: localStorage.getItem('marker')};
  });
  assert.deepEqual(checked, {parentDOM: true, parentStorage: true, cookie: false, storage: null});
  const previous = await frame.evaluate(() => globalThis.goProbe.state.pending);
  await page.locator('iframe').evaluate(node => node.contentWindow.postMessage({type: 'run', source: 'ignorado'}, '*'));
  assert.deepEqual(await frame.evaluate(() => globalThis.goProbe.state.pending), previous);

  const requestsBefore = locations.requests.length;
  await context.setOffline(true);
  try {expectOutput(await run(frame, sum(8)), '10\n');}
  finally {await context.setOffline(false);}
  assert.equal(locations.requests.length, requestsBefore, 'La revisión offline generó peticiones HTTP');
  for (const imported of ['"os"', '"net/http"', '"unsafe"', '"syscall/js"']) {
    const result = await run(frame, source('', imported));
    assert.equal(result.phase, 'check', JSON.stringify(result));
    assert.match(result.stderr, /paquete fuera/);
  }
  const directive = await run(frame, '//go:linkname sinPermiso otra\n' + sum(3));
  assert.equal(directive.phase, 'check', JSON.stringify(directive));
  const large = await run(frame, ' '.repeat(sourceLimit + 1));
  assert.equal(large.phase, 'rejected');

  const panic = await run(frame, source('panic("prueba de ejecución")', '_ "fmt"'));
  assert.equal(panic.phase, 'execute', JSON.stringify(panic));
  assert.equal(panic.exit, 2);
  assert.match(panic.stderr, /panic: prueba de ejecución/);

  const flood = await run(frame, source('for i := 0; i < 40000; i++ { fmt.Print("é") }'));
  assert.equal(flood.phase, 'execute', JSON.stringify(flood));
  assert.equal(flood.exit, 0, JSON.stringify(flood));
  assert.ok(flood.truncated && flood.bytes <= outputLimit);
  assert.match(flood.stdout, /^é+$/);

  const attempt = await run(frame, source('blocks := make([][]byte, 0, 48); for i := 0; i < 48; i++ { b := make([]byte, 1<<20); b[0] = byte(i); blocks = append(blocks, b) }; fmt.Println(blocks[47][0])'));
  assert.equal(attempt.phase, 'execute', JSON.stringify(attempt));
  assert.match(attempt.stderr, /out of memory|cannot allocate memory/i);
  assert.ok(attempt.memoryBytes <= stages.execute.pages * wasmPageBytes);

  const loop = source('for {}', '_ "fmt"');
  await start(frame, loop);
  await frame.waitForFunction(() => document.querySelector('output').textContent === 'execute');
  const cancelStart = performance.now();
  const cancel = await frame.locator('#stop').evaluate(button => {
    button.click();
    return globalThis.goProbe.state.pending;
  });
  const cancelMs = performance.now() - cancelStart;
  assert.equal(cancel.phase, 'cancelled', JSON.stringify(cancel));
  assert.equal(cancel.stage, 'execute');
  assert.ok(cancelMs <= 1_000);
  assert.equal(await frame.getByLabel('Código Go').inputValue(), loop);
  expectOutput(await run(frame, sum(3)), '5\n');

  const expired = await run(frame, loop);
  assert.equal(expired.phase, 'timeout', JSON.stringify(expired));
  assert.equal(expired.stage, 'execute');
  expectOutput(await run(frame, sum(3)), '5\n');
  return {...checked, offlineRequests: 0, cancelMs, timeoutStage: expired.stage, limitedOutput: flood.bytes,
    guestMemoryBytes: attempt.memoryBytes, guestMemoryError: attempt.stderr.split('\n')[0]};
}

async function nativeCases() {
  assert.match(execFileSync(go, ['version'], {encoding: 'utf8'}), new RegExp('go version go' + goVersion.replaceAll('.', '\\.')));
  const scratch = await mkdtemp(join(directory, 'native-'));
  const file = join(scratch, 'main.go');
  const env = {...process.env, GOENV: 'off', GOFLAGS: '', GOWORK: 'off', GOTOOLCHAIN: 'local', GOPROXY: 'off',
    GOSUMDB: 'off', GOMAXPROCS: '2', CGO_ENABLED: '0', GOOS: '', GOARCH: ''};
  try {
    const results = [];
    for (const item of fixtures) {
      await writeFile(file, item.code);
      const stdout = execFileSync(go, ['run', '-p=1', file], {encoding: 'utf8', env, timeout: 45_000});
      results.push({...item, stdout});
    }
    for (const item of diagnostics) {
      await writeFile(file, item.code);
      const failed = spawnSync(go, ['run', '-p=1', file], {encoding: 'utf8', env, timeout: 45_000});
      if (failed.error) throw failed.error;
      assert.equal(failed.status, 1, failed.stderr);
      assert.ok(failed.stderr.includes(item.message), failed.stderr);
    }
    return results;
  } finally {await rm(scratch, {recursive: true, force: true});}
}

function stats(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const half = Math.floor(values.length / 2);
  return {median: values.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2,
    p95: sorted[Math.ceil(values.length * .95) - 1]};
}

async function measure(browser, profile, locations, native) {
  const rows = [];
  let safety;
  const compilerDiagnostics = [];
  for (let sample = 0; sample < samples; sample++) {
    const context = await browser.newContext({...profile.options, serviceWorkers: 'block'});
    const before = locations.requests.length;
    const seen = [];
    context.on('request', request => seen.push({origin: new URL(request.url()).origin, method: request.method()}));
    try {
      const opened = await openFrame(context, locations);
      const {frame} = opened;
      const preparationMs = await frame.evaluate(() => globalThis.goProbe.prepare());
      const cold = await run(frame, sum(3));
      expectOutput(cold, '5\n');
      assert.equal(await frame.locator('#result').textContent(), '5\n');
      const started = performance.now();
      const hot = await run(frame, sum(7));
      const hotWallMs = performance.now() - started;
      expectOutput(hot, '9\n');
      if (sample === 0) {
        for (const item of diagnostics) {
          const failure = await run(frame, item.code);
          assert.equal(failure.phase, 'compile', JSON.stringify(failure));
          const diagnostic = (failure.stdout + failure.stderr).trim();
          assert.match(diagnostic, new RegExp('main\\.go:' + (item.line ?? 3) + ':\\d+:'));
          assert.ok(diagnostic.includes(item.message), diagnostic);
          assert.equal((await frame.locator('#result').textContent()).trim(), diagnostic);
          compilerDiagnostics.push(diagnostic);
        }
        expectOutput(await run(frame, sum(3)), '5\n');
        for (const item of native) expectOutput(await run(frame, item.code), item.stdout);
        safety = await isolation(opened, context, locations);
      }
      assert.ok(seen.every(({origin, method}) => [locations.appOrigin, locations.runtimeOrigin].includes(origin) && method === 'GET'));
      assert.ok(locations.requests.slice(before).every(request => !request.credentials));
      rows.push({preparationMs, hotWallMs, cold: cold.measurements, hot: hot.measurements});
    } finally {await context.close();}
  }
  return {rows, safety, compilerDiagnostics, preparationMs: stats(rows.map(row => row.preparationMs)),
    hotWallMs: stats(rows.map(row => row.hotWallMs)),
    stageMs: Object.fromEntries(['cold', 'hot'].map(kind => [kind, Object.fromEntries(
      Object.keys(stages).map(stage => [stage, stats(rows.map(row => row[kind][stage].ms))]))])),
    maxLinearMemoryBytes: Object.fromEntries(Object.keys(stages).map(stage => [stage,
      Math.max(...rows.map(row => Math.max(row.cold[stage].memoryBytes, row.hot[stage].memoryBytes)))]))};
}

async function badLoad(browser, locations, manifest) {
  const context = await browser.newContext();
  try {
    const part = manifest.assets[0].parts[0];
    const path = new URL('/' + part.path, locations.runtimeOrigin).href;
    await context.route(path, route => route.fulfill({status: 200, contentType: 'application/octet-stream', body: Buffer.alloc(part.bytes)}));
    const {frame} = await openFrame(context, locations);
    const error = await run(frame, sum(3));
    assert.equal(error.phase, 'infrastructure');
    assert.match(error.detail, /[Ii]ntegridad|[Hh]ash|[Hh]uella/);
    await context.unroute(path);
    expectOutput(await run(frame, sum(3)), '5\n');
    return error.detail;
  } finally {await context.close();}
}

async function measureRecipes(browser, locations, recipes) {
  const context = await browser.newContext({serviceWorkers: 'block'});
  try {
    const {frame} = await openFrame(context, locations);
    await frame.evaluate(() => globalThis.goProbe.prepare());
    const before = locations.requests.length;
    await context.setOffline(true);
    const results = await browserRecipeOutcomes(frame, recipes);
    assert.equal(locations.requests.length, before, 'La práctica de Go generó tráfico durante la matriz sin red');
    return {...results, offline: true};
  } finally {await context.close();}
}

const reportPath = join(directory, recipeMode ? 'recipes-report.json' : 'report.json');
const report = {status: 'partial', environment: {arch: arch(), platform: platform(), release: release(), physicalRamBytes: totalmem(), node: process.version},
  samples, bandwidthMbps: bandwidth, transport: 'HTTP local, dos orígenes', results: [], errors: []};
let locations;
try {
  await mkdir(directory, {recursive: true});
  const manifest = JSON.parse(await readFile(join(dist, 'manifest.json')));
  assert.equal(manifest.versionTag, 'go' + goVersion);
  assert.equal(manifest.target, goTarget);
  assert.deepEqual(manifest.allowed, goPackages);
  const maxAsset = 25 * 1024 ** 2;
  for (const file of [...manifest.assets.flatMap(asset => asset.parts), ...manifest.worker]) {
    const bytes = await readFile(join(dist, file.path));
    assert.ok(file.bytes <= maxAsset);
    assert.equal(bytes.length, file.bytes);
    assert.equal(sha256(bytes), file.sha256);
  }
  const native = recipeMode ? await nativeRecipeOutcomes(go, directory) : await nativeCases();
  report.native = recipeMode ? native.map(({id, native: {phase, exit, stdout}}) => ({id, phase, exit, stdout}))
    : native.map(({name, stdout}) => ({name, stdout}));
  if (!recipeMode) report.nativeDiagnostics = diagnostics.map(({name, message}) => ({name, message}));
  report.toolchain = manifest.version;
  report.target = manifest.target;
  report.assets = manifest.assets;
  report.compressedBytes = manifest.assets.flatMap(asset => asset.parts).reduce((total, part) => total + part.bytes, 0);
  locations = await openOrigins(manifest);
  for (const [engine, launcher, sizes] of engines) {
    if (browserFilter && browserFilter !== engine) continue;
    const selected = sizes.filter(({name}) => !profileFilter || profileFilter === name);
    if (!selected.length) continue;
    let browser;
    try {
      browser = await launcher.launch();
      if (recipeMode) {
        const outcome = await measureRecipes(browser, locations, native);
        report.results.push({engine, version: browser.version(), ...outcome});
        const failures = [...outcome.cases, ...outcome.completions].filter(item => !item.passed);
        console.log(`${engine} · ${outcome.cases.filter(item => item.passed).length}/${outcome.cases.length} recetas · `
          + `${outcome.completions.filter(item => item.passed).length}/${outcome.completions.length} sugerencias`);
        for (const failure of failures) console.error(engine + ' · ' + JSON.stringify(failure));
        if (failures.length) report.errors.push({engine, error: failures.map(item => item.id).join(', ')});
        continue;
      }
      if (engine === 'chromium') report.failedLoad = await badLoad(browser, locations, manifest);
      for (const profile of selected) {
        try {
          console.log(engine + ' ' + profile.name + ' · ' + samples + ' muestras');
          const result = await measure(browser, profile, locations, native);
          report.results.push({engine, version: browser.version(), profile: profile.name, viewport: profile.options.viewport, ...result});
          console.log(engine + ' ' + profile.name + ' · frío p95 ' + Math.round(result.preparationMs.p95)
            + ' ms · revisión p95 ' + Math.round(result.hotWallMs.p95) + ' ms');
          const coldLimit = profile.options.isMobile ? 25_000 : 15_000;
          assert.ok(result.preparationMs.p95 <= coldLimit, 'La preparación excedió ' + coldLimit + ' ms en p95');
          assert.ok(result.hotWallMs.p95 <= 3_000, 'La revisión excedió 3 000 ms en p95');
        } catch (error) {
          report.errors.push({engine, profile: profile.name, error: error.message});
          console.error(engine + ' ' + profile.name + ' · ' + error.message);
        }
      }
    } catch (error) {
      report.errors.push({engine, error: error.message});
      console.error(engine + ' · ' + error.message);
    } finally {await browser?.close();}
  }
  if (!report.errors.length) {
    report.status = browserFilter || profileFilter || (!recipeMode && samples < 5) ? 'subset-complete' : 'matrix-complete';
    if (recipeMode && report.status === 'matrix-complete') {
      const recipes = goRecipeCases();
      if (recordRecipes) {
        const evidence = {version: goVersion, target: goTarget, fingerprint: goRecipeFingerprint(), native: true,
          engines: Object.fromEntries(report.results.map(({engine, version}) => [engine, version])),
          recipes: Object.fromEntries(recipes.map(({id, sha256}) => [id, sha256]))};
        const temporary = new URL(goRecipeEvidence.href + '.tmp');
        await writeFile(temporary, JSON.stringify(evidence, null, 2) + '\n');
        await rename(temporary, goRecipeEvidence);
      }
      const evidence = JSON.parse(await readFile(goRecipeEvidence, 'utf8'));
      assert.deepEqual(verifiedGoRecipes(evidence, recipes), recipes.map(({id}) => id), 'Acreditación Go desactualizada');
    }
  }
} catch (error) {
  report.status = 'partial';
  report.errors.push({error: error.message});
  console.error(error.stack);
} finally {
  locations?.close();
  await writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
  console.log('Informe: ' + reportPath);
  if (report.status === 'partial') process.exitCode = 1;
}
