import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {createRuntimeHandler} from './runtime-http.mjs';
import {cppDist, stageCppProbe} from './cpp-probe-stage.mjs';
import {edited, exerciseCpp, expectOutput, stats, unexpectedImport} from './cpp-probe-cases.mjs';
import {runCppRecipes} from './cpp-web-recipes.mjs';

function listen(server, host) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, host, () => resolve('http://' + host + ':' + server.address().port));
  });
}

async function openFixture(context, appOrigin, runtimeOrigin, sample, cold) {
  const page = await context.newPage();
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  await page.goto(appOrigin);
  assert.ok(requests.every(url => new URL(url).origin === appOrigin), JSON.stringify(requests));
  await page.getByRole('button', {name: 'Abrir práctica'}).click();
  const selector = page.frameLocator('iframe');
  await selector.locator('textarea').waitFor({state: 'visible'});
  const frame = page.frames().find(candidate => new URL(candidate.url()).origin === runtimeOrigin);
  assert.ok(frame);
  await frame.waitForFunction(() => !!globalThis.cppProbe);
  assert.equal(await frame.evaluate(() => {
    try {return window.parent.document === document;} catch (error) {return error.name;}
  }), 'SecurityError');
  assert.ok(requests.every(url => !url.endsWith('/manifest.json') && !/\.gz\.part-\d+$/.test(url)));
  const response = await context.request.head(runtimeOrigin + '/c-browser-guest.mjs');
  assert.equal(response.status(), 200);
  assert.match(response.headers()['content-security-policy'], /connect-src 'none'/);
  assert.equal(response.headers()['x-content-type-options'], 'nosniff');
  const preparation = await frame.evaluate(async () => {
    const start = performance.now();
    const versions = await globalThis.cppProbe.prepare();
    const network = performance.getEntriesByType('resource').filter(entry => /\.gz\.part-\d+$/.test(entry.name))
      .map(({name, transferSize, encodedBodySize}) => ({path: new URL(name).pathname.slice(1), transferSize, encodedBodySize}));
    return {ms: performance.now() - start, versions, network};
  });
  assert.deepEqual(preparation.versions, {clang: '20.1.2', lld: '20.1.2'});
  if (cold) {
    assert.equal(preparation.network.length, sample.parts.length);
    for (const part of sample.parts) {
      const entry = preparation.network.find(asset => asset.path === part.path);
      assert.ok(entry, part.path);
      assert.equal(entry.encodedBodySize, part.bytes, part.path);
      assert.ok(entry.transferSize >= part.bytes, part.path);
    }
  }
  return {page, requests, frame, preparation};
}

async function exerciseBrowser(browser, options, location, sample) {
  const cold = [];
  const warm = [];
  const builds = [];
  const memory = [];
  let results;
  const {appOrigin, runtimeOrigin} = location;
  for (let i = 0; i < 5; i++) {
    const context = await browser.newContext(options);
    try {
      const opened = await openFixture(context, appOrigin, runtimeOrigin, sample, true);
      cold.push(opened.preparation);
      await opened.page.close();
      const {page, frame, preparation, requests} = await openFixture(context, appOrigin, runtimeOrigin, sample);
      warm.push(preparation);
      const click = async (source, input) => {
        await frame.locator('textarea').fill(source);
        await frame.evaluate(value => globalThis.cppProbe.input(value), input);
        await frame.getByRole('button', {name: 'Ejecutar'}).click();
      };
      const result = () => frame.evaluate(() => globalThis.cppProbe.result());
      const run = async (source, input) => {
        await click(source, input);
        return result();
      };
      for (let j = 0; j < 2; j++) {
        const start = performance.now();
        const outcome = await run(edited);
        expectOutput(outcome, '10\n');
        builds.push(performance.now() - start);
        memory.push({clang: outcome.clangMemoryBytes, lld: outcome.lldMemoryBytes, guest: outcome.memoryBytes});
      }
      if (i === 4) {
        const refused = await frame.evaluate(async bytes => {
          const guest = await WebAssembly.compile(Uint8Array.from(bytes));
          const worker = new Worker('/c-browser-guest.mjs', {type: 'module'});
          let timer;
          try {
            return await new Promise((resolve, reject) => {
              timer = setTimeout(() => reject(new Error('Worker WASI sin respuesta')), 5000);
              worker.onerror = event => reject(new Error(event.message));
              worker.onmessage = ({data}) => {
                if (data.phase === 'ready') worker.postMessage({action: 'execute', guest, input: {}});
                else resolve(data);
              };
            });
          } finally {clearTimeout(timer); worker.terminate();}
        }, unexpectedImport);
        assert.equal(refused.exit, null);
        assert.match(refused.error, /Importación WASI fuera del perfil: host\.net/);
        await page.evaluate(origin => {
          document.querySelector('iframe').contentWindow.postMessage({action: 'execute', code: 'int main() {}'}, origin);
        }, runtimeOrigin);
        assert.equal((await result()).stdout, '10\n');
        let networkAtOffline;
        results = await exerciseCpp(run, async () => {
          networkAtOffline = requests.length;
          await context.setOffline(true);
        }, async (source, stage) => {
          await click(source);
          await frame.waitForFunction(phase => globalThis.cppProbe.phase() === phase, stage);
          if (stage === 'compiling') await delay(150);
          await frame.getByRole('button', {name: 'Cancelar'}).click();
          assert.equal(await frame.locator('textarea').inputValue(), source);
          return result();
        });
        assert.equal(requests.length, networkAtOffline, JSON.stringify(requests.slice(networkAtOffline)));
      }
    } finally {await context.close();}
  }
  const buildTimes = stats(builds);
  assert.ok(buildTimes.p95 <= (options.isMobile ? 10000 : 5000), JSON.stringify(buildTimes));
  return {cold: stats(cold.map(row => row.ms)), warm: stats(warm.map(row => row.ms)), builds: buildTimes,
    preparation: {cold, warm}, memory, results};
}

