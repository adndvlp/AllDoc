import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {copyFile, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {chromium, firefox, webkit} from '@playwright/test';
import {runtimeCSP, validateRuntimeLocation} from '../src/practice/isolation/policy.ts';
import {createRuntimeHandler} from './lib/runtime-http.mjs';
import {evidenceDirectory, release, revision, sha256} from './lib/rust-browser-assets.mjs';
import {boundWeblingsWorker, outputLimit} from './lib/rust-browser-output.mjs';

const dist = join(evidenceDirectory, 'dist');
const upstream = process.argv.includes('--upstream');
const framePath = '/frame.html' + (upstream ? '?upstream' : '');
const frameHtml = `<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Prueba del compilador Rust</title><main><h1>Prueba del compilador Rust</h1>
<label for="source">Código Rust</label><textarea id="source" rows="8"></textarea>
<button type="button">Ejecutar</button><output></output></main><script src="probe.js" defer></script>`;

function listen(server, host) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, host, () => resolve(`http://${host}:${server.address().port}`));
  });
}

async function inspectAssets() {
  const manifest = JSON.parse(await readFile(join(dist, 'manifest.json'), 'utf8'));
  assert.equal(manifest.release, release);
  assert.equal(manifest.revision, revision);
  const pieces = [...manifest.assets.flatMap(asset => asset.parts), ...manifest.worker];
  for (const {path, bytes, sha256: expected} of pieces) {
    const file = await readFile(join(dist, path));
    assert.equal(file.length, bytes, path);
    assert.equal(sha256(file), expected, path);
    assert.ok(bytes <= manifest.pagesLimit, path);
  }
  return {manifest, files: pieces.map(piece => piece.path)};
}

async function submit(frame, source) {
  await frame.getByLabel('Código Rust').fill(source);
  await frame.getByRole('button', {name: 'Ejecutar', exact: true}).click();
}

const result = frame => frame.evaluate(async () => {
  const outcome = await globalThis.rustProbe.state.pending;
  if (outcome.outcome !== 'result') return outcome;
  const {stdout, stderr, diagnostics, ...data} = outcome.result;
  return {outcome: 'result', elapsedMs: outcome.elapsedMs, ...data,
    stdoutBytes: new TextEncoder().encode(stdout ?? '').length,
    stderrBytes: new TextEncoder().encode(stderr ?? '').length,
    stdout: stdout?.slice(0, 512), stderr: stderr?.slice(0, 512),
    diagnostics: diagnostics?.map(({code, level, line, col}) => ({code, level, line, col})),
  };
});

async function measure(browser, appOrigin, runtimeOrigin, contextOptions, exhaustive) {
  const context = await browser.newContext({...contextOptions, serviceWorkers: 'block'});
  try {
    const requests = [];
    context.on('request', request => requests.push({origin: new URL(request.url()).origin, method: request.method()}));
    const page = await context.newPage();
    await page.goto(appOrigin);
    const frame = page.frames().find(item => item.url() === runtimeOrigin + framePath);
    assert.ok(frame, 'El frame de práctica debe cargar desde otro origen');
    await frame.waitForFunction(() => Boolean(globalThis.rustProbe));
    const environment = await frame.evaluate(() => {
      let parentDocumentReadable = true;
      try { void parent.document; } catch { parentDocumentReadable = false; }
      return {secureContext: isSecureContext, crossOriginIsolated, parentDocumentReadable};
    });
    assert.equal(environment.secureContext, true);
    assert.equal(environment.parentDocumentReadable, false);
    const prepareMs = await frame.evaluate(() => globalThis.rustProbe.prepare());

    await submit(frame, 'fn main() { println!("salida inicial"); }');
    const initial = await result(frame);
    const newline = upstream ? '' : '\n';
    assert.equal(initial.stdout, 'salida inicial' + newline, JSON.stringify(initial));
    assert.equal(initial.ok, true, JSON.stringify(initial));
    const beforeOffline = requests.length;
    await context.setOffline(true);
    const edited = `fn total(cajas: Vec<i32>) -> i32 {
        let mut suma = 0;
        for cantidad in cajas { if cantidad > 0 { suma += cantidad; } }
        suma
      }
      fn main() {
        let etiqueta = String::from("texto editado");
        println!("{etiqueta}: {}", total(vec![3, -2, 4]));
      }`;
    await submit(frame, edited);
    const offline = await result(frame);
    assert.equal(offline.stdout, 'texto editado: 7' + newline, JSON.stringify(offline));
    assert.equal(offline.ok, true, JSON.stringify(offline));

    await submit(frame, 'fn main() { let dato = String::from("a"); let _movido = dato; println!("{dato}"); }');
    const diagnostic = await result(frame);
    assert.equal(diagnostic.compileFailed, true, JSON.stringify(diagnostic));
    assert.ok(diagnostic.diagnostics?.some(item => item.code === 'E0382' && item.level === 'error' && item.line > 0), JSON.stringify(diagnostic));

    await submit(frame, 'fn main() { panic!("panic de prueba"); }');
    const panic = await result(frame);
    assert.equal(panic.ok, false, JSON.stringify(panic));
    assert.ok(!panic.compileFailed && panic.stderr?.includes('panic de prueba'), JSON.stringify(panic));
    const offlineRequests = requests.length - beforeOffline;
    assert.equal(offlineRequests, 0);
    await context.setOffline(false);

    const limits = {};
    if (exhaustive) {
      await submit(frame, `fn main() { print!("{}", "x".repeat(${outputLimit + 32})); }`);
      const longOutput = await result(frame);
      assert.equal(longOutput.ok, true, JSON.stringify(longOutput));
      limits.outputBytes = longOutput.stdoutBytes;
      limits.outputCapped = longOutput.stdoutBytes <= outputLimit;
      limits.outputTruncated = longOutput.truncated;
      if (!upstream) {
        assert.ok(limits.outputCapped && limits.outputTruncated, JSON.stringify(longOutput));
        await submit(frame, 'fn main() { print!("{}", "é".repeat(400_000)); eprint!("{}", "ú".repeat(200_000)); }');
        const mixed = await result(frame);
        assert.equal(mixed.ok, true, JSON.stringify(mixed));
        limits.mixedOutputBytes = mixed.stdoutBytes + mixed.stderrBytes;
        assert.ok(mixed.truncated && limits.mixedOutputBytes <= outputLimit, JSON.stringify(mixed));
      }

      await submit(frame, 'fn main() { loop { std::hint::spin_loop(); } }');
      await frame.waitForFunction(() => globalThis.rustProbe.state.status === 'Running...');
      await frame.evaluate(() => globalThis.rustProbe.stop());
      limits.cancellation = await result(frame);
      assert.equal(limits.cancellation.outcome, 'cancelled', JSON.stringify(limits.cancellation));

      await submit(frame, 'fn main() { loop { std::hint::spin_loop(); } }');
      limits.timeout = await result(frame);
      assert.equal(limits.timeout.outcome, 'timeout', JSON.stringify(limits.timeout));

      await submit(frame, 'fn main() { println!("recuperado"); }');
      limits.recovered = await result(frame);
      assert.equal(limits.recovered.stdout, 'recuperado' + newline, JSON.stringify(limits.recovered));
    }

    assert.ok(requests.every(({origin, method}) => [appOrigin, runtimeOrigin].includes(origin) && method === 'GET'));
    return {environment, prepareMs: Math.round(prepareMs), initial, offline, diagnostic, panic, offlineRequests, limits};
  } finally {
    await context.close();
  }
}

