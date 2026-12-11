import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import {buildFile, filesUnder, sha256} from './lib/baseline.ts';
import {prepareCSource} from './lib/c-notes.mjs';
import {publishCAssets} from './lib/c-browser-assets.mjs';
import {cAssetPath} from '../src/practice/adapters/c/environment.ts';
import {cPracticeExample, cPracticeExampleIds, isCProjectExample} from '../src/practice/adapters/c/examples.ts';
import {cRuntimeCSP, cWorkerCSP, validateRuntimeLocation} from '../src/practice/isolation/policy.ts';

const prefix = '/apuntes/lenguajes/c/';
const assetsPrefix = cAssetPath.slice(1);
const frame = 'c/frame.html';
const workers = ['c-browser-compiler.mjs', 'c-browser-guest.mjs'].map(name => assetsPrefix + name);
const compilerManifest = assetsPrefix + 'manifest.json';

export function cCoverage(groups, approved = cPracticeExampleIds) {
  const notes = groups.flatMap(group => group.children.map(({body}) => body));
  const recipes = notes.flatMap(note => note.examples);
  const byId = new Map(recipes.map(recipe => [recipe.id, recipe]));
  assert.equal(byId.size, recipes.length, 'Recetas de C repetidas');
  assert.equal(new Set(approved.map(id => id.slice(0, id.lastIndexOf('/')))).size, approved.length,
    'Más de una receta del editor para la misma ficha');
  for (const id of approved) {
    const recipe = byId.get(id);
    assert.ok(recipe && /^c(?:99|11|17)-hosted$/.test(recipe.profile), 'Receta sin perfil compatible con el editor: ' + id);
    assert.equal(Boolean(recipe.archive), isCProjectExample(id), 'Tipo de proyecto del editor: ' + id);
  }
  return {notes, recipes: recipes.length, browser: approved.length, archives: recipes.filter(recipe => recipe.archive).length};
}

export function assertCompiledPage(source, note, tool, approvedAction) {
  const html = source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  assert.ok(html.includes(`data-${tool}-concept="${note.id}"`), 'Identidad publicada: ' + note.id);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, 'Encabezado principal: ' + note.id);
  assert.equal(html.split(`data-${tool}-example="`).length - 1, note.examples.length, 'Recetas publicadas: ' + note.id);
  assert.equal([...html.matchAll(/<summary>Ejecutar en tu entorno<\/summary>/g)].length, note.examples.length,
    'Recetas con instrucciones locales: ' + note.id);
  const actions = [...html.matchAll(/data-practice-example="([^"]+)"/g)].map(match => match[1]);
  assert.ok(actions.length <= 1 && actions.every(id => id === approvedAction), 'Práctica sin acreditar: ' + note.id);
  const nav = html.match(/<nav\b[^>]*aria-label="Apuntes relacionados"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';
  assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(match => match[1]),
    (note.related ?? []).map(id => '/apuntes/' + id), 'Enlaces relacionados: ' + note.id);
  for (const {archive, inputFiles = []} of note.examples) {
    for (const path of archive ? [archive, ...inputFiles] : inputFiles) {
      assert.ok(html.includes(`href="/practice/${tool}/${path}"`), 'Falta enlazar ' + path + ' en ' + note.id);
    }
  }
}

export function assertCPage(source, note) {
  assertCompiledPage(source, note, 'c', cPracticeExample(note.id));
}

