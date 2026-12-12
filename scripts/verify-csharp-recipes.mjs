import assert from 'node:assert/strict';
import {mkdir, rename, writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
import {chromium, firefox, webkit} from '@playwright/test';
import {readCsharpProbe} from './lib/csharp-probe-assets.mjs';
import {withCsharpProbeServer} from './lib/csharp-probe-http.mjs';
import {csharpCompletionCases, csharpCompletionPassed, csharpRecipeFingerprint, csharpRecipePassed, csharpRecipeReport,
  csharpWebRecipes, verifiedCsharpCompletion, verifiedCsharpRecipes} from './lib/csharp-web-recipes.mjs';

const report = {format: 1, fingerprint: null, engines: [], errors: []};
const recipes = await csharpWebRecipes();

async function runCases(browser, row, location, prepared) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const requests = [];
  context.on('request', request => requests.push(new URL(request.url()).pathname));
  try {
    await page.goto(location.app);
    await page.getByRole('button', {name: 'Abrir prototipo'}).click();
    await page.frameLocator('iframe[title="Prototipo C#"]').getByRole('button', {name: 'Preparar'}).waitFor();
    const frame = page.frames().find(item => item.url() === location.runtime + '/frame.html');
    assert.ok(frame, 'Falta el frame aislado de C#');
    await frame.waitForFunction(() => Boolean(globalThis.csharpProbe));
    const ready = await frame.evaluate(() => csharpProbe.prepare());
    assert.equal(ready.roslyn, prepared.manifest.roslyn + '.0');
    assert.equal(ready.runtime, '.NET ' + prepared.manifest.frameworkVersion);
    assert.equal(ready.networkBlocked, true);
    const before = requests.length;
    await context.setOffline(true);
    const editor = frame.getByRole('textbox', {name: 'Program.cs'});
    const execute = frame.getByRole('button', {name: 'Ejecutar', exact: true});
    // Medir desde la primera solicitud del editor, antes de que una ejecución cargue Roslyn.
    for (const expected of csharpCompletionCases) {
      try {
        const sample = await frame.evaluate(async ({source, position}) => {
          const started = performance.now();
          const outcome = await csharpProbe.complete(source, position);
          return {outcome, elapsedMs: performance.now() - started};
        }, expected);
        row.completions.push({id: expected.id, elapsedMs: sample.elapsedMs, passed: csharpCompletionPassed(sample.outcome, expected),
          observed: sample.outcome});
      } catch (error) {
        row.completions.push({id: expected.id, passed: false, error: error.message});
        break;
      }
    }
    for (const recipe of recipes) {
      const result = {id: recipe.id};
      row.cases.push(result);
      for (const variant of ['original', 'edited']) {
        const {source, expected} = recipe[variant];
        await editor.fill(source);
        if (recipe.input) await frame.evaluate(value => csharpProbe.input(value), recipe.input);
        await execute.click({timeout: 12_000});
        const observed = await frame.evaluate(() => csharpProbe.result());
        const passed = csharpRecipePassed(observed, expected);
        result[variant] = {passed, observed};
        if (!passed) {
          console.error(row.name, recipe.id, variant, JSON.stringify(observed).slice(0, 3000));
          if (['timeout', 'infrastructure', 'cancelled'].includes(observed.phase)) throw new Error('Se detuvo el motor de C#');
        }
      }
    }
    row.requestsWhileOffline = requests.slice(before);
    row.offline = row.requestsWhileOffline.length === 0;
  } finally {await context.close();}
}

try {
  const prepared = await readCsharpProbe();
  report.fingerprint = csharpRecipeFingerprint(prepared.manifest);
  await withCsharpProbeServer(prepared, async location => {
    for (const engine of [chromium, firefox, webkit]) {
      const row = {name: engine.name(), version: null, cases: [], completions: [], offline: false};
      report.engines.push(row);
      let browser;
      try {
        browser = await engine.launch({timeout: 20_000});
        row.version = browser.version();
        await runCases(browser, row, location, prepared);
      } catch (error) {row.error = error.message; console.error(row.name, error.message);}
      finally {await browser?.close();}
      const passed = row.cases.filter(item => item.original?.passed && item.edited?.passed).length;
      console.log(`${row.name} · ${passed}/${recipes.length} recetas de C# · sin red: ${row.offline ? 'sí' : 'pendiente'}`);
    }
  });
} catch (error) {report.errors.push(error.message); console.error(error.message);}

const verified = verifiedCsharpRecipes(report, report.fingerprint);
const completion = verifiedCsharpCompletion(report, report.fingerprint);
await mkdir(dirname(csharpRecipeReport), {recursive: true});
const pending = csharpRecipeReport + '.tmp';
await writeFile(pending, JSON.stringify({...report, verified, completion}, null, 2) + '\n');
await rename(pending, csharpRecipeReport);
console.log(`C# · ${verified.length}/${recipes.length} recetas habilitables · Informe: ${csharpRecipeReport}`);
console.log('Sugerencias de C# · ' + (completion ? 'Roslyn verificado' : 'modo básico'));
if (verified.length !== recipes.length || report.errors.length) process.exitCode = 1;
