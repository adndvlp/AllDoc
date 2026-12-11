import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {cEngineFiles, cppDirectory} from './c-browser-layout.mjs';
import {isCProject} from './c-browser-project.mjs';
import {parseCppSource} from './cpp-notes.mjs';
import {expectOutput} from './cpp-probe-cases.mjs';

const candidates = [
  'tipos-compuestos/std-array/comprobar-std-array',
  'tipos-compuestos/structured-bindings/comprobar-structured-bindings',
  'cadenas/string-view/comprobar-string-view',
  'cadenas/utf8/comprobar-utf8',
  'colecciones-basicas/vector/comprobar-vector',
  'colecciones-basicas/busqueda-binaria/comprobar-busqueda-binaria',
  'punteros/array-decay/comprobar-array-decay',
  'punteros/punteros-funciones/comprobar-punteros-funciones',
  'memoria/listas-enlazadas/comprobar-listas-enlazadas',
  'clases/encapsulamiento/comprobar-encapsulamiento',
  'clases/composicion/comprobar-composicion',
  'copia-movimiento/operaciones-movimiento/comprobar-operaciones-movimiento',
  'copia-movimiento/raii/comprobar-raii',
  'copia-movimiento/unique-ptr/comprobar-unique-ptr',
  'copia-movimiento/shared-ptr/comprobar-shared-ptr',
  'archivos/stringstream/comprobar-stringstream',
  'preprocesador/namespace/comprobar-namespace',
  'herencia/orden-construccion/trazar-jerarquia',
  'herencia/herencia-virtual/compartir-base',
  'polimorfismo/virtual/comparar-despacho',
  'polimorfismo/destructor-virtual/equipos-polimorficos',
  'polimorfismo/rtti/identificar-tipo-dinamico',
  'sobrecarga-operadores/comparaciones/comparar-versiones',
  'sobrecarga-operadores/streams/leer-registro',
  'plantillas/deduccion/deducir-medida',
  'plantillas/instanciacion/instanciar-suma',
  'plantillas/fold/sumar-paquete',
  'contenedores/unordered-map/contar-unidades',
  'contenedores/span/editar-subtramo',
  'iteradores/categorias/distinguir-categorias',
  'iteradores/invalidacion/volver-a-obtener-iterador',
  'callables/lambdas/comparar-capturas',
  'callables/invoke/invocar-metodo',
  'algoritmos-stl/sort/biblioteca-generica',
  'algoritmos-stl/busqueda-ordenada/delimitar-duplicados',
  'utilidades/optional/elegir-valor-o-respaldo',
  'utilidades/variant/visitar-dos-alternativas',
  'utilidades/format/comprobar-format',
];

export const cppBrowserConfigurations = ['chromium/escritorio', 'chromium/móvil emulado', 'firefox/escritorio', 'webkit/escritorio'];
export const cppBrowserRecipeReport = join(cppDirectory, 'recipes-browser.json');

export function cppWebRecipes() {
  const markdown = readFileSync(new URL('../../specs/cpp.md', import.meta.url), 'utf8');
  const {groups} = parseCppSource(markdown);
  const byId = new Map(groups.flatMap(group => group.children.flatMap(({body}) => body.examples.map(example => [example.id, example]))));
  return candidates.map(key => {
    const recipe = byId.get('cpp/' + key);
    if (recipe?.profile !== 'cpp20-hosted' || recipe.resultKind !== 'salida' || recipe.sourceFiles || recipe.inputFiles
      || recipe.expectedFiles || !isCProject([{path: recipe.filename, content: recipe.code}], 'c++20')) {
      throw new Error('Candidata C++ incompatible con el perfil de un archivo: ' + key);
    }
    const {id, code, expected} = recipe;
    const input = {stdin: recipe.stdin ?? '', args: recipe.args ?? []};
    const hash = createHash('sha256').update(JSON.stringify({code, input, expected})).digest('hex');
    return {id, code, input, expected, hash};
  });
}

export function cppRuntimeFingerprint() {
  const hash = createHash('sha256').update(readFileSync(join(cppDirectory, 'dist', 'manifest.json')));
  for (const file of cEngineFiles) hash.update(readFileSync(new URL('./' + file, import.meta.url)));
  return hash.digest('hex');
}

export function cppRecipePassed(recipe, row) {
  if (row?.hash !== recipe.hash || !row.result || row.result.error || row.result.truncated) return false;
  try {
    expectOutput(row.result, recipe.expected.stdout, recipe.expected.stderr, recipe.expected.status);
    return true;
  } catch {return false;}
}

export async function runCppRecipes(recipes, run) {
  const results = {};
  for (const recipe of recipes) {
    const start = performance.now();
    const result = await run(recipe.code, recipe.input);
    const row = {hash: recipe.hash, result, ms: Math.round(performance.now() - start)};
    results[recipe.id] = row;
    if (!cppRecipePassed(recipe, row)) console.error(recipe.id + ' · ' + JSON.stringify(result));
  }
  return results;
}

export function verifiedCppRecipes(report, recipes, runtime) {
  if (report?.runtime !== runtime || !Array.isArray(report.browsers)) return [];
  const browsers = cppBrowserConfigurations.map(key => report.browsers.filter(row => `${row?.engine}/${row?.profile}` === key));
  if (browsers.some(rows => rows.length !== 1 || typeof rows[0].version !== 'string' || !rows[0].version
    || rows[0].toolchain?.clang !== '20.1.2' || rows[0].toolchain?.lld !== '20.1.2')) return [];
  return recipes.filter(recipe => browsers.every(([browser]) => cppRecipePassed(recipe, browser.results?.[recipe.id])))
    .map(recipe => recipe.id);
}

export function readVerifiedCppRecipes() {
  try {
    const report = JSON.parse(readFileSync(cppBrowserRecipeReport, 'utf8'));
    return verifiedCppRecipes(report, cppWebRecipes(), cppRuntimeFingerprint());
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}
