import assert from 'node:assert/strict';
import {mkdir, writeFile} from 'node:fs/promises';
import {release, totalmem} from 'node:os';
import {join} from 'node:path';
import {chromium, firefox, webkit, devices} from '@playwright/test';
import {prepareCsharpProbe, probeDirectory, readCsharpProbe} from './lib/csharp-probe-assets.mjs';
import {withCsharpProbeServer} from './lib/csharp-probe-http.mjs';

const five = 'using System; Console.WriteLine(2 + 3);';
const invalid = 'using System; /* 🧪 */ int x = "hola"; Console.WriteLine(x);';
const outputDirectory = join(probeDirectory, 'evidence');
const mbps = 30;

function expectExecution(result, stdout, exit = 0) {
  assert.equal(result.phase, 'execution', JSON.stringify(result));
  assert.equal(result.stdout, stdout);
  assert.equal(result.stderr, '');
  assert.equal(result.exit, exit);
}

async function runProfile(browser, browserType, profile, options, location, evidence) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const traffic = [];
  const requests = new Map();
  const transfers = [];
  const browserMessages = evidence.browserMessages = [];
  const recorded = new Set([location.app, location.runtime]);
  context.on('console', message => {
    if (browserMessages.length < 40 && ['error', 'warning'].includes(message.type())) {
      browserMessages.push({stage: evidence.stage, level: message.type(), message: message.text().slice(0, 4000),
        location: message.location()});
    }
  });
  context.on('weberror', event => {
    if (browserMessages.length < 40) browserMessages.push({stage: evidence.stage, level: 'error',
      message: String(event.error().stack ?? event.error()).slice(0, 4000)});
  });
  context.on('request', request => {
    const url = new URL(request.url());
    const row = {origin: url.origin, path: url.pathname, hasQuery: Boolean(url.search), method: request.method(), stage: evidence.stage};
    requests.set(request, row);
    traffic.push(row);
  });
  context.on('response', response => {
    const row = requests.get(response.request());
    if (row) row.status = response.status();
  });
  context.on('requestfailed', request => {
    const row = requests.get(request);
    if (row) row.failure = request.failure()?.errorText;
  });
  context.on('requestfinished', request => {
    const row = requests.get(request);
    if (row) transfers.push(request.sizes().then(size => {
      row.bodyBytes = size.responseBodySize >= 0 ? size.responseBodySize : null;
      row.timing = request.timing();
    }, () => {}));
  });
  const label = browserType + '-' + profile;
  const cases = evidence.cases;
  let frame;
  try {
    if (browserType === 'chromium') {
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', {offline: false, latency: 0, connectionType: 'wifi',
        downloadThroughput: mbps * 1_000_000 / 8, uploadThroughput: mbps * 1_000_000 / 8});
      evidence.downloadLimitMbps = mbps;
    }
    evidence.stage = 'cold';
    const started = performance.now();
    await page.goto(location.app);
    assert.equal(traffic.some(row => row.origin === location.runtime), false, 'Carga del runtime antes de abrir');
    await page.getByRole('button', {name: 'Abrir prototipo'}).click();
    const contents = page.frameLocator('iframe[title="Prototipo C#"]');
    await contents.getByRole('button', {name: 'Preparar'}).waitFor();
    frame = page.frames().find(item => item.url() === location.runtime + '/frame.html');
    assert.ok(frame, 'No se encontró el iframe aislado');
    await frame.waitForFunction(() => Boolean(globalThis.csharpProbe));
    assert.equal(await frame.evaluate(() => csharpProbe.parentBlocked()), true, 'El iframe pudo leer la página padre');
    evidence.cold = {...await frame.evaluate(() => csharpProbe.prepare()), elapsedMs: performance.now() - started};
    assert.equal(evidence.cold.networkBlocked, true);
    assert.equal(evidence.cold.roslyn, '5.0.0.0');
    assert.match(evidence.cold.runtime, /10\.0\.16/);

    async function start(source, input) {
      await frame.getByRole('textbox', {name: 'Program.cs'}).fill(source);
      if (input) await frame.evaluate(value => csharpProbe.input(value), input);
      await frame.getByRole('button', {name: 'Ejecutar'}).click({timeout: 12_000});
    }
    const result = () => frame.evaluate(() => csharpProbe.result());
    async function execute(id, source, verify, input) {
      evidence.stage = id;
      await start(source, input);
      const outcome = await result();
      cases[id] = outcome;
      verify(outcome);
      return outcome;
    }
    await execute('P5.1', five, outcome => expectExecution(outcome, '5\n'));
    await execute('P5.2', 'using System; Console.WriteLine(2 + 8);', outcome => expectExecution(outcome, '10\n'));
    const diagnostic = outcome => {
      assert.equal(outcome.phase, 'compilation', JSON.stringify(outcome));
      assert.equal(outcome.stdout, '');
      const error = outcome.diagnostics.find(item => item.id === 'CS0029');
      assert.ok(error, JSON.stringify(outcome.diagnostics));
      assert.deepEqual([error.line, error.column, error.start, error.length], [1, invalid.indexOf('"') + 1, invalid.indexOf('"'), 6]);
    };
    await execute('P5.3', invalid, diagnostic);
    await page.screenshot({path: join(outputDirectory, label + '-diagnostico.png')});
    const beforeOffline = traffic.length;
    await context.setOffline(true);
    try {
      await execute('P5.4', 'using System; Console.WriteLine(7 * 6);', outcome => expectExecution(outcome, '42\n'));
      await execute('P5.4-diagnostico', invalid, diagnostic);
      assert.deepEqual(traffic.slice(beforeOffline), [], 'La compilación offline generó solicitudes');
    } finally {await context.setOffline(false);}
    await execute('P5.5', 'using System; throw new InvalidOperationException("prueba");', outcome => {
      assert.equal(outcome.phase, 'runtime-error');
      assert.equal(outcome.exception, 'System.InvalidOperationException');
      assert.equal(outcome.error, 'prueba');
    });
    await execute('P5.6', 'using System; using System.Threading.Tasks; await Task.Delay(10); Console.WriteLine("fin");',
      outcome => expectExecution(outcome, 'fin\n'));
    await execute('canales', 'using System; Console.Write(Console.ReadLine()); Console.Error.Write(args[0]); return 7;', outcome => {
      assert.deepEqual([outcome.stdout, outcome.stderr, outcome.exit], ['Ana', 'aula norte', 7]);
    }, {stdin: 'Ana\nresto', args: ['aula norte']});
    await execute('entrada-agotada', 'System.Console.Write(System.Console.ReadLine() ?? "EOF");',
      outcome => expectExecution(outcome, 'EOF'));
    await execute('salida-limitada', 'using System; Console.Write(new string(\'x\', 65532)); Console.Error.Write("🧪x");', outcome => {
      assert.equal(new TextEncoder().encode(outcome.stdout + outcome.stderr).length, 65536);
      assert.equal(outcome.stderr, '🧪');
      assert.equal(outcome.truncated, true);
    });

    evidence.stage = 'P5.7';
    const loop = 'while (true) { }';
    await start(loop);
    await frame.waitForFunction(() => csharpProbe.phase() === 'executing', null, {timeout: 10_000});
    await frame.getByRole('button', {name: 'Cancelar'}).click();
    cases['P5.7'] = await result();
    assert.equal(cases['P5.7'].phase, 'cancelled');
    assert.equal(await frame.getByRole('textbox', {name: 'Program.cs'}).inputValue(), loop);
    evidence.stage = 'warm-prepare';
    evidence.warm = await frame.evaluate(() => csharpProbe.prepare());
    await execute('P5.7-recuperacion', five, outcome => expectExecution(outcome, '5\n'));
    await execute('P5.7-timeout', loop, outcome => assert.deepEqual(outcome, {phase: 'timeout', stage: 'execution'}));
    await frame.evaluate(() => csharpProbe.prepare());

    for (let index = 0; index < 20; index++) {
      if (index % 2 === 0) await execute('P5.8-' + index, `System.Console.Write(${index});`, outcome => expectExecution(outcome, String(index)));
      else await execute('P5.8-' + index, invalid, diagnostic);
    }
    evidence.stage = 'recycling';
    await frame.evaluate(() => csharpProbe.reset());
    evidence.recycled = await frame.evaluate(() => csharpProbe.prepare());
    await execute('tras-reciclaje', five, outcome => expectExecution(outcome, '5\n'));
    await page.screenshot({path: join(outputDirectory, label + '-resultado.png')});

    evidence.stage = 'retry-prepare';
    await page.reload();
    await page.getByRole('button', {name: 'Abrir prototipo'}).click();
    const retryFrame = page.frameLocator('iframe[title="Prototipo C#"]');
    const retryButton = retryFrame.getByRole('button', {name: 'Preparar'});
    await page.route(location.runtime + '/manifest.json', route => route.abort(), {times: 1});
    await retryButton.click();
    await retryFrame.getByRole('status').filter({hasText: /^Error de preparación\./}).waitFor();
    assert.ok(await retryButton.isEnabled(), 'La preparación fallida debe permitir reintentar');
    await retryButton.click();
    await retryFrame.getByRole('status').filter({hasText: /^Listo$/}).waitFor({timeout: 50_000});
    cases['recuperacion-carga'] = {phase: 'ready'};
    assert.ok(traffic.every(row => recorded.has(row.origin)), 'Se solicitaron recursos a un origen externo');
    evidence.stage = 'complete';
  } finally {
    await Promise.all(transfers);
    evidence.traffic = traffic;
    for (const [stage, label] of [['cold', 'cold'], ['warm-prepare', 'warm']]) {
      const requests = traffic.filter(row => row.stage === stage);
      evidence[label + 'Bytes'] = requests.reduce((bytes, row) => bytes + (row.bodyBytes ?? 0), 0);
      evidence[label + 'UnknownSizes'] = requests.filter(row => row.bodyBytes == null).length;
    }
    const available = Object.values(cases).map(result => result.linearMemoryBytes).filter(value => typeof value === 'number');
    evidence.memory = {linearMaxBytes: available.length ? Math.max(...available) : null, processBytes: null};
    await context.close();
  }
}

