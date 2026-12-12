import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import yaml from 'js-yaml';
import {prepareCsharpSource} from '../scripts/lib/csharp-notes.mjs';
import {csharpWebRecipes} from '../scripts/lib/csharp-web-recipes.mjs';

test('CI audita C# en apuntes, vista previa y publicación', async () => {
  const workflow = async name => yaml.load(await readFile(new URL('../.github/workflows/' + name + '.yml', import.meta.url), 'utf8'));
  const {jobs: {docs}} = await workflow('csharp-docs');
  const {jobs: {preview}} = await workflow('csharp-editor');
  const {jobs: {deploy}} = await workflow('deploy');
  const find = (job, command) => job.steps.findIndex(step => step.run?.includes(command));
  const offlineMatrix = find(preview, 'npm run verify:csharp:recipes');
  const panel = find(preview, 'tests/ui/csharp-practice.spec.ts tests/ui/sqlite.spec.ts');
  const docsBuild = find(docs, 'npm run build -- --config specs/csharp/verification.config.mjs');
  const previewBuild = find(preview, 'npm run build:ui -- --config specs/csharp/verification.config.mjs');
  assert.ok(docsBuild >= 0 && find(docs, 'npm run verify:csharp:publication -- .ui-build') > docsBuild);
  assert.ok(offlineMatrix < previewBuild && previewBuild < panel);
  assert.ok(offlineMatrix >= 0 && offlineMatrix < panel
    && find(preview, 'npm run verify:csharp:publication -- .ui-build .runtime-build') > panel);
  assert.match(preview.steps[panel].run, /--reporter=dot,github,html,json/);
  assert.equal(preview.steps[panel].env.PLAYWRIGHT_JSON_OUTPUT_FILE, 'test-results/results.json');
  const build = find(deploy, 'npm run build:runtime');
  const check = find(deploy, 'npm run verify:csharp:publication -- build .runtime-build');
  const publish = find(deploy, 'wrangler@latest pages deploy');
  assert.ok(build >= 0 && check >= build && check < publish);
  if (check === build) {
    const commands = deploy.steps[build].run;
    assert.ok(commands.indexOf('npm run build:runtime') < commands.indexOf('npm run verify:csharp:publication'));
  }
  assert.doesNotMatch(deploy.steps[build].run, /verification\.config\.mjs/);
  assert.ok(find(deploy, 'npm run verify:csharp:publication -- --production') > publish);
});

test('la matriz identifica cada receta, sus descargas y la cobertura de la vista previa', async () => {
  const {csharpCoverage} = await import('../scripts/verify-csharp-publication.mjs');
  const {groups, downloads} = await prepareCsharpSource(await readFile(new URL('../specs/csharp.md', import.meta.url), 'utf8'));
  const admitted = (await csharpWebRecipes()).map(({id}) => id);
  const report = csharpCoverage(groups, downloads, admitted);
  assert.equal(report.notes.length, 305);
  assert.equal(report.recipes.length, 311);
  assert.equal(report.recipes.filter(item => item.preview).length, 32);
  assert.equal(Object.keys(downloads).length, 250);
  assert.throws(() => csharpCoverage(groups, downloads, ['csharp/versiones/union-types/representar-lectura']), /incompatible/);
  assert.throws(() => csharpCoverage(groups, downloads, [admitted[0], admitted[0]]), /variante/);
  const paths = Object.keys(downloads).map(path => 'static/practice/csharp/' + path).sort();
  const result = spawnSync('git', ['ls-files', '-z', 'static/practice/csharp'], {encoding: 'utf8'});
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.stdout.split('\0').filter(Boolean).sort(), paths);
});

test('la auditoría de C# detecta una acción sin evidencia, una carga anticipada y archivos alterados', async t => {
  const {assertCsharpPage, verifyCsharpSite, verifyCsharpRuntime} = await import('../scripts/verify-csharp-publication.mjs');
  const site = await mkdtemp(join(tmpdir(), 'alldoc-csharp-publication-'));
  t.after(() => rm(site, {recursive: true, force: true}));
  const put = async (relative, bytes) => {
    const path = join(site, relative);
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, bytes);
  };
  const note = {id: 'lenguajes/csharp/fundamentos/definicion', examples: [
    {id: 'csharp/fundamentos/definicion/proyecto', projectArchive: 'proyectos/ejemplo.zip'},
  ]};
  const route = '/apuntes/' + note.id;
  const groups = [{key: 'fundamentos', children: [{meta: {id: note.id}, body: note}]}];
  const redirect = `<link rel="canonical" href="${route}"><meta http-equiv="refresh" content="0; url=${route}">`;
  const html = `<h1>Ejemplo</h1><main data-csharp-concept="${note.id}">
    <div data-csharp-example="Ejemplo"><summary>Ejecutar en tu entorno</summary>
    <a href="/practice/csharp/proyectos/ejemplo.zip">Descargar</a></div></main>`;
  await put('apuntes/lenguajes/csharp/index.html', redirect);
  await put('apuntes/lenguajes/csharp/fundamentos/index.html', redirect);
  await put(route.slice(1) + '/index.html', html);
  await put('sitemap.xml', `<urlset><loc>https://alldoc.example${route}</loc></urlset>`);
  const zip = 'proyectos/ejemplo.zip';
  const zipPath = 'practice/csharp/' + zip;
  await put(zipPath, 'original');
  const check = () => verifyCsharpSite(site, groups, {[zip]: Buffer.from('original')});
  assert.equal((await check()).aliases, 2);
  assert.throws(() => assertCsharpPage(html + '<button data-practice-example="csharp/sin-prueba">Probar</button>', note), /sin acreditar/);
  assert.throws(() => assertCsharpPage(html + '<link rel="preload" href="https://runtime.example/csharp/release.json">', note), /anticipada/);
  assert.throws(() => assertCsharpPage(html.replace('ejemplo.zip', 'otro.zip'), note), /Falta enlazar/);
  await put(zipPath, 'distinto');
  await assert.rejects(check, /Descarga/);
  await put('runtime-manifest.json', JSON.stringify({files: ['c/frame.html'], framePolicies: {}}));
  await verifyCsharpRuntime(site, false);
  await put('csharp/release.json', '{}');
  await assert.rejects(verifyCsharpRuntime(site, false), /vista previa/);
});
