import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import {cp, copyFile, mkdir, readFile, writeFile} from 'node:fs/promises';
import {arch, platform, release, totalmem} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium, firefox, webkit} from '@playwright/test';
import {asmRuntimeCSP, validateRuntimeLocation} from '../src/practice/isolation/policy.ts';
import {createRuntimeHandler} from './lib/runtime-http.mjs';
import {parseAsmSource} from './lib/asm-notes.mjs';
import {prepareAssets, probeDirectory} from './lib/asm-browser-assets.mjs';
import {createEngine, limits, nasmDiagnostic} from './lib/asm-browser-engine.mjs';
import * as fixture from './lib/asm-browser-fixtures.mjs';
import {asmFamilyCases, editAsmSource} from './lib/asm-family-cases.ts';

const assets = join(probeDirectory, 'assets');
const dist = join(probeDirectory, 'dist');
const nodeOnly = process.argv.includes('--node');
const reportPath = join(probeDirectory, nodeOnly ? 'node-report.json' : 'report.json');
const target = {gzipBytes: 10 * 1024 ** 2, coldMs: 8_000, warmMs: 2_000};
const frameHtml = `<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Prueba de ASM x86-64</title><main><label for="source">Código NASM</label><br>
<textarea id="source" cols="26" rows="9"></textarea><br>
<button type="button" disabled>Ejecutar</button><br><output></output></main>
<script type="module" src="/frame.mjs"></script>`;

function listen(server, hostname) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, hostname, () => resolve(`http://${hostname}:${server.address().port}`));
  });
}

async function editorSources() {
  const markdown = await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8');
  const examples = parseAsmSource(markdown).groups.flatMap(group => group.children).flatMap(note => note.body.examples);
  const hello = examples.find(example => example.id === 'asm/herramientas/primer-programa/hola-asm-elf64');
  assert.ok(hello?.code.includes('Hola, ASM'), 'Ejemplo Hello64 de AllDoc');
  const families = asmFamilyCases.map(({note, example, edits, before, after}) => {
    const id = `asm/${note}/${example}`;
    const seed = examples.find(recipe => recipe.id === id);
    assert.ok(seed && !seed.external, id);
    return {id, source: seed.code, edited: editAsmSource(seed.code, edits), before, after};
  });
  return {hello: hello.code, families};
}

function expectOutput(result, text, code = 0) {
  assert.deepEqual(result.event, {kind: 'exit', code}, JSON.stringify(result));
  assert.equal(result.stdout, text);
  assert.equal(result.stderr, '');
}

function expectDiagnostic(result) {
  assert.equal(result.event.kind, 'exit');
  assert.notEqual(result.event.code, 0);
  assert.equal(result.diagnostic?.line, 5);
  assert.match(result.diagnostic.message, /invalid combination of opcode and operands/i);
  assert.equal(result.elfHash, undefined);
}

function expectState(result, state) {
  assert.equal(result.event.kind, 'snapshot');
  for (const [name, value] of Object.entries(state)) assert.equal(result.state?.[name], value);
}

function expectFault(result, signal) {
  assert.equal(result.event.kind, 'signal', JSON.stringify(result));
  assert.equal(result.event.signal, signal);
}

function expectLimits({flood, busy, isolation}) {
  assert.deepEqual(flood.event, {kind: 'exit', code: 0});
  assert.ok(flood.truncated && flood.bytes <= limits.outputBytes);
  assert.ok(busy.event.kind === 'timeout' || (busy.event.kind === 'signal' && busy.event.signal === 24));
  expectOutput(isolation, '');
}

function excerpt(result) {
  return {...result, stdout: result.stdout?.slice(0, 160), stderr: result.stderr?.slice(0, 320)};
}

