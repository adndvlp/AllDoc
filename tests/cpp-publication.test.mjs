import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import {prepareCppSource} from '../scripts/lib/cpp-notes.mjs';
import {cppWebRecipes} from '../scripts/lib/cpp-web-recipes.mjs';
import {assertCppPage, cppCoverage, verifyCppRuntime, verifyCppSite} from '../scripts/verify-cpp-publication.mjs';
import {cppPracticeExampleIds} from '../src/practice/adapters/cpp/environment.ts';

const {load} = createRequire(import.meta.url)('js-yaml');

const content = await prepareCppSource(await readFile(new URL('../specs/cpp.md', import.meta.url), 'utf8'));

test('los archivos descargables de C++ se pueden incluir en Git', () => {
  const paths = Object.keys(content.downloads).map(path => 'static/practice/cpp/' + path).join('\0') + '\0';
  const result = spawnSync('git', ['check-ignore', '--no-index', '-z', '--stdin'], {encoding: 'utf8', input: paths});
  assert.equal(result.error, undefined);
  assert.equal(result.stderr, '');
  assert.equal(result.stdout, '', 'Descargas ignoradas: ' + result.stdout.split('\0').filter(Boolean).join(', '));
  assert.equal(result.status, 1);
});

test('el inventario concilia el temario de C++ con el registro del editor', () => {
  const {groups, downloads} = content;
  const admitted = [...cppPracticeExampleIds, ...cppWebRecipes().map(({id}) => id)];
  const {notes, recipes, archives} = cppCoverage(groups, admitted);
  assert.deepEqual([groups.length, notes.length, recipes, archives, Object.keys(downloads).length, admitted.length],
    [30, 301, 314, 13, 16, 42]);
  assert.throws(() => cppCoverage(groups, ['cpp/cpp-moderno/expected/validar-entrada']), /incompatible/);
  assert.throws(() => cppCoverage(groups, ['cpp/funciones/referencias/inexistente']), /incompatible/);
  assert.throws(() => cppCoverage(groups, [admitted[0], admitted[0]]), /para la misma ficha/);
});

test('la auditoría coteja rutas cortas y descargas, y detecta cargas prematuras o acciones sin acreditar', async t => {
  const site = await mkdtemp(join(tmpdir(), 'alldoc-cpp-publication-'));
  t.after(() => rm(site, {recursive: true, force: true}));
  const put = async (relative, bytes) => {
    const path = join(site, relative);
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, bytes);
  };
  const note = {id: 'lenguajes/cpp/funciones/definicion', examples: [{id: 'cpp/funciones/definicion/ejemplo', archive: 'demo.zip'}]};
  const groups = [{key: 'funciones', children: [{meta: {id: note.id}, body: note}]}];
  const route = '/apuntes/' + note.id;
  const html = `<h1>Funciones</h1><section data-cpp-concept="${note.id}">
    <div data-cpp-example="${note.examples[0].id}"><summary>Ejecutar en tu entorno</summary>
    <a href="/practice/cpp/demo.zip">Descargar</a></div></section>`;
  const redirect = `<link rel="canonical" href="${route}"><meta http-equiv="refresh" content="0; url=${route}">`;
  const download = 'practice/cpp/demo.zip';
  const shortcut = 'apuntes/lenguajes/cpp/funciones/index.html';
  await put('apuntes/lenguajes/cpp/index.html', redirect);
  await put(shortcut, redirect);
  await put(route + '/index.html', html);
  await put('sitemap.xml', `<urlset><loc>https://alldoc.example${route}</loc></urlset>`);
  await put(download, 'archivo');
  const check = () => verifyCppSite(site, groups, {'demo.zip': Buffer.from('archivo')});
  assert.equal((await check()).aliases, 2);
  assert.throws(() => assertCppPage(html + '<link rel="preload" href="https://practica.example/cpp/compiler.gz">', note), /Recurso/);
  assert.throws(() => assertCppPage(html + '<iframe data-practice-runtime=""></iframe>', note), /Iframe/);
  assert.throws(() => assertCppPage(html + '<button data-practice-example="cpp/sin-prueba">Probar</button>', note), /sin acreditar/);
  await put(download, 'archivo cambiado');
  await assert.rejects(check, /Descarga de C\+\+: demo.zip/);
  await put(download, 'archivo');
  await put('apuntes/lenguajes/cpp/ausente.html', '<h1>Huérfana</h1>');
  await assert.rejects(check, /fuera del catálogo/);
  await rm(join(site, 'apuntes/lenguajes/cpp/ausente.html'));
  await put(shortcut, redirect.replace(route, '/apuntes/otro'));
  await assert.rejects(check, /Destino de la ruta corta/);
});

test('la auditoría de publicación detecta el runtime de vista previa en el destino público', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-cpp-runtime-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const manifest = join(directory, 'runtime-manifest.json');
  await writeFile(manifest, JSON.stringify({files: ['c/frame.html']}));
  await verifyCppRuntime(directory, false);
  await writeFile(manifest, JSON.stringify({files: ['cpp/frame.html']}));
  await assert.rejects(verifyCppRuntime(directory, false), /incluido sin vista previa/);
  await writeFile(manifest, JSON.stringify({files: []}));
  await mkdir(join(directory, 'cpp'));
  await writeFile(join(directory, 'cpp/frame.html'), '<html></html>');
  await assert.rejects(verifyCppRuntime(directory, false), /fuera de la vista previa/);
});

test('CI comprueba las páginas, la vista previa y la ausencia del runtime de C++ antes de publicar', async () => {
  const workflow = async name => load(await readFile(new URL(`../.github/workflows/${name}.yml`, import.meta.url), 'utf8'));
  const {jobs: {docs}} = await workflow('c-docs');
  const {jobs: {preview}} = await workflow('cpp-editor');
  const {jobs: {deploy}} = await workflow('deploy');
  const find = (job, command) => job.steps.findIndex(step => step.run?.includes(command));
  const docsBuild = find(docs, 'npm run build -- --out-dir .ui-build');
  assert.ok(docsBuild >= 0 && find(docs, 'npm run verify:cpp:publication -- .ui-build') > docsBuild);
  const matrix = find(preview, 'npm run verify:cpp:recipes');
  const browser = find(preview, 'tests/ui/cpp-closing.spec.ts');
  const audit = find(preview, 'npm run verify:cpp:publication -- .ui-build .runtime-build');
  assert.ok(matrix >= 0 && matrix < browser && browser < audit);
  assert.match(preview.steps[browser].run, /--project=cpp-firefox --project=cpp-webkit/);
  assert.equal(preview.env.PRACTICE_CPP_PREVIEW, '1');
  const runtime = find(deploy, 'npm run build:runtime');
  const preflight = find(deploy, 'npm run verify:cpp:publication -- build .runtime-build');
  assert.ok(runtime >= 0 && runtime <= preflight && preflight < find(deploy, 'wrangler@latest pages deploy'));
  assert.equal(deploy.env?.PRACTICE_CPP_PREVIEW, undefined);
  assert.equal(deploy.steps[preflight].env?.PRACTICE_CPP_PREVIEW, undefined);
});