async function browserMatrix(report, location, staged, exercise = exerciseBrowser) {
  const {chromium, firefox, webkit, devices} = await import('@playwright/test');
  for (const engine of [chromium, firefox, webkit]) {
    let browser;
    try {
      browser = await engine.launch({timeout: 20_000});
      const profiles = [['escritorio', {}]];
      if (engine === chromium) profiles.push(['móvil emulado', devices['Pixel 7']]);
      for (const [profile, options] of profiles) {
        console.log(engine.name() + ' · ' + profile);
        const measurement = await exercise(browser, options, location, staged);
        report.browsers.push({engine: engine.name(), version: browser.version(), profile, ...measurement});
      }
    } catch (error) {
      report.errors.push({engine: engine.name(), message: error.message});
      console.error(engine.name() + ': ' + error.message);
    } finally {await browser?.close();}
  }
}

export async function probeBrowsers(report, external) {
  if (external) {
    const staged = await stageCppProbe(external.appOrigin, external.runtimeOrigin);
    return browserMatrix(report, staged, staged);
  }
  return withCppProbeServer((location, staged) => browserMatrix(report, location, staged));
}

export function probeBrowserRecipes(report, recipes) {
  return withCppProbeServer((location, staged) => browserMatrix(report, location, staged, async (browser, options) => {
    const context = await browser.newContext(options);
    try {
      const {frame, preparation, requests} = await openFixture(context, location.appOrigin, location.runtimeOrigin, staged, true);
      const before = requests.length;
      await context.setOffline(true);
      const results = await runCppRecipes(recipes, async (code, input) => {
        await frame.locator('textarea').fill(code);
        await frame.evaluate(value => globalThis.cppProbe.input(value), input);
        await frame.getByRole('button', {name: 'Ejecutar'}).click();
        return frame.evaluate(() => globalThis.cppProbe.result());
      });
      assert.equal(requests.length, before, JSON.stringify(requests.slice(before)));
      return {toolchain: preparation.versions, results};
    } finally {await context.close();}
  }));
}

async function withCppProbeServer(exercise) {
  let staged;
  let handler;
  const app = createServer(async (request, response) => {
    try {
      const file = request.url === '/' ? 'index.html' : request.url === '/open.js' ? 'open.js' : null;
      if (!file) return response.writeHead(404).end();
      const bytes = await readFile(join(staged.appDist, file));
      response.writeHead(200, {'Content-Type': file.endsWith('.html') ? 'text/html' : 'text/javascript',
        'Content-Security-Policy': staged.parentCsp, 'X-Content-Type-Options': 'nosniff'}).end(bytes);
    } catch {response.writeHead(500).end();}
  });
  const runtime = createServer((request, response) => handler(request, response));
  try {
    const appOrigin = await listen(app, '127.0.0.1');
    const runtimeOrigin = await listen(runtime, 'localhost');
    staged = await stageCppProbe(appOrigin, runtimeOrigin);
    const location = {appOrigin, runtimeOrigin};
    handler = createRuntimeHandler({directory: cppDist, manifest: {...location, noStore: ['manifest.json'],
      files: staged.files, csp: staged.runtimeCsp, framePolicies: staged.workerHeaders}});
    await exercise(location, staged);
  } finally {app.close(); runtime.close();}
}