async function runNode(report, hello) {
  // El glue fijado espera una superficie web. Entregar bytes evita cualquier
  // lectura de red y Emscripten no recibe acceso al sistema de archivos de Node.
  globalThis.importScripts = () => {throw new Error('Red bloqueada');};
  const {default: createBlink} = await import(pathToFileURL(join(assets, 'blinkenlib.mjs')).href);
  const engine = await createEngine(createBlink, await readFile(join(assets, 'blinkenlib.wasm')),
    await readFile(join(assets, 'nasm.elf')));
  const run = async (source, steps = 0) => {
    const image = await engine.assemble(fixture.directElf(source), 'bin');
    assert.ok(image.bytes, image.result.stderr);
    const result = await engine.runElf(image.bytes, steps);
    return {...result, assemblyMs: image.result.ms, elfHash: createHash('sha256').update(image.bytes).digest('hex')};
  };
  report.initMs = engine.initMs;
  report.deniesMemoryGrowth = engine.deniesMemoryGrowth();
  assert.equal(report.deniesMemoryGrowth, true);
  report.version = (await engine.versions()).nasm.stdout.trim();
  const assembled = await engine.assemble(hello);
  assert.deepEqual(assembled.result.event, {kind: 'exit', code: 0});
  assert.equal(Buffer.from(assembled.bytes).readUInt16LE(16), 1);
  report.elf64ObjectBytes = assembled.bytes.length;

  const before = await run(hello);
  const after = await run(hello.replace('Hola, ASM', 'Edición real'));
  expectOutput(before, 'Hola, ASM\n');
  expectOutput(after, 'Edición real\n');
  assert.notEqual(before.elfHash, after.elfHash);
  const {result: invalid, bytes} = await engine.assemble(fixture.invalid);
  assert.equal(bytes, null);
  const diagnostic = {...invalid, diagnostic: nasmDiagnostic(invalid.stderr)};
  expectDiagnostic(diagnostic);
  const mov = await run(fixture.mov, 2);
  const flags = await run(fixture.flags, 2);
  const divide = await run(fixture.divide);
  const unmapped = await run(fixture.unmapped);
  expectState(mov, {rax: '0x000000000000002a'});
  expectState(flags, {of: 1, cf: 0});
  expectFault(divide, 8);
  expectFault(unmapped, 11);
  const limitResults = {flood: await run(fixture.flood), busy: await run(fixture.busy), isolation: await run(fixture.isolation)};
  expectLimits(limitResults);
  const scratchBefore = engine.scratch();
  const quota = await run(fixture.scratchQuota);
  report.scratch = {before: scratchBefore, after: engine.scratch(), case: excerpt(quota)};
  expectOutput(quota, '');
  assert.ok(report.scratch.after.bytes <= limits.scratchBytes);
  assert.ok(report.scratch.after.rejected > scratchBefore.rejected);
  expectOutput(await run(hello), 'Hola, ASM\n');
  report.cases = {before, after, diagnostic, mov, flags, divide, unmapped,
    limits: Object.fromEntries(Object.entries(limitResults).map(([key, result]) => [key, excerpt(result)]))};
  report.peakLinearBytes = engine.peakLinearBytes();
  report.notices = engine.notices();
  report.status = 'node-partial';
}

async function execute(frame, code, steps = 0) {
  await frame.getByLabel('Código NASM').fill(code);
  await frame.evaluate(steps => {globalThis.asmProbe.steps = steps;}, steps);
  await frame.getByRole('button', {name: 'Ejecutar'}).click();
  const reply = await frame.evaluate(() => globalThis.asmProbe.outcome);
  assert.ok(reply?.result, reply?.error ?? 'Sin respuesta del Worker');
  assert.equal(reply.blockedCalls, 0);
  return reply;
}

