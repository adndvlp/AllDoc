import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {arch, platform, release, tmpdir, totalmem} from 'node:os';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
import {chromium, firefox, webkit} from '@playwright/test';
import {armFixtures, armText, blinkMemoryLimit, cpuMemoryLimit} from './lib/asm-arm-probe/contract.mjs';
import {prepareAssets, pinnedLinker, probeDirectory} from './lib/asm-browser-assets.mjs';

const directory = 'tmp/asm-arm-browser-probe';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const budgets = {gzipBytes: 15 * 1024 ** 2, wasmBytes: blinkMemoryLimit + cpuMemoryLimit, coldMs: 5_000, runMs: 2_000};
const samples = [{width: 1280, height: 800}, {width: 390, height: 844}, {width: 320, height: 568}];
const report = {status: 'partial', host: {platform: platform(), arch: arch(), release: release(), node: process.version, ram: totalmem()},
  profile: 'armv6-a32', budgets, browsers: []};

function command(tool, args) {
  const result = spawnSync(tool, args, {encoding: 'utf8', timeout: 15_000});
  if (result.error) throw result.error;
  assert.equal(result.signal, null);
  return result;
}

async function nativeReference() {
  const assembler = process.env.ARM_REFERENCE_AS ?? 'clang';
  const args = assembler === 'clang' ? ['--target=arm-none-eabi', '-mcpu=arm1176jzf-s', '-c'] : ['-mcpu=arm1176jzf-s', '-EL'];
  const version = command(assembler, ['--version']);
  assert.equal(version.status, 0, version.stderr);
  const scratch = await mkdtemp(join(tmpdir(), 'alldoc-arm-native-'));
  const sourceFile = join(scratch, 'source.s'), objectFile = join(scratch, 'source.o');
  const cases = {};
  try {
    for (const [id, {source, expect}] of Object.entries(armFixtures)) {
      await writeFile(sourceFile, source);
      const assembled = command(assembler, [...args, '-o', objectFile, sourceFile]);
      if (expect.kind === 'assembly-error') {
        assert.notEqual(assembled.status, 0, id);
        assert.match(assembled.stderr, /source\.s:4:/, id);
        cases[id] = {status: assembled.status, diagnostic: assembled.stderr.replaceAll(sourceFile, 'source.s').trim()};
      } else {
        assert.equal(assembled.status, 0, assembled.stderr);
        const bytes = Buffer.from(armText(await readFile(objectFile)));
        const disassembler = process.env.ARM_REFERENCE_OBJDUMP;
        const dump = disassembler ? command(disassembler, ['-d', objectFile]) : undefined;
        if (dump) assert.equal(dump.status, 0, dump.stderr);
        cases[id] = {hex: bytes.toString('hex'), sha256: sha(bytes),
          ...(dump && {disassembly: dump.stdout.replaceAll(objectFile, 'source.o').trim()})};
      }
    }
    assert.notEqual(cases.baseline.sha256, cases.edited.sha256);
    const thumb = '.syntax unified\n.thumb\n.text\nmovs r0, #7\nbx lr\n';
    await writeFile(sourceFile, thumb);
    const assembled = command(assembler, [...args, '-o', objectFile, sourceFile]);
    assert.equal(assembled.status, 0, assembled.stderr);
    const thumbObject = await readFile(objectFile);
    assert.throws(() => armText(thumbObject), /código Thumb/);
    return {version: version.stdout.split('\n')[0], cases, thumbObjectRejected: true};
  } finally {
    await rm(scratch, {recursive: true, force: true});
  }
}

const pageHtml = `<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="data:,">
<title>ARM1176 A32</title><main><label for="code">Código A32</label><br>
<textarea id="code" rows="8" cols="24"></textarea><br>
<button id="prepare">Preparar</button> <button id="run" disabled>Ejecutar</button>
<button id="stop" disabled>Detener</button><br><output></output></main>
<script type="module" src="/frame.mjs"></script>`;