async function main() {
  const {manifest, files} = await inspectAssets();
  const report = {manifest, variant: upstream ? 'upstream' : 'bounded', runs: []};
  const reportPath = join(evidenceDirectory, upstream ? 'report-upstream.json' : 'report.json');
  await copyFile(new URL('./lib/rust-browser-frame.js', import.meta.url), join(dist, 'probe.js'));
  await writeFile(join(dist, 'frame.html'), frameHtml);
  if (!upstream) {
    await copyFile(new URL('./lib/rust-browser-output.mjs', import.meta.url), join(dist, 'output.mjs'));
    const original = await readFile(join(dist, 'weblings/worker.js'), 'utf8');
    await writeFile(join(dist, 'weblings/worker-bounded.js'), boundWeblingsWorker(original));
    files.push('weblings/worker-bounded.js', 'output.mjs');
  }
  let runtimeOrigin;
  let runtimeHandler;
  const runtime = createServer((request, response) => runtimeHandler(request, response));
  const app = createServer((request, response) => {
    if (request.url !== '/' || request.method !== 'GET') return response.writeHead(404).end();
    response.writeHead(200, {'Content-Type': 'text/html', 'Content-Security-Policy': `default-src 'none'; frame-src ${runtimeOrigin}`});
    response.end(`<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Origen de pruebas de AllDoc</title><iframe title="Rust" sandbox="allow-scripts allow-same-origin" width="95%" height="400" src="${runtimeOrigin}${framePath}"></iframe>`);
  });
  try {
    const appOrigin = await listen(app, '127.0.0.1');
    runtimeOrigin = await listen(runtime, 'localhost');
    const location = validateRuntimeLocation(appOrigin, runtimeOrigin);
    runtimeHandler = createRuntimeHandler({directory: dist, manifest: {...location,
      files: [...files, 'frame.html', 'manifest.json', 'probe.js'], csp: runtimeCSP(location)}});

    const engines = [chromium, firefox, webkit];
    const desktop = {viewport: {width: 1280, height: 800}};
    const sizes = [
      {name: 'escritorio', options: desktop},
      {name: 'tableta emulada', options: {viewport: {width: 820, height: 1180}, hasTouch: true, isMobile: true}},
      {name: 'celular emulado', options: {viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true}},
    ];
    for (const engine of engines) {
      const name = engine.name();
      let browser;
      try { browser = await engine.launch({timeout: 15_000}); }
      catch (error) {
        console.log(`${name}: sin medir (${error.message.split('\n')[0]})`);
        report.runs.push({engine: name, status: 'unavailable', reason: error.message.split('\n')[0]});
        continue;
      }
      try {
        for (const size of name === 'chromium' ? sizes : sizes.slice(0, 1)) {
          const row = {engine: name, version: browser.version(), size: size.name, viewport: size.options.viewport};
          try {
            const data = await measure(browser, appOrigin, runtimeOrigin, size.options, name === 'chromium' && size.options === desktop);
            report.runs.push({...row, status: 'measured', ...data});
            console.log(`${name} ${size.name}: carga ${data.prepareMs} ms, edición sin red ${data.offline.elapsedMs} ms`);
            if (data.limits.outputCapped === false) console.log('Salida supera 1 MiB: ' + data.limits.outputBytes + ' bytes');
            if (data.limits.outputCapped === true) console.log('Salida limitada: ' + data.limits.outputBytes + ' bytes');
          } catch (error) {
            report.runs.push({...row, status: 'failed', reason: error.message});
            console.error(`${name} ${size.name}: ${error.message}`);
          }
        }
      } finally {
        await browser.close();
      }
    }
    if (!report.runs.some(row => row.status === 'measured') || report.runs.some(row => row.status === 'failed')) process.exitCode = 1;
  } finally {
    app.close();
    runtime.close();
    await writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
    console.log('Informe: ' + reportPath);
  }
}

try { await main(); }
catch (error) { console.error(error.message); process.exitCode = 1; }
