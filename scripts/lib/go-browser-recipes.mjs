import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {parseGoSource} from './go-notes.mjs';
import {goPackages, goTarget, goVersion} from './go-browser-contract.mjs';

const groups = new Set(['texto', 'arrays', 'slices', 'mapas', 'punteros', 'estructuras', 'metodos', 'interfaces', 'errores', 'genericos']);
export const goRecipeEvidence = new URL('../../specs/go/browser-recipes.json', import.meta.url);
const hash = input => createHash('sha256').update(input).digest('hex');

export function goRecipeFingerprint() {
  const paths = ['go-browser-check.go', 'go-browser-analyze.go', 'go-browser-assets.mjs',
    'go-browser-worker.mjs', 'go-browser-engine.mjs', 'go-browser-wasi.mjs', 'go-browser-contract.mjs',
    'asm-browser-limits.mjs', 'c-browser-contract.mjs', 'rust-browser-assets.mjs'];
  return hash(JSON.stringify([goVersion, goTarget, goPackages,
    paths.map(path => hash(readFileSync(new URL(path, import.meta.url))))]));
}

export function goRecipeCases() {
  const course = parseGoSource(readFileSync(new URL('../../specs/go.md', import.meta.url), 'utf8'));
  return course.groups.filter(group => groups.has(group.key)).flatMap(group => group.children
    .flatMap(({body}) => body.examples.map(recipe => {
      assert.ok(recipe.filename === 'main.go' && recipe.commands === 'go run main.go' && !recipe.sourceFiles && !recipe.inputFiles,
        'Formato no admitido por la matriz de Go: ' + recipe.id);
      const {id, code: source, expected, resultKind: kind} = recipe;
      assert.ok(kind === 'salida' || kind === 'diagnostico', 'Resultado no verificable de Go: ' + id);
      return {id, source, expected, kind, sha256: hash(JSON.stringify([id, source, expected, kind]))};
    })));
}

export function verifiedGoRecipes(evidence, recipes = goRecipeCases()) {
  if (evidence?.version !== goVersion || evidence.target !== goTarget || evidence.fingerprint !== goRecipeFingerprint()
    || evidence.native !== true
    || !['chromium', 'firefox', 'webkit'].every(name => typeof evidence.engines?.[name] === 'string' && evidence.engines[name])) return [];
  return recipes.filter(({id, sha256}) => evidence.recipes?.[id] === sha256).map(({id}) => id);
}

export function readVerifiedGoRecipes() {
  try {return verifiedGoRecipes(JSON.parse(readFileSync(goRecipeEvidence, 'utf8')));}
  catch (error) {if (error.code === 'ENOENT') return []; throw error;}
}