async function measure(browser, appOrigin, runtimeOrigin, inventory, {hello, families}, sample) {
  const viewport = {width: 1280, height: 800};
  const context = await browser.newContext({viewport, serviceWorkers: 'block'});
  const requests = [];
  let offline = false;
  try {
    await context.route('**/*', route => {
      const {origin, protocol} = new URL(route.request().url());
      if (['http:', 'https:'].includes(protocol)) {
        requests.push({origin, method: route.request().method(), url: route.request().url()});
        if (offline || ![appOrigin, runtimeOrigin].includes(origin) || route.request().method() !== 'GET') return route.abort();
      }
      return route.continue();
    });
    const page = await context.newPage();
    await page.goto(appOrigin);
    const frame = page.frames().find(candidate => candidate.url() === runtimeOrigin + '/frame.html');
    assert.ok(frame, 'Frame en un origen separado');
    await frame.waitForFunction(() => Boolean(globalThis.asmProbe));
    const environment = await frame.evaluate(() => {
      let parentReadable = true;
      try {void parent.document;} catch {parentReadable = false;}
      return {parentReadable, secureContext: isSecureContext, crossOriginIsolated,
        fits: document.documentElement.scrollWidth <= innerWidth};
    });
    assert.equal(environment.parentReadable, false);
    assert.equal(environment.secureContext, true);
    assert.equal(environment.fits, true);
    const cold = await frame.evaluate(() => globalThis.asmProbe.prepare());
    assert.equal(cold.result.deniesMemoryGrowth, true);
    const first = await execute(frame, hello);
    expectOutput(first.result, 'Hola, ASM\n');
    assert.equal(first.result.phase, 'execution');

    const edited = await execute(frame, hello.replace('Hola, ASM', 'Adios, ASM'));
    expectOutput(edited.result, 'Adios, ASM\n');
    assert.notEqual(first.result.sourceHash, edited.result.sourceHash);
    assert.notEqual(first.result.objectHash, edited.result.objectHash);
    assert.notEqual(first.result.elfHash, edited.result.elfHash);
    const versions = await frame.evaluate(() => globalThis.asmProbe.versions());
    assert.match(versions.result.nasm.stdout, /NASM version 3\.00/);
    const ld = inventory.find(file => file.name === 'ld.elf');
    const ldVersion = ld.build?.version ?? '2.43.50';
    assert.ok(versions.result.ld.stdout.includes(ldVersion), versions.result.ld.stdout);
    const coldMs = cold.prepareMs + first.elapsedMs;
    const warmMs = edited.elapsedMs;
    const row = {viewport, environment, coldMs, warmMs, downloadMs: cold.downloadMs, initMs: cold.result.initMs,
      peakLinearBytes: Math.max(first.peakLinearBytes, edited.peakLinearBytes),
      deniesMemoryGrowth: cold.result.deniesMemoryGrowth,
      assetTransferBytes: requests.filter(item => item.origin === runtimeOrigin)
        .reduce((bytes, item) => bytes + (inventory.find(file => '/' + file.name === new URL(item.url).pathname)?.bytes ?? 0), 0),
      first: first.result, edited: edited.result,
      toolchain: {nasm: versions.result.nasm.stdout.trim(), ld: versions.result.ld.stdout.split('\n')[0]}};
    if (sample === 0) {
      const start = requests.length;
      offline = true;
      await context.setOffline(true);
      const rejected = (await execute(frame, fixture.invalid)).result;
      assert.equal(rejected.phase, 'assembly');
      expectDiagnostic(rejected);
      const third = await execute(frame, hello.replace('Hola, ASM', 'Edición real'));
      expectOutput(third.result, 'Edición real\n');
      const recreated = await frame.evaluate(() => globalThis.asmProbe.createWorker());
      assert.equal(recreated.result.deniesMemoryGrowth, true);
      const recovered = await execute(frame, hello.replace('Hola, ASM', 'Worker nuevo'));
      expectOutput(recovered.result, 'Worker nuevo\n');
      assert.equal(requests.length - start, 0, 'Solicitudes durante la edición y la recreación offline');
      assert.notEqual(third.result.elfHash, recovered.result.elfHash);
      row.offline = {requests: 0, edited: third.result, recreatedInitMs: recreated.result.initMs,
        recovered: recovered.result, rejected};

      row.families = [];
      for (const {id, source, edited, before, after} of families) {
        const original = (await execute(frame, source)).result;
        const modified = (await execute(frame, edited)).result;
        expectOutput(original, before.stdout, before.code);
        expectOutput(modified, after.stdout, after.code);
        assert.equal(original.phase, 'execution');
        assert.equal(modified.phase, 'execution');
        assert.notEqual(original.elfHash, modified.elfHash);
        row.families.push({id, original, modified});
      }

      const mov = await execute(frame, fixture.mov, 2);
      const flags = await execute(frame, fixture.flags, 2);
      const divide = await execute(frame, fixture.divide);
      const unmapped = await execute(frame, fixture.unmapped);
      expectState(mov.result, {rax: '0x000000000000002a'});
      expectState(flags.result, {of: 1, cf: 0});
      expectFault(divide.result, 8);
      expectFault(unmapped.result, 11);
      const flood = await execute(frame, fixture.flood);
      const busy = await execute(frame, fixture.busy);
      const isolation = await execute(frame, fixture.isolation);
      expectLimits({flood: flood.result, busy: busy.result, isolation: isolation.result});
      const quota = await execute(frame, fixture.scratchQuota);
      expectOutput(quota.result, '');
      assert.ok(quota.scratch.bytes <= limits.scratchBytes);
      assert.ok(quota.scratch.rejected > 0);
      const final = await execute(frame, hello);
      expectOutput(final.result, 'Hola, ASM\n');
      assert.equal(final.scratch.rejected, 0);
      assert.equal(requests.length - start, 0);
      row.cases = {mov: mov.result, flags: flags.result, divide: divide.result, unmapped: unmapped.result,
        flood: excerpt(flood.result), busy: busy.result, isolation: isolation.result,
        scratchQuota: {...excerpt(quota.result), exhausted: quota.scratch, recovered: final.scratch}};
      row.peakLinearBytes = Math.max(row.peakLinearBytes, mov.peakLinearBytes, flags.peakLinearBytes,
        divide.peakLinearBytes, unmapped.peakLinearBytes, flood.peakLinearBytes, busy.peakLinearBytes,
        isolation.peakLinearBytes, quota.peakLinearBytes, final.peakLinearBytes);
      row.notices = final.notices;
    }
    if (sample === 2) {
      const narrow = {width: 320, height: 568};
      await page.setViewportSize(narrow);
      const fits = await frame.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
      assert.ok(fits, 'El lector de la prueba cabe a 320 px');
      const result = await execute(frame, hello);
      expectOutput(result.result, 'Hola, ASM\n');
      row.narrow = {viewport: narrow, fits, elapsedMs: result.elapsedMs};
    }
    assert.ok(requests.every(request => [appOrigin, runtimeOrigin].includes(request.origin) && request.method === 'GET'));
    return row;
  } finally {
    await context.close();
  }
}