export async function verifyCompiledSite(site, {tool, label, notes, downloads, checkPage, aliases = new Map()}) {
  const prefix = `/apuntes/lenguajes/${tool}/`;
  const routes = notes.map(note => '/apuntes/' + note.id);
  const sitemap = await readFile(join(site, 'sitemap.xml'), 'utf8');
  const indexed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname)
    .filter(path => path.startsWith(prefix));
  assert.deepEqual(indexed.sort(), routes.sort(), `Rutas ${label} en el sitemap`);
  const files = new Set((await filesUnder(join(site, prefix))).filter(path => path.endsWith('.html')));
  for (const [shortcut, route] of aliases) {
    const file = join(site, shortcut, 'index.html');
    assert.ok(files.delete(file), 'Falta la ruta corta: ' + shortcut);
    const html = await readFile(file, 'utf8');
    assert.ok(html.includes(`rel="canonical" href="${route}"`) && html.includes(`http-equiv="refresh" content="0; url=${route}"`),
      'Destino de la ruta corta: ' + shortcut);
  }
  for (const note of notes) {
    const route = '/apuntes/' + note.id;
    const file = await buildFile(site, route);
    assert.ok(file && files.delete(file), 'Falta publicar ' + route);
    checkPage(await readFile(file, 'utf8'), note);
  }
  assert.deepEqual([...files], [], `HTML de ${label} fuera del catálogo`);
  for (const [path, bytes] of Object.entries(downloads)) {
    assert.equal(sha256(await readFile(join(site, 'practice', tool, path))), sha256(bytes), `Descarga de ${label}: ` + path);
  }
}

export async function verifySite(site, notes, downloads) {
  await verifyCompiledSite(site, {tool: 'c', label: 'C', notes, downloads, checkPage: assertCPage});
}

export function assertCRuntimeHeaders(headers, policies, parts, paths = {frame, compilerManifest}) {
  const rules = new Map(headers.trim().split(/\r?\n\r?\n/).map(block => {
    const [path, ...lines] = block.split(/\r?\n/);
    return [path, lines.map(line => line.trim())];
  }));
  const has = (path, line) => assert.ok(rules.get(path)?.includes(line), `Falta ${line} para ${path}`);
  for (const [path, csp] of policies) {
    const rule = path === paths.frame ? '/' + path.replace(/\.html$/, '*') : '/' + path;
    has(rule, '! Content-Security-Policy');
    has(rule, 'Content-Security-Policy: ' + csp);
  }
  for (const path of ['/' + paths.frame.replace(/\.html$/, '*'), '/' + paths.compilerManifest]) has(path, 'Cache-Control: no-store');
  for (const path of parts) {
    has('/' + path, 'Content-Type: application/octet-stream');
    has('/' + path, 'Cache-Control: public, max-age=31536000, immutable');
  }
}

export async function verifyRuntime(directory, location, {prefix = assetsPrefix, entryFrame = frame, standard = 'c17'} = {}) {
  const runtime = JSON.parse(await readFile(join(directory, 'runtime-manifest.json'), 'utf8'));
  assert.equal(runtime.appOrigin, location.appOrigin, 'Origen del sitio en el runtime');
  assert.equal(runtime.runtimeOrigin, location.runtimeOrigin, 'Origen de práctica en el runtime');
  const workerPaths = ['c-browser-compiler.mjs', 'c-browser-guest.mjs'].map(name => prefix + name);
  const policies = new Map([[entryFrame, cRuntimeCSP(location)], ...workerPaths.map(path => [path, cWorkerCSP])]);
  for (const [path, policy] of policies) assert.equal(runtime.framePolicies?.[path], policy, 'CSP de ' + path);
  const assets = new Map();
  const files = new Set(runtime.files);
  async function check(path, expected) {
    assert.ok(files.has(path), 'Archivo fuera del manifiesto: ' + path);
    const digest = sha256(await readFile(join(directory, path)));
    assert.equal(runtime.integrity?.[path], digest, 'Integridad en manifiesto: ' + path);
    if (expected) assert.equal(digest, sha256(expected), 'Activo distinto al del compilador preparado: ' + path);
    assets.set(path, digest);
  }
  const parts = await publishCAssets(check, prefix, standard);
  const entry = /<script defer src="\/(frame\.[a-f0-9]+\.js)"/.exec(await readFile(join(directory, entryFrame), 'utf8'))?.[1];
  assert.ok(entry, 'Falta el módulo de entrada del iframe: ' + entryFrame);
  for (const path of [entryFrame, entry]) await check(path);
  assertCRuntimeHeaders(await readFile(join(directory, '_headers'), 'utf8'), policies, parts,
    {frame: entryFrame, compilerManifest: prefix + 'manifest.json'});
  return {assets, policies, parts};
}