async function main(report) {
  if (process.argv.includes('--prepare')) await prepareCsharpProbe();
  const prepared = await readCsharpProbe();
  report.manifest = prepared.manifest;
  await withCsharpProbeServer(prepared, async location => {
    for (const engine of [chromium, firefox, webkit]) {
      let browser;
      try {
        browser = await engine.launch({timeout: 20_000});
        const profiles = [['escritorio', {}]];
        if (engine === chromium) profiles.push(['movil-emulado', devices['Pixel 7']]);
        for (const [profile, options] of profiles) {
          const row = {engine: engine.name(), version: browser.version(), profile, cases: {}};
          report.browsers.push(row);
          try {await runProfile(browser, engine.name(), profile, options, location, row);}
          catch (error) {
            row.error = error.message;
            console.error(engine.name(), profile, row.stage, error.message);
            const messages = row.browserMessages?.filter(item => item.stage === row.stage) ?? [];
            for (const message of messages.slice(-3)) {
              console.error(message.message.split('\n')[0]);
            }
          }
          console.log(engine.name(), profile, row.stage, Math.round(row.cold?.elapsedMs ?? 0) + ' ms');
        }
      } catch (error) {report.errors.push({engine: engine.name(), message: error.message});}
      finally {await browser?.close();}
    }
  });
}

await mkdir(outputDirectory, {recursive: true});
const report = {browsers: [], errors: [], decision: 'pending', os: process.platform, osRelease: release(),
  arch: process.arch, hostMemoryBytes: totalmem()};
try {await main(report);} catch (error) {report.errors.push({message: error.message});}
const failed = report.browsers.length !== 4 || report.browsers.some(row => row.stage !== 'complete' || row.coldUnknownSizes > 0)
  || report.errors.length > 0;
const budgetExceeded = report.browsers.some(row => row.coldBytes > 25 * 1024 ** 2 ||
  (row.downloadLimitMbps && row.cold?.elapsedMs > 10_000) || row.cases['P5.2']?.compileMs > 3_000 ||
  row.memory?.linearMaxBytes > 256 * 1024 ** 2);
report.decision = failed ? 'incomplete' : budgetExceeded ? 'no-go-budget' : 'candidate-pending-physical-devices';
const file = join(outputDirectory, 'report.json');
await writeFile(file, JSON.stringify(report, null, 2) + '\n');
for (const error of report.errors) console.error(error.engine ?? 'C#', error.message);
console.log('Resultado:', report.decision, '· Informe:', file);
if (failed || budgetExceeded) process.exitCode = 1;
