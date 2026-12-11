import {writeFile, rename} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createCEngine} from './lib/c-browser-engine.mjs';
import {cppDirectory} from './lib/c-browser-assets.mjs';
import {probeBrowserRecipes} from './lib/cpp-probe-browser.mjs';
import {useNodeWorkers} from './lib/cpp-probe-node.mjs';
import {cppDist, stageCppProbe} from './lib/cpp-probe-stage.mjs';
import {cppBrowserConfigurations, cppBrowserRecipeReport, cppRecipePassed, cppRuntimeFingerprint, cppWebRecipes,
  runCppRecipes, verifiedCppRecipes} from './lib/cpp-web-recipes.mjs';

async function verifyInNode(recipes) {
  await stageCppProbe('http://127.0.0.1:4173', 'http://localhost:4174');
  const base = pathToFileURL(cppDist + '/');
  const requests = [];
  const workerHost = useNodeWorkers(base, requests);
  const engine = createCEngine(base, 'c++20');
  try {
    const toolchain = await engine.prepare(AbortSignal.timeout(60_000));
    workerHost.offline();
    const results = await runCppRecipes(recipes, (code, input) => engine.run(code, undefined, input));
    return {version: process.version, toolchain, results};
  } finally {engine.dispose(); workerHost.close();}
}

const args = process.argv.slice(2);
const onlyNode = args.length === 1 && args[0] === '--node';
if (args.length && !onlyNode) throw new Error('Opción válida: --node');
const path = onlyNode ? join(cppDirectory, 'recipes-node.json') : cppBrowserRecipeReport;
const report = {runtime: cppRuntimeFingerprint(), browsers: [], errors: []};
try {
  const recipes = cppWebRecipes();
  if (onlyNode) {
    report.node = await verifyInNode(recipes);
    console.log(recipes.filter(recipe => cppRecipePassed(recipe, report.node.results[recipe.id])).length
      + '/' + recipes.length + ' recetas verificadas con Workers de Node');
    if (recipes.some(recipe => !cppRecipePassed(recipe, report.node.results[recipe.id]))) process.exitCode = 1;
  } else {
    await probeBrowserRecipes(report, recipes);
    const approved = verifiedCppRecipes(report, recipes, report.runtime);
    report.approved = approved;
    console.log(approved.length + '/' + recipes.length + ' recetas verificadas en toda la matriz');
    if (!approved.length || report.browsers.length !== cppBrowserConfigurations.length || report.errors.length) process.exitCode = 1;
  }
} catch (error) {
  report.errors.push({message: error.message});
  console.error(error);
  process.exitCode = 1;
}
await writeFile(path + '.tmp', JSON.stringify(report, null, 2) + '\n');
await rename(path + '.tmp', path);
console.log('Informe: ' + path);
