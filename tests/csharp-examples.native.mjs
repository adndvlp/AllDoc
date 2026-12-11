import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import JSZip from 'jszip';
import {parseCsharpSource} from '../scripts/lib/csharp-notes.mjs';
import sdk from '../specs/csharp/global.json' with {type: 'json'};

const {groups} = parseCsharpSource(await readFile(new URL('../specs/csharp.md', import.meta.url), 'utf8'));
const examples = groups.flatMap(group => group.children.flatMap(({body}) => body.examples));
const normalize = value => value.replaceAll('\r\n', '\n');

for (const {id, archive, expected, resultKind, code} of examples) {
  test(id, async t => {
    const directory = await mkdtemp(join(tmpdir(), 'alldoc-csharp-'));
    t.after(() => rm(directory, {recursive: true, force: true}));
    const zip = await JSZip.loadAsync(await readFile(new URL('../static/practice/csharp/' + archive, import.meta.url)));
    const folder = id.split('/').at(-1);
    for (const file of ['Program.cs', 'Ejemplo.csproj', 'global.json']) {
      await writeFile(join(directory, file), await zip.file(folder + '/' + file).async('nodebuffer'));
    }
    const packages = join(directory, 'packages');
    await mkdir(packages);
    const env = {...process.env, DOTNET_CLI_HOME: directory, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1'};
    function run(args, status = 0) {
      const result = spawnSync('dotnet', args, {cwd: directory, env, encoding: 'utf8', timeout: 60_000});
      assert.ifError(result.error);
      assert.equal(result.status, status, result.stdout + result.stderr);
      return {stdout: normalize(result.stdout), stderr: normalize(result.stderr)};
    }
    assert.equal(run(['--version']).stdout.trim(), sdk.sdk.version);
    run(['restore', 'Ejemplo.csproj', '--source', packages]);
    const build = () => run(['build', 'Ejemplo.csproj', '--no-restore', '--disable-build-servers']).stdout;
    const output = build();
    if (resultKind === 'salida') {
      assert.doesNotMatch(output, /warning CS\d{4}/);
      assert.deepEqual(run(['run', '--no-build', '--project', 'Ejemplo.csproj'], expected.status),
        {stdout: expected.stdout, stderr: expected.stderr});
    } else {
      assert.match(output, new RegExp(String.raw`Program\.cs\(${expected.line},\d+\): warning ${expected.id}`));
      await writeFile(join(directory, 'Program.cs'), code.replace('nombre.Length', 'nombre?.Length ?? 0') + '\n');
      assert.doesNotMatch(build(), new RegExp(`warning ${expected.id}`));
    }
  });
}
