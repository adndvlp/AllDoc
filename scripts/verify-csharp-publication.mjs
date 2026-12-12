import assert from 'node:assert/strict';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import {filesUnder, sha256} from './lib/baseline.ts';
import {prepareCsharpSource} from './lib/csharp-notes.mjs';
import {csharpWebRecipes, readCsharpBrowserEvidence} from './lib/csharp-web-recipes.mjs';
import {publishCsharpRuntime} from './lib/csharp-runtime-assets.mjs';
import {assertCompiledPage, assertCRuntimeHeaders, verifyCompiledSite} from './verify-c-publication.mjs';
import {validateLocalPreview, validateRuntimeLocation} from '../src/practice/isolation/policy.ts';

const root = '/apuntes/lenguajes/csharp';
const frame = 'csharp/frame.html';
const release = 'csharp/release.json';

export function csharpCoverage(groups, downloads, admitted = []) {
  const notes = groups.flatMap(({children}) => children.map(({body}) => body));
  const byId = new Map(notes.flatMap(note => note.examples.map(recipe => [recipe.id, recipe])));
  assert.equal(byId.size, notes.reduce((count, note) => count + note.examples.length, 0), 'Recetas C# repetidas');
  assert.equal(new Set(admitted.map(id => id.slice(0, id.lastIndexOf('/')))).size, admitted.length,
    'Más de una variante de C# en el editor para la misma ficha');
  const accepted = new Set(admitted);
  for (const id of accepted) {
    const recipe = byId.get(id);
    assert.ok(recipe?.profile === 'csharp' && recipe.filename === 'Program.cs' && recipe.targetFramework === 'net10.0'
      && recipe.languageVersion === '14.0' && Number(recipe.minimumLanguageVersion) <= 14 && !recipe.projectArchive
      && recipe.sourceFiles?.length === 2 && recipe.sourceFiles.every(file => ['Ejemplo.csproj', 'global.json'].includes(file.path))
      && (recipe.resultKind === 'salida' || recipe.expected?.severity === 'error'), 'Receta incompatible con el editor: ' + id);
  }
  const recipes = notes.flatMap(note => note.examples.map(recipe => {
    const archive = recipe.projectArchive ?? recipe.archive;
    assert.ok(downloads[archive], 'Descarga ausente para ' + recipe.id);
    return {id: recipe.id, route: '/apuntes/' + note.id, archive, target: recipe.targetFramework ?? null,
      minimum: recipe.minimumLanguageVersion ?? null, preview: accepted.has(recipe.id), outcome: recipe.resultKind};
  }));
  return {notes, recipes};
}

