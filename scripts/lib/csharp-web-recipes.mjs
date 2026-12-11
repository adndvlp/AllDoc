import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {csharpBlockB} from '../../src/practice/adapters/csharp/block-b.ts';
import {loadCsharpExample} from '../../src/practice/adapters/csharp/catalog.ts';
import {probeDirectory, sha256} from './csharp-probe-assets.mjs';

export const csharpRecipeReport = join(probeDirectory, 'evidence', 'recipes.json');
export const csharpRecipeEngines = ['chromium', 'firefox', 'webkit'];
const groups = new Set(csharpBlockB.map(({id}) => id.split('/')[1]));
const recipePaths = [
  '../../src/practice/adapters/csharp/block-b.ts', '../../src/practice/adapters/csharp/catalog.ts',
  ...Array.from(groups, group => `../../src/content/notes/csharp/${group}.ts`),
  '../../specs/csharp/browser-probe/ProbeEngine.cs', '../../specs/csharp/browser-probe/BrowserBridge.cs',
  '../../specs/csharp/browser-probe/CSharpBrowserProbe.csproj',
  ...['controller.mjs', 'engine.mjs', 'worker.mjs', 'resources.mjs', 'frame.mjs'].map(name => '../../specs/csharp/browser-probe/web/' + name),
  './csharp-web-recipes.mjs', '../verify-csharp-recipes.mjs',
];

export async function csharpWebRecipes() {
  return Promise.all(csharpBlockB.map(async ({id, before, after, stdout}) => {
    const {code, expected, minimumLanguageVersion, resultKind, args, stdin} = await loadCsharpExample(id);
    if (!code.includes(before) || code.indexOf(before) !== code.lastIndexOf(before) || stdin !== undefined || args !== undefined
      || (resultKind !== 'salida' && !(resultKind === 'diagnostico' && expected?.severity === 'error'))) {
      throw new Error('Receta o edición de C# incompatible: ' + id);
    }
    return {id, minimumLanguageVersion, original: {source: code, expected},
      edited: {source: code.replace(before, after), expected: {stdout, stderr: '', status: 0}}};
  }));
}

export function csharpRecipeFingerprint(manifest) {
  if (!manifest.references?.some(({name}) => name === 'System.Collections.dll') || !/^[a-f0-9]{64}$/.test(manifest.version)) {
    throw new Error('La versión preparada de C# no incluye System.Collections');
  }
  const sources = recipePaths.map(path => sha256(readFileSync(new URL(path, import.meta.url))));
  return sha256(JSON.stringify([manifest.version, manifest.sdk, manifest.roslyn, manifest.references, sources]));
}

export function csharpRecipePassed(outcome, expected) {
  if (expected.severity === 'error') return outcome?.phase === 'compilation' && outcome.stdout === '' && outcome.stderr === ''
    && outcome.diagnostics?.some(item => item.id === expected.id && item.line === expected.line && item.severity === 'error');
  return outcome?.phase === 'execution' && !outcome.truncated && outcome.exit === expected.status
    && outcome.stdout === expected.stdout && outcome.stderr === expected.stderr;
}

export function verifiedCsharpRecipes(report, fingerprint) {
  if (typeof fingerprint !== 'string' || !/^[a-f0-9]{64}$/.test(fingerprint) || report?.format !== 1
    || report.fingerprint !== fingerprint || !Array.isArray(report.engines)) return [];
  const engines = csharpRecipeEngines.map(name => report.engines.filter(item => item?.name === name));
  if (engines.some(matches => matches.length !== 1 || matches[0].offline !== true || !Array.isArray(matches[0].cases))) return [];
  return csharpBlockB.flatMap(({id}) => engines.every(([engine]) => {
    const cases = engine.cases.filter(item => item?.id === id);
    return cases.length === 1 && cases[0].original?.passed === true && cases[0].edited?.passed === true;
  }) ? [id] : []);
}

export function readVerifiedCsharpRecipes() {
  try {
    const pointer = readFileSync(join(probeDirectory, 'prepared.txt'), 'utf8').trim();
    if (!/^build-[a-zA-Z0-9]+\/site$/.test(pointer)) return [];
    const manifest = JSON.parse(readFileSync(join(probeDirectory, pointer, 'manifest.json'), 'utf8'));
    const report = JSON.parse(readFileSync(csharpRecipeReport, 'utf8'));
    return verifiedCsharpRecipes(report, csharpRecipeFingerprint(manifest));
  } catch {return [];}
}
