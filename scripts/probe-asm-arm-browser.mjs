import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {arch, platform, release, tmpdir, totalmem} from 'node:os';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
import {chromium, firefox, webkit} from '@playwright/test';
import {armProfile, armText, blinkMemoryLimit, cpuMemoryLimit} from './lib/asm-arm-probe/contract.mjs';
import {fixturesForProfile} from './lib/asm-arm-probe/fixtures.mjs';
import {a32Source, thumbSource} from '../src/practice/adapters/asm-arm/programs.ts';
import {readArmProbeAssets, armProbeDirectory} from './lib/asm-arm-preview-assets.mjs';

const directory = armProbeDirectory;
const profileId = process.argv.includes('--a64') ? 'armv8a-a64' : process.argv.includes('--thumb') ? 'armv6m-thumb' : 'armv6-a32';
const profile = armProfile(profileId);
const fixtures = fixturesForProfile(profileId);
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const budgets = {gzipBytes: 15 * 1024 ** 2, wasmBytes: blinkMemoryLimit + cpuMemoryLimit, coldMs: 5_000, runMs: 2_000};
const samples = [{width: 1280, height: 800}, {width: 390, height: 844}, {width: 320, height: 568}];
const report = {status: 'partial', host: {platform: platform(), arch: arch(), release: release(), node: process.version, ram: totalmem()},
  profile: profileId, budgets, browsers: []};

function command(tool, args) {
  const result = spawnSync(tool, args, {encoding: 'utf8', timeout: 15_000});
  if (result.error) throw result.error;
  assert.equal(result.signal, null);
  return result;
}

async function nativeReference() {
  // Clang deja R_ARM_CALL en llamadas locales A32. GNU as resuelve
  // estas etiquetas en el objeto autocontenido, igual que el Worker.
  const assembler = process.env.ARM_REFERENCE_AS ?? (profile.thumb || profile.a64 ? 'clang' : 'arm-none-eabi-as');
  const argsFor = cpu => assembler === 'clang' ? ['--target=arm-none-eabi', `-mcpu=${cpu}`, '-c'] : [`-mcpu=${cpu}`, '-EL'];
  const args = profile.a64 ? [...(assembler === 'clang' ? ['--target=aarch64-none-elf', '-c'] : ['-EL']),
    '-march=armv8-a'] : argsFor(profile.cpu);
  const version = command(assembler, ['--version']);
  assert.equal(version.status, 0, version.stderr);
  const scratch = await mkdtemp(join(tmpdir(), 'alldoc-arm-native-'));
  const sourceFile = join(scratch, 'source.s'), objectFile = join(scratch, 'source.o');
  const cases = {};
  try {
    for (const [id, {source, expect}] of Object.entries(fixtures)) {
      await writeFile(sourceFile, source);
      const assembled = command(assembler, [...args, '-o', objectFile, sourceFile]);
      if (expect.kind === 'assembly-error') {
        assert.notEqual(assembled.status, 0, id);
        assert.match(assembled.stderr, new RegExp(`source\\.s:${expect.line}:`), id);
        cases[id] = {status: assembled.status, diagnostic: assembled.stderr.replaceAll(sourceFile, 'source.s').trim()};
      } else {
        assert.equal(assembled.status, 0, assembled.stderr);
        const object = await readFile(objectFile);
        if (expect.kind === 'load-error') {
          assert.throws(() => armText(object, profileId), /reubicaciones/, id);
          cases[id] = {rejected: true};
          continue;
        }
        if (profile.a64) assert.throws(() => armText(object, 'armv6-a32'), /ELF32/);
        const bytes = Buffer.from(armText(object, profileId));
        const disassembler = process.env.ARM_REFERENCE_OBJDUMP;
        const dump = disassembler ? command(disassembler, ['-d', objectFile]) : undefined;
        if (dump) assert.equal(dump.status, 0, dump.stderr);
        cases[id] = {hex: bytes.toString('hex'), sha256: sha(bytes),
          ...(dump && {disassembly: dump.stdout.replaceAll(objectFile, 'source.o').trim()})};
      }
    }
    assert.notEqual(cases.baseline.sha256, cases.edited.sha256);
    if (!profile.a64) {
      const opposite = profile.thumb ? a32Source('mov r0, #7\nbx lr') : thumbSource('movs r0, #7\nbx lr');
      await writeFile(sourceFile, opposite);
      const assembled = command(assembler, [...argsFor('arm1176jzf-s'), '-o', objectFile, sourceFile]);
      assert.equal(assembled.status, 0, assembled.stderr);
      const oppositeObject = await readFile(objectFile);
      assert.throws(() => armText(oppositeObject, profileId), /contiene código/);
    }
    return {version: version.stdout.split('\n')[0], cases, oppositeObjectRejected: true};
  } finally {
    await rm(scratch, {recursive: true, force: true});
  }
}

