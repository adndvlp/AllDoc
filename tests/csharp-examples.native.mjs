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
const examples = groups.flatMap(group => group.children.flatMap(({body}) => body.examples)).filter(example => !example.projectArchive);
const normalize = value => value.replaceAll('\r\n', '\n');
const repairs = {
  CS0029: ['int cantidad = "42";', 'int cantidad = 42;'],
  CS8602: ['nombre.Length', 'nombre?.Length ?? 0'],
};

for (const {id, archive, expected, resultKind, code, stdin, args = []} of examples) {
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
    const env = {...process.env, DOTNET_CLI_HOME: directory, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1', DOTNET_CLI_UI_LANGUAGE: 'en-US'};
    function run(command, status = 0, input) {
      const result = spawnSync('dotnet', command, {cwd: directory, env, input, encoding: 'utf8', timeout: 60_000});
      assert.ifError(result.error);
      assert.equal(result.status, status, result.stdout + result.stderr);
      return {stdout: normalize(result.stdout), stderr: normalize(result.stderr)};
    }
    assert.equal(run(['--version']).stdout.trim(), sdk.sdk.version);
    run(['restore', 'Ejemplo.csproj', '--source', packages]);
    const build = (status = 0) => {
      const {stdout, stderr} = run(['build', 'Ejemplo.csproj', '--no-restore', '--disable-build-servers'], status);
      return stdout + stderr;
    };
    if (resultKind === 'salida') {
      assert.doesNotMatch(build(), /warning CS\d{4}/);
      if (id === 'csharp/metaprogramacion/xml-doc/documentar-un-metodo') {
        const xml = await readFile(join(directory, 'bin', 'Debug', 'net10.0', 'Ejemplo.xml'), 'utf8');
        assert.match(xml, /<member name="M:Mediciones.Sumar\(System.Int32,System.Int32\)">/);
        assert.match(xml, /<summary>Suma dos mediciones.<\/summary>/);
      }
      assert.deepEqual(run(['run', '--no-build', '--project', 'Ejemplo.csproj', '--', ...args], expected.status, stdin),
        {stdout: expected.stdout, stderr: expected.stderr});
    } else {
      const fails = expected.severity === 'error';
      const severity = fails ? 'error' : 'warning';
      assert.match(build(fails ? 1 : 0), new RegExp(String.raw`Program\.cs\(${expected.line},\d+\): ${severity} ${expected.id}`));
      const repair = repairs[expected.id];
      if (repair) {
        assert.ok(code.includes(repair[0]), 'La corrección debe modificar el código publicado');
        await writeFile(join(directory, 'Program.cs'), code.replace(...repair) + '\n');
        assert.doesNotMatch(build(), new RegExp(`${severity} ${expected.id}`));
      }
    }
  });
}
