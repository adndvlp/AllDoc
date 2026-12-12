import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join, sep} from 'node:path';
import {test} from 'node:test';
import JSZip from 'jszip';
import sdk11 from '../specs/csharp/net11/global.json' with {type: 'json'};
import sdk10 from '../specs/csharp/global.json' with {type: 'json'};

test('C# 15 compila y consume un miembro estático concreto declarado para netstandard2.0', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-csharp-interface-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const archive = new URL('../static/practice/csharp/proyectos/interfaces-estaticas.zip', import.meta.url);
  const zip = await JSZip.loadAsync(await readFile(archive));
  for (const file of Object.values(zip.files)) {
    if (file.dir) continue;
    assert.match(file.name, /^interfaces-estaticas\/[\w.-]+(?:\/[\w.-]+)*$/);
    const parts = file.name.split('/');
    assert.ok(parts.every(part => part !== '.' && part !== '..'));
    const path = join(directory, ...parts);
    assert.ok(path.startsWith(directory + sep));
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, await file.async('nodebuffer'));
  }

  const cwd = join(directory, 'interfaces-estaticas');
  const env = {
    ...process.env, DOTNET_CLI_HOME: directory, NUGET_PACKAGES: join(directory, 'packages'),
    DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1', DOTNET_CLI_UI_LANGUAGE: 'en-US',
    MSBUILDDISABLENODEREUSE: '1',
  };
  function dotnet(args, status = 0) {
    const result = spawnSync('dotnet', args, {cwd, env, encoding: 'utf8', timeout: 90_000});
    assert.ifError(result.error);
    assert.equal(result.status, status, result.stdout + result.stderr);
    return [result.stdout, result.stderr].map(output => output.replaceAll('\r\n', '\n'));
  }

  assert.equal(dotnet(['--version'])[0].trim(), sdk11.sdk.version);
  const library = 'Medidas/Medidas.csproj';
  const app = 'App/App.csproj';
  dotnet(['restore', app]);
  assert.doesNotMatch(dotnet(['build', app, '--no-restore', '--disable-build-servers']).join(''), /warning CS\d{4}/);
  assert.deepEqual(dotnet(['run', '--project', app, '--no-build']), ['240\n', '']);
  const downgraded = ['build', library, '--no-restore', '--disable-build-servers', '-t:Rebuild', '-p:LangVersion=14.0'];
  assert.match(dotnet(downgraded, 1).join(''), /IMedicion\.cs\(\d+,\d+\): error CS9327/);

  await writeFile(join(cwd, 'global.json'), JSON.stringify(sdk10));
  assert.equal(dotnet(['--version'])[0].trim(), sdk10.sdk.version);
  dotnet(['restore', library, '--locked-mode']);
  assert.match(dotnet(downgraded, 1).join(''), /IMedicion\.cs\(\d+,\d+\): error CS8652/);
});