export async function assertCResponse(response, {path, digest, mime, policy}) {
  assert.equal(response.status, 200, path);
  const actual = response.headers.get('content-type')?.split(';')[0].trim();
  assert.ok(actual === mime || (mime === 'text/javascript' && actual === 'application/javascript'), 'MIME de ' + path + ': ' + actual);
  if (policy) assert.equal(response.headers.get('content-security-policy'), policy, 'CSP publicada de ' + path);
  assert.equal(sha256(new Uint8Array(await response.arrayBuffer())), digest, 'Bytes publicados de ' + path);
}

async function verifyProduction(location, notes, downloads, {assets, policies, parts}) {
  const {appOrigin, runtimeOrigin} = location;
  // Pages y Workers pueden tardar en servir la versión recién publicada.
  async function check(path, origin, verify) {
    for (let attempt = 1; ; attempt++) {
      try {
        const response = await fetch(new URL(path, origin), {signal: AbortSignal.timeout(15_000)});
        assert.equal(new URL(response.url).origin, origin, 'Origen publicado de ' + path);
        return await verify(response);
      } catch (error) {
        if (attempt === 4) throw error;
        await delay(3_000);
      }
    }
  }
  for (const slug of ['c-moderno/c23-literales', 'proyectos-practicos/inventario-persistente']) {
    const route = prefix + slug;
    const note = notes.find(note => '/apuntes/' + note.id === route);
    assert.ok(note, route);
    await check(route, appOrigin, async response => {
      assert.equal(response.status, 200, route);
      const html = await response.text();
      assertCPage(html, note);
      assert.ok(html.includes(`content="frame-src ${runtimeOrigin}"`), 'Origen de práctica en la página ' + note.id);
    });
    for (const {archive} of note.examples.filter(recipe => recipe.archive)) {
      await check('/practice/c/' + archive, appOrigin, async response => {
        assert.equal(response.status, 200, archive);
        assert.equal(sha256(new Uint8Array(await response.arrayBuffer())), sha256(downloads[archive]), archive);
      });
    }
  }
  const paths = [frame, compilerManifest, ...workers, ...parts];
  for (const path of paths) {
    const mime = path === frame ? 'text/html' : path === compilerManifest ? 'application/json'
      : parts.includes(path) ? 'application/octet-stream' : 'text/javascript';
    await check('/' + path, runtimeOrigin, response => assertCResponse(response, {
      path, digest: assets.get(path), mime, policy: policies.get(path),
    }));
  }
  console.log('C en producción: fichas, ZIP, iframe, Workers y partes del compilador verificados.');
}

async function main([site = 'build', directory]) {
  const {groups, downloads} = await prepareCSource(await readFile(new URL('../specs/c.md', import.meta.url), 'utf8'));
  const {notes, recipes, browser, archives} = cCoverage(groups);
  if (site === '--production') {
    const location = validateRuntimeLocation(process.env.SITE_URL, process.env.PRACTICE_ORIGIN);
    assert.ok(location.appOrigin.startsWith('https:') && location.runtimeOrigin.startsWith('https:'), 'Producción requiere HTTPS');
    await verifyProduction(location, notes, downloads, await verifyRuntime(resolve(directory ?? '.runtime-build'), location));
    return;
  }
  await verifySite(resolve(site), notes, downloads);
  if (directory) await verifyRuntime(resolve(directory), validateRuntimeLocation(process.env.SITE_URL, process.env.PRACTICE_ORIGIN));
  console.log(`C: ${groups.length} grupos, ${notes.length} fichas, ${recipes} recetas (${browser} en el editor), ${archives} ZIP.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));
