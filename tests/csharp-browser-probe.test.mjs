import assert from 'node:assert/strict';
import {copyFile, mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {pathToFileURL} from 'node:url';
import {controlProbe, probeInput} from '../specs/csharp/browser-probe/web/controller.mjs';
import {bootResourceLoader} from '../specs/csharp/browser-probe/web/resources.mjs';
import {appCsp, frameCsp, probeHandler, runtimePolicy} from '../scripts/lib/csharp-probe-http.mjs';
import {publishCsharpRuntime} from '../scripts/lib/csharp-runtime-assets.mjs';
import {csharpReferenceNames, sha256} from '../scripts/lib/csharp-probe-assets.mjs';
import {csharpCompletionBudgetMs, csharpCompletionCases, csharpCompletionPassed, csharpRecipeEngines, csharpRecipePassed,
  csharpWebRecipes, verifiedCsharpCompletion, verifiedCsharpRecipes} from '../scripts/lib/csharp-web-recipes.mjs';

test('cada receta C# requiere evidencia vigente de la fuente original y editada sin red en los tres motores', async () => {
  const recipes = await csharpWebRecipes();
  assert.equal(recipes.length, 32);
  assert.equal(new Set(recipes.map(recipe => recipe.id)).size, recipes.length);
  const input = recipes.find(recipe => recipe.id === 'csharp/fundamentos/entrada-consola/leer-nombre');
  assert.deepEqual(input?.input, {stdin: 'Ana\n', args: ['aula norte']});
  const fingerprint = 'a'.repeat(64);
  const report = {format: 1, fingerprint, engines: csharpRecipeEngines.map(name => ({name, offline: true,
    cases: recipes.map(({id}) => ({id, original: {passed: true}, edited: {passed: true}}))}))};
  assert.deepEqual(verifiedCsharpRecipes(report, fingerprint), recipes.map(recipe => recipe.id));
  assert.deepEqual(verifiedCsharpRecipes(report, 'b'.repeat(64)), []);
  report.engines[2].cases[0].edited.passed = false;
  assert.equal(verifiedCsharpRecipes(report, fingerprint).includes(recipes[0].id), false);
  report.engines[1].offline = false;
  assert.deepEqual(verifiedCsharpRecipes(report, fingerprint), []);
  const error = {phase: 'compilation', stdout: '', stderr: '', diagnostics: [{id: 'CS0452', severity: 'error', line: 3}]};
  const constraint = recipes.find(item => item.id.endsWith('/rechazar-tipo-valor'));
  assert.ok(csharpRecipePassed(error, constraint.original.expected));
  assert.equal(csharpRecipePassed({...error, stdout: 'salida indebida'}, constraint.original.expected), false);
  assert.equal(csharpRecipePassed(error, constraint.edited.expected), false);
});

test('el proyecto WASM incrusta las referencias de compilación del manifiesto', async () => {
  const project = await readFile(new URL('../specs/csharp/browser-probe/CSharpBrowserProbe.csproj', import.meta.url), 'utf8');
  const resources = Array.from(project.matchAll(/LogicalName="Probe\.([^"]+\.dll)"/g), match => match[1]);
  assert.deepEqual(resources, csharpReferenceNames);
});

test('la sugerencia semántica exige evidencia reciente y rápida de todos los casos sin red', () => {
  const fingerprint = 'a'.repeat(64);
  const report = {format: 1, fingerprint, engines: csharpRecipeEngines.map(name => ({name, offline: true,
    completions: csharpCompletionCases.map(({id}) => ({id, elapsedMs: 12, passed: true}))}))};
  assert.equal(verifiedCsharpCompletion(report, fingerprint), true);
  assert.equal(verifiedCsharpCompletion(report, 'b'.repeat(64)), false);
  report.engines[1].completions[0].elapsedMs = csharpCompletionBudgetMs + 1;
  assert.equal(verifiedCsharpCompletion(report, fingerprint), false);
  assert.equal(csharpCompletionPassed(null, csharpCompletionCases.at(-1)), false);
  assert.equal(csharpCompletionPassed({suggestions: null}, csharpCompletionCases.at(-1)), true);
});

test('el borrador UTF-8 y los datos de una corrida se comprueban antes de enviarlos', () => {
  assert.deepEqual(probeInput('Console.WriteLine(5);', {stdin: 'Ana\n', args: ['aula norte']}),
    {source: 'Console.WriteLine(5);', stdin: 'Ana\n', args: ['aula norte']});
  assert.throws(() => probeInput('á'.repeat(32769)), /64 KiB/);
  assert.throws(() => probeInput('', {stdin: 'x'.repeat(8193)}), /8 KiB/);
  assert.throws(() => probeInput('', {args: ['x\0y']}), /argumentos/);
});

test('el inicio de .NET usa binarios verificados en memoria y URLs exactas para módulos', async () => {
  const load = bootResourceLoader(new Map([['_framework/dotnet.native.wasm', Uint8Array.of(0, 97, 115, 109)]]),
    'http://localhost:39005/_framework/dotnet.js');
  assert.equal(load('manifest', 'dotnet.boot.js', './dotnet.boot.js'), 'http://localhost:39005/_framework/dotnet.boot.js');
  const wasm = await load('dotnetwasm', 'runtime', './dotnet.native.wasm');
  assert.equal(wasm.headers.get('Content-Type'), 'application/wasm');
  assert.deepEqual(new Uint8Array(await wasm.arrayBuffer()), Uint8Array.of(0, 97, 115, 109));
  assert.throws(() => load('assembly', 'falta', './falta.wasm'), /ausente/);
  assert.throws(() => load('dotnetjs', 'externo', 'https://example.invalid/_framework/externo.js'), /origen/);
  assert.throws(() => load('dotnetjs', 'consulta', './dotnet.js?variante=extra'), /origen/);
});

async function prepareTestWorker(t, dotnet) {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-csharp-worker-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const web = new URL('../specs/csharp/browser-probe/web/', import.meta.url);
  for (const name of ['worker.mjs', 'resources.mjs']) await copyFile(new URL(name, web), join(directory, name));
  const posted = [];
  globalThis.self = {};
  globalThis.postMessage = message => posted.push(message);
  t.after(() => {delete globalThis.self; delete globalThis.postMessage;});
  t.mock.method(console, 'error', () => {});

  await mkdir(join(directory, '_framework'));
  await writeFile(join(directory, '_framework/dotnet.js'), dotnet);
  await import(pathToFileURL(join(directory, 'worker.mjs')).href);
  await self.onmessage({data: {type: 'resources', entries: []}});
  await self.onmessage({data: {type: 'prepare'}});
  return posted;
}

test('el Worker identifica un fallo al inicializar .NET después de cargar sus módulos', async t => {
  const posted = await prepareTestWorker(t, `export const dotnet = {
    withResourceLoader() {
      return {async create() {throw new Error('No arrancó el runtime');}};
    },
  };`);
  assert.equal(posted.length, 1);
  assert.equal(posted[0].type, 'error');
  assert.match(posted[0].error, /Inicializar \.NET/);
  assert.match(posted[0].error, /No arrancó el runtime/);
});

test('el Worker inicializa el análisis de miembros y símbolos locales antes de anunciar que está listo', async t => {
  t.mock.method(globalThis, 'fetch', async () => {throw new Error('Red bloqueada');});
  const posted = await prepareTestWorker(t, `export const dotnet = {
    withResourceLoader() {
      return {async create() {
        return {getConfig: () => ({}), getAssemblyExports: async () => ({
          CSharpBrowserProbe: {BrowserBridge: {
            Prepare: () => '{}',
            Complete(source, position) {postMessage({type: 'warm', source, position}); return 'null';},
          }},
        })};
      }};
    },
  };`);
  assert.deepEqual(posted.map(({type}) => type), ['warm', 'warm', 'ready']);
  assert.match(posted[0].source, /Console\.Wri$/);
  assert.match(posted[1].source, /int cantidad = 4;/);
  assert.equal(posted[0].position, posted[0].source.length);
  assert.match(posted[1].source.slice(0, posted[1].position), /WriteLine\(cant$/);
  assert.equal(posted[2].networkBlocked, true);
});

test('la portada del prototipo se abre como HTML al navegar a la raíz', () => {
  const body = Buffer.from('<!doctype html><title>Prototipo C#</title>');
  const handler = probeHandler(new Map([['/', {body}]]), () => appCsp('http://127.0.0.1:39005'));
  const response = {writeHead(status, headers) {Object.assign(this, {status, headers}); return this;},
    end(content) {this.body = content;}};
  handler({method: 'GET', url: '/', headers: {}}, response);
  assert.equal(response.status, 200);
  assert.equal(response.headers['Content-Type'], 'text/html; charset=utf-8');
  assert.equal(response.body, body);
});

test('la entrega del Worker bloquea conexiones y el servidor solo sirve rutas estáticas sin consultas', () => {
  const app = 'http://127.0.0.1:39004';
  const runtime = 'http://localhost:39005';
  assert.ok(appCsp(runtime).includes('frame-src ' + runtime));
  assert.ok(frameCsp(app).includes('frame-ancestors ' + app));
  const paths = new Map(['/worker.mjs', '/frame.mjs', '/resources.mjs', '/_framework/dotnet.js', '/_framework/dotnet.runtime.js',
    '/_framework/dotnet.native.wasm'].map(path => [path, {body: Buffer.from('export {};')}]));
  const policy = runtimePolicy(app, runtime, paths.keys());
  const handler = probeHandler(paths, policy);
  function request(method, url) {
    const reply = {writeHead(status, headers) {Object.assign(this, {status, headers}); return this;},
      end(body) {this.body = body;}};
    handler({method, url, headers: {}}, reply);
    return reply;
  }
  const worker = request('GET', '/worker.mjs');
  assert.equal(worker.status, 200);
  const workerCsp = worker.headers['Content-Security-Policy'];
  assert.match(workerCsp, /connect-src 'none'/);
  const sources = ['/resources.mjs', '/_framework/dotnet.js', '/_framework/dotnet.runtime.js'].map(path => runtime + path);
  const directives = workerCsp.split('; ');
  assert.equal(directives.find(rule => rule.startsWith('worker-src ')), 'worker-src ' + sources.join(' '));
  assert.equal(directives.find(rule => rule.startsWith('script-src ')), "script-src 'wasm-unsafe-eval' " + sources.join(' '));
  assert.equal(request('GET', '/resources.mjs').headers['Content-Security-Policy'], workerCsp);
  assert.equal(request('GET', '/_framework/dotnet.runtime.js').headers['Content-Security-Policy'], workerCsp);
  assert.equal(request('GET', '/frame.mjs').headers['Content-Security-Policy'], frameCsp(app));
  assert.equal(worker.body.toString(), 'export {};');
  assert.equal(request('GET', '/worker.mjs?variante=extra').status, 404);
  assert.equal(request('GET', '/otro.mjs').status, 404);
  assert.equal(request('POST', '/worker.mjs').status, 405);
});

test('el runtime integrado verifica los bytes y versiona las rutas con la política del Worker', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-csharp-publication-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const bytes = Buffer.from('export {};');
  const module = '_framework/dotnet.js';
  await mkdir(join(directory, '_framework'));
  for (const name of [module, 'engine.mjs', 'controller.mjs', 'resources.mjs', 'worker.mjs']) {
    await writeFile(join(directory, name), bytes);
  }
  const manifest = {frameworkVersion: '10.0.16', roslyn: '5.0.0',
    assets: [{path: module, bytes: bytes.length, sha256: sha256(bytes)}]};
  const runtimeOrigin = 'http://localhost:39005';
  const location = {appOrigin: 'http://127.0.0.1:39004', runtimeOrigin};
  const published = new Map();
  const publish = async (name, content) => published.set(name, content);
  const options = await publishCsharpRuntime(publish, location, async () => ({directory, manifest}));
  const prefix = JSON.parse(published.get('csharp/release.json')).directory;
  assert.match(prefix, /^\/csharp\/[a-f0-9]{64}\/$/);
  assert.equal(published.get(prefix.slice(1) + module).toString(), bytes.toString());
  for (const name of ['dotnet-license.txt', 'dotnet-notices.txt', 'roslyn-license.txt', 'roslyn-notices.txt']) {
    assert.ok(published.has(prefix.slice(1) + 'licenses/' + name), 'Falta el aviso ' + name);
  }
  assert.deepEqual(options.noStore, ['csharp/release.json']);
  const worker = options.framePolicies[prefix.slice(1) + 'worker.mjs'];
  assert.ok(worker.includes("connect-src 'none'"));
  assert.ok(worker.includes(runtimeOrigin + prefix + module));
  assert.equal(options.framePolicies[prefix.slice(1) + module], worker);
  assert.equal(options.framePolicies['csharp/frame.html'], frameCsp(location.appOrigin));
  const frameRules = options.headers.trim().split('\n\n').filter(rule => rule.startsWith('/csharp/frame*\n'));
  assert.equal(frameRules.length, 1);
  assert.ok(frameRules[0].includes('Content-Security-Policy: ' + frameCsp(location.appOrigin)));
  assert.ok(frameRules[0].includes('Cache-Control: no-store'));
  await writeFile(join(directory, module), 'alterado');
  await assert.rejects(publishCsharpRuntime(publish, location, async () => ({directory, manifest})), /Integridad incorrecta/);
});

test('cancelar o agotar el plazo termina el Worker y la siguiente corrida recibe una revisión propia', async () => {
  const workers = [];
  const create = () => {
    const worker = new EventTarget();
    worker.terminated = false;
    worker.postMessage = message => {
      if (message.type === 'prepare') queueMicrotask(() => worker.dispatchEvent(new MessageEvent('message', {
        data: {type: 'ready', bootMs: 1, networkBlocked: true},
      })));
      worker.last = message;
    };
    worker.terminate = () => {worker.terminated = true;};
    workers.push(worker);
    return worker;
  };
  const engine = controlProbe(create, {preparation: 100, compilation: 30, execution: 30});
  await engine.prepare();
  const occupied = engine.run('while (true) {}');
  assert.ok(engine.cancel());
  assert.equal((await occupied).phase, 'cancelled');
  assert.ok(workers[0].terminated);

  await engine.prepare();
  const expired = engine.run('while (true) {}');
  assert.deepEqual(await expired, {phase: 'timeout', stage: 'compilation'});
  assert.ok(workers[1].terminated);

  await engine.prepare();
  const executing = engine.run('while (true) {}');
  workers[2].dispatchEvent(new MessageEvent('message', {data: {type: 'executing', id: workers[2].last.id}}));
  assert.deepEqual(await executing, {phase: 'timeout', stage: 'execution'});
  assert.ok(workers[2].terminated);

  await engine.prepare();
  const next = engine.run('Console.WriteLine(5);');
  const reply = (index, stdout) => workers[index].dispatchEvent(new MessageEvent('message', {
    data: {type: 'result', id: workers[index].last.id, result: {phase: 'execution', stdout}},
  }));
  reply(2, 'antiguo');
  reply(3, '5\n');
  assert.deepEqual(await next, {phase: 'execution', stdout: '5\n'});

  const analysis = engine.complete('Console.Wri', 11);
  const analysisId = workers[3].last.id;
  assert.equal(await engine.complete('Console.Writ', 12), null);
  const job = engine.run('Console.WriteLine(7);');
  workers[3].dispatchEvent(new MessageEvent('message', {data: {type: 'completion', id: analysisId, result: {items: ['WriteLine']}}}));
  reply(3, '7\n');
  assert.deepEqual(await analysis, {suggestions: {items: ['WriteLine']}});
  assert.deepEqual(await job, {phase: 'execution', stdout: '7\n'});
  const interrupted = engine.complete('Console.Wri', 11);
  engine.reset();
  assert.equal(await interrupted, null);
});
