import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {isCProject} from './lib/c-browser-project.mjs';
import {prepareCppSource} from './lib/cpp-notes.mjs';
import {readVerifiedCppRecipes} from './lib/cpp-web-recipes.mjs';
import {filesUnder} from './lib/baseline.ts';
import {assertCompiledPage, verifyCompiledSite, verifyRuntime} from './verify-c-publication.mjs';
import {cppAssetPath, cppFile, cppPracticeExampleIds} from '../src/practice/adapters/cpp/environment.ts';
import {validateRuntimeLocation} from '../src/practice/isolation/policy.ts';

const root = '/apuntes/lenguajes/cpp';
const frame = 'cpp/frame.html';

export function cppCoverage(groups, admitted = []) {
  const notes = groups.flatMap(({children}) => children.map(({body}) => body));
  const recipes = notes.flatMap(({examples}) => examples);
  const byId = new Map(recipes.map(recipe => [recipe.id, recipe]));
  assert.equal(byId.size, recipes.length, 'Recetas de C++ repetidas');
  assert.equal(new Set(admitted.map(id => id.slice(0, id.lastIndexOf('/')))).size, admitted.length,
    'Más de una receta del editor para la misma ficha');
  for (const id of admitted) {
    const recipe = byId.get(id);
    assert.ok(recipe?.profile === 'cpp20-hosted' && recipe.resultKind === 'salida' && recipe.filename === cppFile
      && !recipe.archive && !recipe.sourceFiles && !recipe.inputFiles && !recipe.expectedFiles
      && isCProject([{path: recipe.filename, content: recipe.code}], 'c++20'), 'Receta de C++ incompatible con el editor: ' + id);
  }
  return {notes, recipes: recipes.length, archives: recipes.filter(recipe => recipe.archive).length, admitted: admitted.length};
}

export function assertCppPage(html, note) {
  // El servidor aún no conoce las capacidades del navegador del lector.
  assertCompiledPage(html, note, 'cpp');
  assert.doesNotMatch(html, /<iframe\b[^>]*\bdata-practice-runtime\b/i, 'Iframe cargado al leer ' + note.id);
  assert.doesNotMatch(html, /\b(?:src|href)=["'](?:https?:\/\/[^/"']+)?\/cpp\//i, 'Recurso de C++ cargado al leer ' + note.id);
}

export async function verifyCppSite(site, groups, downloads, admitted = []) {
  const coverage = cppCoverage(groups, admitted);
  const aliases = new Map(groups.map(({key, children: [first]}) => [`${root}/${key}`, '/apuntes/' + first.meta.id]));
  aliases.set(root, '/apuntes/' + groups[0].children[0].meta.id);
  await verifyCompiledSite(site, {tool: 'cpp', label: 'C++', notes: coverage.notes, downloads, checkPage: assertCppPage, aliases});
  const directory = join(site, 'practice/cpp');
  assert.deepEqual((await filesUnder(directory)).sort(), Object.keys(downloads).map(path => join(directory, path)).sort(),
    'Inventario de archivos descargables de C++');
  return {...coverage, aliases: aliases.size};
}

export async function verifyCppRuntime(directory, preview) {
  const {appOrigin, runtimeOrigin, files} = JSON.parse(await readFile(join(directory, 'runtime-manifest.json'), 'utf8'));
  if (preview) {
    await verifyRuntime(directory, validateRuntimeLocation(appOrigin, runtimeOrigin),
      {prefix: cppAssetPath.slice(1), entryFrame: frame, standard: 'c++20'});
  } else {
    assert.ok(files.every(path => !path.startsWith('cpp/')), 'Runtime de C++ incluido sin vista previa');
    assert.deepEqual(await filesUnder(join(directory, 'cpp')), [], 'Archivos de C++ fuera de la vista previa');
  }
}

async function main([site = 'build', runtime]) {
  const preview = process.env.PRACTICE_CPP_PREVIEW === '1';
  const admitted = preview ? [...cppPracticeExampleIds, ...readVerifiedCppRecipes()] : [];
  const source = await readFile(new URL('../specs/cpp.md', import.meta.url), 'utf8');
  const {groups, downloads} = await prepareCppSource(source);
  const result = await verifyCppSite(resolve(site), groups, downloads, admitted);
  if (runtime) await verifyCppRuntime(resolve(runtime), preview);
  console.log(`C++: ${groups.length} grupos, ${result.notes.length} fichas, ${result.aliases} rutas cortas, `
    + `${result.recipes} recetas, ${result.archives} ZIP y ${result.admitted} recetas habilitadas.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));
