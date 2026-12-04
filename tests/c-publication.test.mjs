import assert from 'node:assert/strict';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {createRequire} from 'node:module';
import {parseCSource} from '../scripts/lib/c-notes.mjs';
import {sha256} from '../scripts/lib/baseline.ts';
import {assertCPage, assertCResponse, assertCRuntimeHeaders, cCoverage, verifySite} from '../scripts/verify-c-publication.mjs';
import {cAssetPath} from '../src/practice/adapters/c/environment.ts';
import {cRuntimeCSP, cWorkerCSP} from '../src/practice/isolation/policy.ts';

const require = createRequire(import.meta.url);
const {load} = require('js-yaml');

test('CI coteja el HTML de C y verifica el runtime antes y después de publicar', async () => {
  const workflow = async name => load(await readFile(new URL(`../.github/workflows/${name}.yml`, import.meta.url), 'utf8'));
  const {jobs: {docs}} = await workflow('c-docs');
  const {jobs: {deploy}} = await workflow('deploy');
  const indexOf = (job, command) => job.steps.findIndex(step => step.run?.includes(command));
  const auditDocs = indexOf(docs, 'npm run verify:c:publication -- .ui-build');
  assert.ok(auditDocs > indexOf(docs, 'npm run build -- --out-dir .ui-build'), 'Falta auditar el HTML de C en el CI de apuntes');
  const runtime = indexOf(deploy, 'npm run build:runtime');
  const audit = indexOf(deploy, 'npm run verify:c:publication -- build .runtime-build');
  const publish = indexOf(deploy, 'wrangler@latest pages deploy');
  const production = indexOf(deploy, 'npm run verify:c:publication -- --production');
  assert.ok(runtime >= 0 && runtime <= audit && audit < publish, 'Falta auditar el runtime de C antes de publicar');
  assert.ok(publish >= 0 && production > publish, 'Falta comprobar C en el sitio publicado');
  const compiler = indexOf(deploy, 'scripts/lib/install-c23-compiler.sh');
  const codeTests = indexOf(deploy, 'npm test');
  assert.ok(compiler >= 0 && compiler < codeTests, 'La suite de despliegue debe preparar Clang 19 antes de probar C23');
  assert.equal(deploy.steps[codeTests].env?.C23_CC, 'clang-19');
  assert.equal(deploy.steps[codeTests].env?.CC, 'clang');
  const modern = indexOf(docs, 'tests/c-modern.test.mjs');
  assert.equal(docs.steps[modern].env?.C23_CC, 'clang-19');
});

test('el inventario reconcilia las recetas con el registro del editor y rechaza C23 y destinos huérfanos', async () => {
  const {groups} = parseCSource(await readFile(new URL('../specs/c.md', import.meta.url), 'utf8'));
  const {notes, recipes, browser, archives} = cCoverage(groups);
  assert.deepEqual([groups.length, notes.length, recipes, browser, archives], [23, 261, 265, 96, 14]);
  assert.throws(() => cCoverage(groups, ['c/c-moderno/c23-literales/leer-literales-c23']), /sin perfil compatible/);
  assert.throws(() => cCoverage(groups, ['c/punteros/indireccion/inexistente']), /sin perfil compatible/);
});

test('la auditoría rechaza una ruta, una descarga o una acción que el sitio entregue incorrectamente', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-c-publication-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const note = {id: 'lenguajes/c/proyectos-practicos/inventario-persistente',
    examples: [{archive: 'inventario.zip'}]};
  const path = '/apuntes/' + note.id;
  const html = `<h1>Inventario</h1><section data-c-concept="${note.id}">
    <div data-c-example="Inventario"><summary>Ejecutar en tu entorno</summary>
    <a href="/practice/c/inventario.zip">Descargar</a></div></section>`;
  await mkdir(join(directory, 'apuntes/lenguajes/c/proyectos-practicos'), {recursive: true});
  await mkdir(join(directory, 'practice/c'), {recursive: true});
  const zip = join(directory, 'practice/c/inventario.zip');
  const sitemap = join(directory, 'sitemap.xml');
  await writeFile(join(directory, path + '.html'), html);
  await writeFile(sitemap, `<urlset><loc>https://alldoc.example${path}</loc></urlset>`);
  await writeFile(zip, 'zip');
  const check = () => verifySite(directory, [note], {'inventario.zip': Buffer.from('zip')});
  await check();
  assert.throws(() => assertCPage(html.replace('/practice/c/inventario.zip', '/practice/c/otro.zip'), note), /Falta enlazar/);
  assert.throws(() => assertCPage(html + '<button data-practice-example="c/sin-prueba">Probar</button>', note), /sin acreditar/);
  await writeFile(zip, 'zip cambiado');
  await assert.rejects(check, /Descarga de C: inventario.zip/);
  await writeFile(sitemap, '<urlset></urlset>');
  await assert.rejects(check, /Rutas C en el sitemap/);
});

test('las cabeceras aíslan al iframe, bloquean la red de los Workers y sirven las partes como binario', async () => {
  const worker = cAssetPath + 'c-browser-compiler.mjs';
  const csp = cRuntimeCSP({appOrigin: 'https://alldoc.example'});
  const part = cAssetPath + 'clang.gz.part-0';
  const policies = new Map([['c/frame.html', csp], [worker.slice(1), cWorkerCSP]]);
  const headers = `/c/frame*\n  ! Content-Security-Policy\n  Content-Security-Policy: ${csp}\n  Cache-Control: no-store\n\n`
    + `${worker}\n  ! Content-Security-Policy\n  Content-Security-Policy: ${cWorkerCSP}\n\n`
    + `${cAssetPath}manifest.json\n  Cache-Control: no-store\n\n`
    + `${part}\n  Content-Type: application/octet-stream\n  Cache-Control: public, max-age=31536000, immutable\n`;
  const check = source => assertCRuntimeHeaders(source, policies, [part.slice(1)]);
  check(headers);
  assert.throws(() => check(headers.replace(cWorkerCSP, csp)), /Content-Security-Policy/);
  assert.throws(() => check(headers.replace('application/octet-stream', 'text/plain')), /Content-Type/);

  const expected = {path: worker, digest: sha256('worker'), mime: 'text/javascript', policy: cWorkerCSP};
  const response = (body, policy) => new Response(body, {headers: {'Content-Type': 'application/javascript; charset=utf-8',
    'Content-Security-Policy': policy}});
  await assertCResponse(response('worker', cWorkerCSP), expected);
  await assert.rejects(assertCResponse(response('worker', csp), expected), /CSP publicada/);
  await assert.rejects(assertCResponse(response('worker distinto', cWorkerCSP), expected), /Bytes publicados/);
});