async function prepare() {
  const path = join(directory, 'assets');
  const manifest = await readFile(join(path, 'toolchain.json'), 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error;
    throw new Error('Faltan los binarios construidos de GNU as y Unicorn para el ensayo ARM');
  });
  const toolchain = JSON.parse(manifest);
  assert.deepEqual(toolchain.binutils, pinnedLinker);
  assert.equal(toolchain.gasTarget, 'arm-none-eabi');
  assert.equal(toolchain.unicornPort, 'fdfcc4fd5e7d4ceeebe6b4d65b19eea4aa655e5d');
  assert.match(toolchain.unicornCore, /^[a-f\d]{40}$/);
  const shared = join(probeDirectory, 'assets');
  const blink = await prepareAssets(shared, {includeLinker: false});
  const files = new Map();
  for (const name of ['as.elf', 'unicorn.mjs', 'unicorn.wasm', 'blinkenlib.mjs', 'blinkenlib.wasm']) {
    const vendor = name.startsWith('blinkenlib.');
    const bytes = await readFile(join(vendor ? shared : path, name));
    assert.equal(sha(bytes), vendor ? blink.files.find(file => file.name === name)?.sha256 : toolchain.files[name], name);
    if (name.endsWith('.wasm')) assert.equal(WebAssembly.validate(bytes), true, name);
    files.set(name, bytes);
  }
  report.toolchain = {...toolchain, blinkRevision: blink.blinkRevision};
  for (const name of ['frame', 'worker', 'contract']) {
    files.set(name + '.mjs', await readFile(new URL(`./lib/asm-arm-probe/${name}.mjs`, import.meta.url)));
  }
  for (const name of ['engine', 'limits']) {
    files.set(name + '.mjs', await readFile(new URL(`./lib/asm-browser-${name}.mjs`, import.meta.url)));
  }
  files.set('', Buffer.from(pageHtml));
  const entries = [...files].map(([name, bytes]) => [name, {bytes, gzip: gzipSync(bytes)}]);
  report.assets = entries.map(([name, {bytes, gzip}]) => ({name: name || 'index.html', bytes: bytes.length, gzipBytes: gzip.length, sha256: sha(bytes)}));
  assert.ok(report.assets.reduce((sum, file) => sum + file.gzipBytes, 0) <= budgets.gzipBytes, 'Presupuesto de descarga comprimida');
  return new Map(entries);
}

async function sampleBrowser(browser, origin, row) {
  const {viewport} = row;
  const context = await browser.newContext({viewport, serviceWorkers: 'block'});
  const requests = [];
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (!['http:', 'https:'].includes(url.protocol)) return route.continue();
    requests.push(url.href);
    return url.origin === origin && route.request().method() === 'GET' ? route.continue() : route.abort();
  });
  try {
    const page = await context.newPage();
    await page.goto(origin);
    await page.waitForFunction(() => Boolean(globalThis.armProbe));
    assert.ok(requests.every(url => [origin + '/', origin + '/frame.mjs'].includes(url)), 'Carga diferida ARM');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.getByRole('button', {name: 'Preparar', exact: true}).click();
    const prepared = await page.evaluate(() => globalThis.armProbe.ready);
    assert.match(prepared.outcome.gas, /GNU assembler.*2\.43\.1/);
    assert.equal(prepared.networkAttempts, 0);
    assert.ok(prepared.coldMs <= budgets.coldMs, 'Preparación en frío');
    row.prepared = prepared;

    async function run(source) {
      await page.getByRole('textbox', {name: 'Código A32'}).fill(source);
      await page.getByRole('button', {name: 'Ejecutar', exact: true}).click();
      const reply = await page.evaluate(() => globalThis.armProbe.last);
      assert.ok(reply.outcome, reply.error);
      return reply;
    }
    const start = requests.length;
    for (const [id, {source, expect}] of Object.entries(armFixtures)) {
      if (id === 'edited') await context.setOffline(true);
      const reply = await run(source);
      assert.equal(reply.networkAttempts, 0, id);
      assert.ok(reply.wasmBytes <= budgets.wasmBytes && reply.elapsedMs <= budgets.runMs, id);
      const observed = reply.outcome;
      for (const [name, expected] of Object.entries(expect)) assert.equal(observed[name], expected, `${id}: ${name}`);
      assert.equal(observed.sourceSha256, sha(source), id);
      assert.equal(observed.imageHex, report.native.cases[id].hex, id);
      assert.equal(observed.imageSha256, report.native.cases[id].sha256, id);
      if (expect.kind === 'assembly-error') assert.ok(observed.message, id);
      row.cases[id] = reply;
    }
    await page.evaluate(() => {globalThis.armProbe.cancelOnCpu = true;});
    row.cancelled = await run(armFixtures.loop.source);
    assert.equal(row.cancelled.outcome.kind, 'cancelled');
    await page.evaluate(() => {globalThis.armProbe.cancelOnCpu = false;});
    row.recovered = await run(armFixtures.edited.source);
    assert.equal(row.recovered.outcome.kind, 'returned');
    assert.equal(row.recovered.outcome.r0, 16);
    assert.equal(row.recovered.networkAttempts, 0);
    assert.equal(requests.length, start, 'Solicitudes al editar, cancelar y recrear el Worker offline');
    row.passed = true;
  } finally {
    await context.close();
  }
}