const pageHtml = `<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="data:,">
<title>${profile.title}</title><main data-arm-profile="${profileId}"><label for="code">Código</label><br>
<textarea id="code" rows="8" cols="24"></textarea><br>
<button id="prepare">Preparar</button> <button id="run" disabled>Ejecutar</button>
<button id="stop" disabled>Detener</button><br><output></output></main>
<script type="module" src="/frame.mjs"></script>`;

async function prepare() {
  const {files, toolchain} = await readArmProbeAssets({fetchMissing: true, profile: profileId});
  report.toolchain = toolchain;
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
    assert.equal(prepared.outcome.profile, profileId);
    assert.equal(prepared.networkAttempts, 0);
    assert.ok(prepared.coldMs <= budgets.coldMs, 'Preparación en frío');
    row.prepared = prepared;

    async function run(source) {
      await page.getByRole('textbox', {name: 'Código', exact: true}).fill(source);
      await page.getByRole('button', {name: 'Ejecutar', exact: true}).click();
      const reply = await page.evaluate(() => globalThis.armProbe.last);
      assert.ok(reply.outcome, reply.error);
      return reply;
    }
    const start = requests.length;
    for (const [id, {source, expect}] of Object.entries(fixtures)) {
      if (id === 'edited') await context.setOffline(true);
      const reply = await run(source);
      row.cases[id] = reply;
      assert.equal(reply.networkAttempts, 0, id);
      assert.ok(reply.wasmBytes <= budgets.wasmBytes && reply.elapsedMs <= budgets.runMs, id);
      const observed = reply.outcome;
      for (const [name, expected] of Object.entries(expect)) assert.equal(observed[name], expected, `${id}: ${name}`);
      assert.equal(observed.sourceSha256, sha(source), id);
      assert.equal(observed.imageHex, report.native.cases[id].hex, id);
      assert.equal(observed.imageSha256, report.native.cases[id].sha256, id);
      if (expect.kind === 'assembly-error' || expect.kind === 'load-error') assert.ok(observed.message, id);
      else assert.equal(observed.model, profile.model, id);
    }
    await page.evaluate(() => {globalThis.armProbe.cancelOnCpu = true;});
    row.cancelled = await run(fixtures.loop.source);
    assert.equal(row.cancelled.outcome.kind, 'cancelled');
    await page.evaluate(() => {globalThis.armProbe.cancelOnCpu = false;});
    row.recovered = await run(fixtures.edited.source);
    for (const [field, expected] of Object.entries(fixtures.edited.expect)) {
      assert.equal(row.recovered.outcome[field], expected, 'recuperación: ' + field);
    }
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
        console.log(`${row.name}: ${row.samples.length} series ${profile.title} aprobadas`);
      } catch (error) {
        row.error = String(error.message ?? error).slice(0, 1_000);
        console.error(`${row.name}: ${row.error.split('\n')[0]}`);
      } finally {
        await browser?.close();
      }
    }
    if (report.browsers.every(row => row.samples.length === samples.length && row.samples.every(sample => sample.passed))) {
      report.status = profile.status;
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
  const file = join(directory, process.argv.includes('--native') ? profile.report.replace('report', 'native') : profile.report);
  await writeFile(file, JSON.stringify(report, null, 2) + '\n');
  console.log('Informe: ' + file);
}
