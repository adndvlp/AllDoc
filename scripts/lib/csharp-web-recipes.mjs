import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {csharpBlockB} from '../../src/practice/adapters/csharp/block-b.ts';
import {csharpBlockC} from '../../src/practice/adapters/csharp/block-c.ts';
import {csharpCoreRecipes} from '../../src/practice/adapters/csharp/core-recipes.ts';
import {loadCsharpExample} from '../../src/practice/adapters/csharp/catalog.ts';
import {csharpReferenceNames, probeDirectory, sha256} from './csharp-probe-assets.mjs';
import completionCases from '../../specs/csharp/browser-probe/completion-cases.json' with {type: 'json'};

export const csharpRecipeReport = join(probeDirectory, 'evidence', 'recipes.json');
export const csharpRecipeEngines = ['chromium', 'firefox', 'webkit'];
const registered = [...csharpCoreRecipes, ...csharpBlockB, ...csharpBlockC];
const groups = new Set(registered.map(({id}) => id.split('/')[1]));
const recipePaths = [
  '../../src/practice/adapters/csharp/block-b.ts', '../../src/practice/adapters/csharp/block-c.ts',
  '../../src/practice/adapters/csharp/core-recipes.ts', '../../src/practice/adapters/csharp/environment.ts',
  '../../src/practice/adapters/csharp/catalog.ts', './csharp-probe-assets.mjs',
  ...Array.from(groups, group => `../../src/content/notes/csharp/${group}.ts`),
  '../../specs/csharp/browser-probe/ProbeEngine.cs', '../../specs/csharp/browser-probe/BrowserBridge.cs',
  '../../specs/csharp/browser-probe/ProbeCompletion.cs', '../../specs/csharp/browser-probe/completion-cases.json',
  '../../specs/csharp/browser-probe/CSharpBrowserProbe.csproj',
  ...['controller.mjs', 'engine.mjs', 'worker.mjs', 'resources.mjs', 'frame.mjs'].map(name => '../../specs/csharp/browser-probe/web/' + name),
  './csharp-web-recipes.mjs', '../verify-csharp-recipes.mjs',
];

export const csharpCompletionBudgetMs = 750;
export const csharpCompletionCases = completionCases.map(({marked, includes, excludes = [], id}) => {
  const [before, after] = marked.split('¦');
  const position = before.replace('«', '').length;
  const from = marked.indexOf('«');
  const to = from < 0 ? -1 : position + after.indexOf('»');
  return {id, source: (before + after).replace('«', '').replace('»', ''), position, from, to, includes: includes ?? [], excludes};
});

export function csharpCompletionPassed(outcome, expected) {
  if (!outcome) return false;
  const {suggestions} = outcome;
  if (!expected.includes.length) return suggestions === null || suggestions?.items?.length === 0;
  return suggestions?.from === expected.from && suggestions.to === expected.to && Array.isArray(suggestions.items)
    && expected.includes.every(label => suggestions.items.some(item => item.label === label && item.insertText === label))
    && expected.excludes.every(label => suggestions.items.every(item => item.label !== label));
}

export async function csharpWebRecipes() {
  return Promise.all(registered.map(async ({id, before, after, stdout, diagnostics}) => {
    const {code, expected, minimumLanguageVersion, resultKind, args, stdin} = await loadCsharpExample(id);
    if (!code.includes(before) || code.indexOf(before) !== code.lastIndexOf(before)
      || (resultKind !== 'salida' && !(resultKind === 'diagnostico' && expected?.severity === 'error'))) {
      throw new Error('Receta o edición de C# incompatible: ' + id);
    }
    return {id, minimumLanguageVersion, ...(stdin !== undefined || args !== undefined ? {input: {stdin, args}} : {}),
      original: {source: code, expected},
      edited: {source: code.replace(before, after), expected: {stdout, stderr: '', status: 0, ...(diagnostics && {diagnostics})}}};
  }));
}

export function csharpRecipeFingerprint(manifest) {
  if (!csharpReferenceNames.every(reference => manifest.references?.some(({name}) => name === reference))
    || !/^[a-f0-9]{64}$/.test(manifest.version)) {
    throw new Error('La versión preparada de C# carece de las referencias requeridas');
  }
  const sources = recipePaths.map(path => sha256(readFileSync(new URL(path, import.meta.url))));
  return sha256(JSON.stringify([manifest.version, manifest.sdk, manifest.roslyn, manifest.references, sources]));
}

export function csharpRecipePassed(outcome, expected) {
  if (expected.severity === 'error') return outcome?.phase === 'compilation' && outcome.stdout === '' && outcome.stderr === ''
    && outcome.diagnostics?.some(item => item.id === expected.id && item.line === expected.line && item.severity === 'error');
  return outcome?.phase === 'execution' && !outcome.truncated && outcome.exit === expected.status
    && outcome.stdout === expected.stdout && outcome.stderr === expected.stderr
    && (expected.diagnostics ?? []).every(warning => outcome.diagnostics?.some(item => item.id === warning.id
      && item.severity === warning.severity && item.line === warning.line && item.column > 0 && item.start >= 0 && item.length > 0));
}

export function verifiedCsharpRecipes(report, fingerprint) {
  if (typeof fingerprint !== 'string' || !/^[a-f0-9]{64}$/.test(fingerprint) || report?.format !== 1
    || report.fingerprint !== fingerprint || !Array.isArray(report.engines)) return [];
  const engines = csharpRecipeEngines.map(name => report.engines.filter(item => item?.name === name));
  if (engines.some(matches => matches.length !== 1 || matches[0].offline !== true || !Array.isArray(matches[0].cases))) return [];
  return registered.flatMap(({id}) => engines.every(([engine]) => {
    const cases = engine.cases.filter(item => item?.id === id);
    return cases.length === 1 && cases[0].original?.passed === true && cases[0].edited?.passed === true;
  }) ? [id] : []);
}

export function verifiedCsharpCompletion(report, fingerprint) {
  if (typeof fingerprint !== 'string' || !/^[a-f0-9]{64}$/.test(fingerprint) || report?.format !== 1
    || report.fingerprint !== fingerprint || !Array.isArray(report.engines)) return false;
  return csharpRecipeEngines.every(name => {
    const matches = report.engines.filter(row => row?.name === name);
    if (matches.length !== 1 || matches[0].offline !== true || !Array.isArray(matches[0].completions)) return false;
    return csharpCompletionCases.every(({id}) => {
      const cases = matches[0].completions.filter(item => item?.id === id);
      return cases.length === 1 && cases[0].passed === true && Number.isFinite(cases[0].elapsedMs)
        && cases[0].elapsedMs >= 0 && cases[0].elapsedMs <= csharpCompletionBudgetMs;
    });
  });
}

export function readCsharpBrowserEvidence() {
  const empty = {recipes: [], completion: false};
  try {
    const pointer = readFileSync(join(probeDirectory, 'prepared.txt'), 'utf8').trim();
    if (!/^build-[a-zA-Z0-9]+\/site$/.test(pointer)) return empty;
    const manifest = JSON.parse(readFileSync(join(probeDirectory, pointer, 'manifest.json'), 'utf8'));
    const report = JSON.parse(readFileSync(csharpRecipeReport, 'utf8'));
    const fingerprint = csharpRecipeFingerprint(manifest);
    return {recipes: verifiedCsharpRecipes(report, fingerprint), completion: verifiedCsharpCompletion(report, fingerprint)};
  } catch {return empty;}
}
