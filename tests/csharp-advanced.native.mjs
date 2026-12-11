import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, stat, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, isAbsolute, join} from 'node:path';
import {test} from 'node:test';
import JSZip from 'jszip';
import sdk from '../specs/csharp/global.json' with {type: 'json'};

const normalize = text => text.replaceAll('\r\n', '\n');
const root = new URL('../static/practice/csharp/proyectos/', import.meta.url);

async function project(t, folder) {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-csharp-d2-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const {files} = await JSZip.loadAsync(await readFile(new URL(folder + '.zip', root)));
  for (const file of Object.values(files)) {
    assert.ok(file.name.startsWith(folder + '/') && file.name.split('/').every(part => part !== '..' && part !== '.'));
    if (file.dir) continue;
    const path = join(directory, file.name);
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, await file.async('nodebuffer'));
  }
  const cwd = join(directory, folder);
  const env = {...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1', DOTNET_CLI_UI_LANGUAGE: 'en-US'};
  function run(command, args) {
    const result = spawnSync(command, args, {cwd, env, encoding: 'utf8', timeout: 120_000});
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stdout + result.stderr);
    return {stdout: normalize(result.stdout), stderr: normalize(result.stderr)};
  }
  const dotnet = args => run('dotnet', args);
  assert.equal(dotnet(['--version']).stdout.trim(), sdk.sdk.version);
  return {cwd, dotnet, run};
}

test('Roslyn analiza la sintaxis, genera un tipo y localiza el símbolo que dispara ALLDOC001', {timeout: 240_000}, async t => {
  const {cwd, dotnet} = await project(t, 'roslyn-lab');
  dotnet(['build', 'RoslynLab.csproj', '--disable-build-servers']);
  assert.deepEqual(dotnet(['run', '--project', 'RoslynLab.csproj', '--no-build']), {
    stdout: 'Métodos: Contar\nDiagnóstico: CS1002\nEtiqueta generada: tareas\n', stderr: '',
  });

  const source = join(cwd, 'Prueba.cs');
  await writeFile(source, 'class Prueba { public void Temporal() {} }\n');
  assert.match(dotnet(['build', 'RoslynLab.csproj', '--no-restore', '--disable-build-servers']).stdout,
    /Prueba\.cs\(1,28\): warning ALLDOC001/);
  await writeFile(source, 'class Prueba { public void Registrar() {} }\n');
  assert.doesNotMatch(dotnet(['build', 'RoslynLab.csproj', '--no-restore', '--disable-build-servers']).stdout, /ALLDOC001/);
});

test('P/Invoke carga la biblioteca C de la plataforma publicada en el ZIP', {timeout: 240_000}, async t => {
  const {dotnet} = await project(t, 'native-interop');
  const file = 'NativeInterop.csproj';
  dotnet(['build', file, '--disable-build-servers']);
  const output = dotnet(['msbuild', file, '-nologo', '-getProperty:TargetDir']).stdout.trim();
  assert.ok(isAbsolute(output), `MSBuild no devolvió un directorio de salida absoluto: ${output}`);
  const libraries = {darwin: 'liballdoc_sum.dylib', linux: 'liballdoc_sum.so', win32: 'alldoc_sum.dll'};
  assert.ok((await stat(join(output, libraries[process.platform]))).isFile());
  assert.deepEqual(dotnet(['run', '--project', file, '--no-build']), {stdout: '2 + 3 = 5\n', stderr: ''});
});

test('Native AOT publica y ejecuta el binario con código dinámico deshabilitado', {timeout: 240_000}, async t => {
  const {cwd, dotnet, run} = await project(t, 'native-aot');
  dotnet(['publish', 'NativeAot.csproj', '-c', 'Release', '-o', 'publicado', '--disable-build-servers']);
  const binary = join(cwd, 'publicado', process.platform === 'win32' ? 'NativeAot.exe' : 'NativeAot');
  assert.deepEqual(run(binary, []), {stdout: 'Suma: 5\nCódigo dinámico: False\n', stderr: ''});
});