async function browserProbe() {
  const files = await prepare();
  const server = createServer((request, response) => {
    const name = request.url?.slice(1);
    const file = files.get(name);
    if (!file || request.method !== 'GET') return response.writeHead(404).end();
    const type = name.endsWith('.wasm') ? 'application/wasm' : name.endsWith('.mjs') ? 'text/javascript'
      : name.endsWith('.elf') ? 'application/octet-stream' : 'text/html; charset=utf-8';
    response.writeHead(200, {'Content-Type': type, 'Content-Encoding': 'gzip', 'Content-Length': file.gzip.length,
      'Content-Security-Policy': "default-src 'none'; script-src 'self' blob: 'wasm-unsafe-eval'; worker-src blob:; connect-src 'self'; img-src data:",
      'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'});
    response.end(file.gzip);
  });
  try {
    await new Promise((resolve, reject) => {server.once('error', reject); server.listen(0, '127.0.0.1', resolve);});
    const origin = 'http://127.0.0.1:' + server.address().port;
    for (const launcher of [chromium, firefox, webkit]) {
      let browser;
      const row = {name: launcher.name(), samples: []};
      report.browsers.push(row);
      try {
        browser = await launcher.launch({timeout: 15_000});
        row.version = browser.version();
        for (const viewport of samples) {
          const series = {viewport, cases: {}};
          row.samples.push(series);
          await sampleBrowser(browser, origin, series);
        }
        console.log(`${row.name}: ${row.samples.length} series ARM1176 aprobadas`);
      } catch (error) {
        row.error = String(error.message ?? error).slice(0, 1_000);
        console.error(`${row.name}: ${row.error.split('\n')[0]}`);
      } finally {
        await browser?.close();
      }
    }
    if (report.browsers.every(row => row.samples.length === samples.length && row.samples.every(sample => sample.passed))) {
      report.status = 'a32-browser-passed';
    }
    else process.exitCode = 1;
  } finally {
    server.close();
  }
}

await mkdir(directory, {recursive: true});
try {
  report.native = await nativeReference();
  console.log('Referencia nativa: ' + Object.keys(report.native.cases).length + ' casos de ensamblado y diagnóstico');
  if (process.argv.includes('--native')) report.status = 'native-assembly-only';
  else await browserProbe();
} catch (error) {
  report.error = String(error.message ?? error);
  console.error(report.error);
  process.exitCode = 1;
} finally {
  const file = join(directory, process.argv.includes('--native') ? 'native.json' : 'report.json');
  await writeFile(file, JSON.stringify(report, null, 2) + '\n');
  console.log('Informe: ' + file);
}