async function runBrowsers(report, sources) {
  await mkdir(dist, {recursive: true});
  await cp(assets, dist, {recursive: true});
  const modules = ['engine', 'frame', 'limits', 'worker'];
  await Promise.all(modules.map(name => copyFile(new URL(`./lib/asm-browser-${name}.mjs`, import.meta.url), join(dist, name + '.mjs'))));
  await writeFile(join(dist, 'frame.html'), frameHtml);

  let runtimeOrigin;
  let handleRuntime;
  const runtime = createServer((request, response) => handleRuntime(request, response));
  const app = createServer((request, response) => {
    if (request.method !== 'GET' || request.url !== '/') return response.writeHead(404).end();
    response.writeHead(200, {'Content-Type': 'text/html', 'Content-Security-Policy': `default-src 'none'; frame-src ${runtimeOrigin}`});
    response.end(`<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>AllDoc · Prueba ASM</title>
<iframe title="ASM" width="95%" height="410" sandbox="allow-scripts allow-same-origin" src="${runtimeOrigin}/frame.html"></iframe>`);
  });
  report.runs = [];
  try {
    const appOrigin = await listen(app, '127.0.0.1');
    runtimeOrigin = await listen(runtime, 'localhost');
    const location = validateRuntimeLocation(appOrigin, runtimeOrigin);
    const csp = asmRuntimeCSP(location);
    report.csp = csp;
    const files = report.inventory.files.map(file => file.name);
    handleRuntime = createRuntimeHandler({directory: dist, manifest: {...location, csp,
      files: [...files, 'frame.html', ...modules.map(name => name + '.mjs')]}});
    for (const engine of [chromium, firefox, webkit]) {
      const row = {engine: engine.name(), samples: []};
      report.runs.push(row);
      let browser;
      try {
        browser = await engine.launch({timeout: 20_000});
        row.version = browser.version();
        for (let sample = 0; sample < 3; sample++) {
          row.samples.push(await measure(browser, appOrigin, runtimeOrigin, report.inventory.files, sources, sample));
        }
        row.coldP95Ms = Math.max(...row.samples.map(item => item.coldMs));
        row.warmMaxMs = Math.max(...row.samples.map(item => item.warmMs));
        row.withinTarget = row.coldP95Ms <= target.coldMs && row.warmMaxMs <= target.warmMs;
        console.log(`${row.engine}: ${row.samples.length} arranques, frío p95 ${Math.round(row.coldP95Ms)} ms, caliente máx. ${Math.round(row.warmMaxMs)} ms`);
      } catch (error) {
        row.error = error.message.slice(0, 1500);
        console.error(`${row.engine}: ${row.error.split('\n')[0]}`);
      } finally {
        await browser?.close();
      }
    }
    const complete = report.runs.every(row => row.samples.length === 3 && !row.error);
    report.withinTarget = complete && report.runs.every(row => row.withinTarget)
      && report.inventory.files.reduce((bytes, file) => bytes + file.gzipBytes, 0) <= target.gzipBytes;
    report.status = complete ? 'browser-measured' : 'partial';
    if (report.withinTarget && report.inventory.files.some(file => file.name === 'ld.elf' && file.build)) {
      report.decision = 'go para la integración mínima de Hello64';
    }
    if (!complete || (process.argv.includes('--require-budget') && !report.withinTarget)) process.exitCode = 1;
  } finally {
    app.close();
    runtime.close();
  }
}

const report = {status: 'blocked', mode: nodeOnly ? 'nasm-direct-elf' : 'nasm-gnu-ld-browser',
  host: {platform: platform(), arch: arch(), release: release(), ramBytes: totalmem(), node: process.version},
  network: nodeOnly ? 'Wasm en Node con artefactos en memoria' : 'HTTP loopback sin limitación, HTTP binario sin compresión',
  target, limits, decision: 'no-go mientras falte comprobar la matriz de navegador con GNU ld compilado desde la fuente fijada'};
await mkdir(probeDirectory, {recursive: true});
try {
  report.inventory = await prepareAssets(assets, {includeLinker: !nodeOnly});
  const sources = await editorSources();
  if (nodeOnly) await runNode(report, sources.hello);
  else await runBrowsers(report, sources);
} catch (error) {
  report.blocker = error.message.slice(0, 2000);
  console.error(report.blocker);
  process.exitCode = 1;
} finally {
  await writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
  console.log('Informe: ' + reportPath);
}
