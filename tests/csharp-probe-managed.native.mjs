import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {copyFile, mkdir, mkdtemp, readdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import sdkPin from '../specs/csharp/global.json' with {type: 'json'};
import {csharpCompletionCases, csharpWebRecipes} from '../scripts/lib/csharp-web-recipes.mjs';
import {csharpReferenceNames} from '../scripts/lib/csharp-probe-assets.mjs';

test('Roslyn instalado ejecuta las pruebas del puente con referencias del SDK local', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-csharp-managed-'));
  t.after(() => rm(directory, {force: true, recursive: true}));
  const env = {...process.env, DOTNET_CLI_HOME: directory, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1'};
  const dotnet = (...args) => {
    const run = spawnSync('dotnet', args, {cwd: directory, env, encoding: 'utf8', timeout: 90_000});
    assert.ifError(run.error);
    assert.equal(run.status, 0, run.stdout + run.stderr);
    return run.stdout;
  };
  const sdks = dotnet('--list-sdks').split(/\r?\n/);
  const version = sdks.some(line => line.startsWith(sdkPin.sdk.version + ' ')) ? sdkPin.sdk.version : dotnet('--version').trim();
  const major = version.split('.')[0];
  const sdk = sdks.find(line => line.startsWith(version + ' '));
  const sdkDirectory = /\[([^\]]+)\]/.exec(sdk ?? '')?.[1];
  assert.ok(sdkDirectory, 'Directorio del SDK ' + version);
  const tfm = `net${major}.0`;
  const packs = join(dirname(sdkDirectory), 'packs', 'Microsoft.NETCore.App.Ref');
  const packVersions = (await readdir(packs)).filter(name => /^\d+\.\d+\.\d+$/.test(name) && name.startsWith(major + '.'));
  const pack = packVersions.sort((a, b) => a.localeCompare(b, 'en', {numeric: true})).at(-1);
  assert.ok(pack, 'Referencias locales de ' + tfm);
  await writeFile(join(directory, 'global.json'), JSON.stringify({sdk: {version, rollForward: 'disable'}}));
  const project = 'NativeProbe.csproj';
  await writeFile(join(directory, project), `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup><TargetFramework>${tfm}</TargetFramework><OutputType>Exe</OutputType><LangVersion>latest</LangVersion>
  <Nullable>enable</Nullable></PropertyGroup>
  <ItemGroup>
    <Reference Include="Microsoft.CodeAnalysis"><HintPath>$(MSBuildToolsPath)/Roslyn/bincore/Microsoft.CodeAnalysis.dll</HintPath></Reference>
    <Reference Include="Microsoft.CodeAnalysis.CSharp"><HintPath>$(MSBuildToolsPath)/Roslyn/bincore/Microsoft.CodeAnalysis.CSharp.dll</HintPath></Reference>
  </ItemGroup>
</Project>`);
  await Promise.all([
    copyFile(new URL('../specs/csharp/browser-probe/ProbeEngine.cs', import.meta.url), join(directory, 'ProbeEngine.cs')),
    copyFile(new URL('../specs/csharp/browser-probe/ProbeCompletion.cs', import.meta.url), join(directory, 'ProbeCompletion.cs')),
    copyFile(new URL('./fixtures/csharp-probe-managed.cs', import.meta.url), join(directory, 'Program.cs')),
    mkdir(join(directory, 'packages')),
  ]);
  dotnet('restore', project, '--source', join(directory, 'packages'));
  dotnet('build', project, '--no-restore', '--disable-build-servers');
  const recipes = (await csharpWebRecipes()).filter(recipe => Number(major) >= 10 || recipe.minimumLanguageVersion !== '14.0');
  const oracles = join(directory, 'recipes.json');
  await writeFile(oracles, JSON.stringify({recipes, completion: csharpCompletionCases}));
  const output = dotnet('run', '--no-build', '--project', project, '--', join(packs, pack, 'ref', tfm), oracles, ...csharpReferenceNames);
  assert.match(output, /Roslyn .*20 corridas verificadas/);
  assert.ok(output.includes(`Bloques B y C: ${recipes.length} recetas originales y editadas verificadas`));
  assert.ok(output.includes(`Sugerencias C#: ${csharpCompletionCases.length} casos verificados`));
  t.diagnostic('SDK ' + version + ' · ' + output.trim());
});