export function assertCsharpPage(html, note) {
  assertCompiledPage(html, {...note, examples: note.examples.map(recipe => ({
    ...recipe, archive: recipe.projectArchive ?? recipe.archive,
  }))}, 'csharp');
  assert.doesNotMatch(html, /<iframe\b[^>]*\bdata-practice-runtime\b/i, 'Carga anticipada del iframe en ' + note.id);
  assert.doesNotMatch(html, /\b(?:src|href)=["'](?:https?:\/\/[^/"']+)?\/csharp\//i, 'Carga anticipada de C# en ' + note.id);
}

export async function verifyCsharpSite(site, groups, downloads, admitted = []) {
  const {notes, recipes} = csharpCoverage(groups, downloads, admitted);
  const aliases = new Map(groups.map(({key, children: [first]}) => [root + '/' + key, '/apuntes/' + first.meta.id]));
  aliases.set(root, '/apuntes/' + groups[0].children[0].meta.id);
  await verifyCompiledSite(site, {tool: 'csharp', label: 'C#', notes, downloads, checkPage: assertCsharpPage, aliases});
  const directory = join(site, 'practice', 'csharp');
  assert.deepEqual((await filesUnder(directory)).sort(), Object.keys(downloads).map(path => join(directory, path)).sort(),
    'Inventario de descargas de C#');
  return {notes, recipes, aliases: aliases.size};
}

export async function verifyCsharpRuntime(directory, preview) {
  const runtime = JSON.parse(await readFile(join(directory, 'runtime-manifest.json'), 'utf8'));
  const paths = await filesUnder(join(directory, 'csharp'));
  const entries = runtime.files.filter(path => path.startsWith('csharp/'));
  if (!preview) {
    assert.deepEqual(entries, [], 'Runtime C# de vista previa en la publicación');
    assert.ok(Object.keys(runtime.framePolicies ?? {}).every(path => !path.startsWith('csharp/')), 'Política C# de vista previa en la publicación');
    assert.deepEqual(paths, [], 'Archivos C# fuera de vista previa');
    return {assets: 0};
  }
  const location = validateRuntimeLocation(runtime.appOrigin, runtime.runtimeOrigin);
  validateLocalPreview(location.appOrigin, location.runtimeOrigin, 'C#');
  const assets = new Set();
  async function check(path, bytes) {
    assert.ok(entries.includes(path), 'Falta C# en el manifiesto: ' + path);
    const digest = sha256(await readFile(join(directory, path)));
    assert.equal(runtime.integrity?.[path], digest, 'Integridad de ' + path);
    if (bytes !== undefined) assert.equal(digest, sha256(bytes), 'Recurso distinto del runtime preparado: ' + path);
    assets.add(path);
  }
  const {framePolicies, noStore} = await publishCsharpRuntime(check, location);
  await check(frame);
  const html = await readFile(join(directory, frame), 'utf8');
  const entry = /<script defer src="\/(frame\.[a-f0-9]+\.js)"/.exec(html)?.[1];
  assert.ok(entry && runtime.files.includes(entry), 'Falta el módulo del iframe de C#');
  assert.equal(runtime.integrity?.[entry], sha256(await readFile(join(directory, entry))));
  assert.deepEqual(Object.fromEntries(Object.entries(runtime.framePolicies).filter(([path]) => path.startsWith('csharp/'))),
    framePolicies, 'Políticas declaradas de C#');
  assert.deepEqual(runtime.noStore?.filter(path => path.startsWith('csharp/')), noStore);
  const headers = await readFile(join(directory, '_headers'), 'utf8');
  assertCRuntimeHeaders(headers, Object.entries(framePolicies), [], {frame, compilerManifest: release});
  const {directory: prefix} = JSON.parse(await readFile(join(directory, release), 'utf8'));
  assert.ok(headers.includes(`${prefix}*\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable`),
    'Recursos de C# con caché inmutable');
  assert.deepEqual(entries.sort(), [...assets].sort());
  assert.deepEqual(paths.sort(), [...assets].map(path => join(directory, path)).sort());
  return {assets: assets.size};
}

async function verifyProduction(groups, downloads) {
  const {appOrigin, runtimeOrigin} = validateRuntimeLocation(process.env.SITE_URL, process.env.PRACTICE_ORIGIN);
  assert.ok(appOrigin.startsWith('https:') && runtimeOrigin.startsWith('https:'), 'La publicación requiere HTTPS');
  async function check(origin, path, verify) {
    for (let attempt = 1; ; attempt++) {
      try {
        const response = await fetch(new URL(path, origin), {signal: AbortSignal.timeout(15_000)});
        assert.equal(new URL(response.url).origin, origin, 'Origen publicado: ' + path);
        return await verify(response);
      } catch (error) {
        if (attempt === 4) throw error;
        await delay(3_000);
      }
    }
  }
  const notes = csharpCoverage(groups, downloads).notes;
  for (const slug of ['fundamentos/definicion', 'versiones/union-types', 'aspnet-core/identity']) {
    const path = root + '/' + slug;
    const note = notes.find(item => '/apuntes/' + item.id === path);
    await check(appOrigin, path, async response => {
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assertCsharpPage(html, note);
      assert.ok(html.includes(`content="frame-src ${runtimeOrigin}"`), 'Origen de práctica en ' + path);
    });
    for (const recipe of note.examples) {
      const archive = recipe.projectArchive ?? recipe.archive;
      await check(appOrigin, '/practice/csharp/' + archive, async response => {
        assert.equal(response.status, 200, archive);
        assert.equal(sha256(new Uint8Array(await response.arrayBuffer())), sha256(downloads[archive]), archive);
      });
    }
  }
  for (const path of [frame, release]) {
    await check(runtimeOrigin, '/' + path, async response => {
      await response.body?.cancel();
      assert.ok([404, 410].includes(response.status), 'La publicación sirve el runtime de vista previa: ' + path);
    });
  }
  console.log('C# en producción: fichas, ZIP y ausencia de la vista previa verificados.');
}

async function main([site = 'build', runtime]) {
  const {groups, downloads} = await prepareCsharpSource(await readFile(new URL('../specs/csharp.md', import.meta.url), 'utf8'));
  if (site === '--production') return verifyProduction(groups, downloads);
  const preview = process.env.PRACTICE_CSHARP_PREVIEW === '1';
  const evidence = preview ? readCsharpBrowserEvidence() : {recipes: [], completion: false};
  if (preview) {
    const expected = (await csharpWebRecipes()).map(recipe => recipe.id);
    assert.deepEqual([...evidence.recipes].sort(), expected.sort(), 'Evidencia vigente de la matriz de vista previa de C#');
  }
  const {notes, recipes, aliases} = await verifyCsharpSite(resolve(site), groups, downloads, evidence.recipes);
  const runtimeResult = runtime ? await verifyCsharpRuntime(resolve(runtime), preview) : null;
  const report = {groups: groups.length, notes: notes.length, aliases, downloads: Object.keys(downloads).length,
    preview, recipes, semanticCompletion: evidence.completion, runtime: runtimeResult};
  if (process.env.CSHARP_PUBLICATION_REPORT) {
    const path = resolve(process.env.CSHARP_PUBLICATION_REPORT);
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, JSON.stringify(report, null, 2) + '\n');
  }
  console.log(`C#: ${report.groups} grupos, ${report.notes} fichas, ${aliases} rutas cortas, ${recipes.length} recetas, `
    + `${report.downloads} ZIP, ${evidence.recipes.length} recetas habilitadas.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));
