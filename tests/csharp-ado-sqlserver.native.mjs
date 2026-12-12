import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import JSZip from 'jszip';
import sdk from '../specs/csharp/global.json' with {type: 'json'};

const connectionSetting = 'ALLDOC_TODO_SQLSERVER_CONNECTION_STRING';

test('ADO.NET: el ZIP compila y comprueba CRUD y rollback cuando dispone de SQL Server', {timeout: 230_000}, async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-ado-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const archive = await readFile(new URL('../static/practice/csharp/proyectos/ado-sqlserver.zip', import.meta.url));
  const {files} = await JSZip.loadAsync(archive);
  for (const file of Object.values(files)) {
    if (file.dir) continue;
    assert.match(file.name, /^ado-sqlserver\/[\w.-]+$/);
    assert.ok(!file.name.split('/').some(segment => segment === '.' || segment === '..'));
    const path = join(directory, file.name);
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, await file.async('nodebuffer'));
  }

  const cwd = join(directory, 'ado-sqlserver');
  const env = {...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1', DOTNET_CLI_UI_LANGUAGE: 'en-US'};
  function dotnet(args, expectedStatus = 0, environment = env) {
    const result = spawnSync('dotnet', args, {cwd, env: environment, encoding: 'utf8', timeout: 60_000});
    assert.ifError(result.error);
    assert.equal(result.status, expectedStatus, result.stdout + result.stderr);
    return {stdout: result.stdout.replaceAll('\r\n', '\n'), stderr: result.stderr.replaceAll('\r\n', '\n')};
  }

  const project = 'AdoSqlServer.csproj';
  assert.equal(dotnet(['--version']).stdout.trim(), sdk.sdk.version);
  const lockPath = join(cwd, 'packages.lock.json');
  const lock = await readFile(lockPath);
  dotnet(['restore', project, '--locked-mode']);
  assert.deepEqual(await readFile(lockPath), lock);
  dotnet(['build', project, '--no-restore', '--disable-build-servers']);
  const run = ['run', '--project', project, '--no-build'];
  const withoutConnection = {...env};
  delete withoutConnection[connectionSetting];
  assert.deepEqual(dotnet(run, 2, withoutConnection), {
    stdout: '', stderr: `Configura ${connectionSetting} con una base de SQL Server de práctica.\n`,
  });

  await t.test('SQL Server real: dos ejecuciones conservan la semilla y revierten el alta temporal',
    {skip: env[connectionSetting] ? false : 'Sin motor SQL Server de prueba configurado'}, () => {
      const output = ['Conexión: SQL Server', 'Ana: 1,2,3', "Título guardado: Preparar reunión de O'Brien",
        'Actualización: completada', 'Eliminación: confirmada', 'Tareas dentro de la transacción: 4',
        'Tareas después de revertir: 3', ''].join('\n');
      assert.deepEqual(dotnet(run), {stdout: output, stderr: ''});
      assert.deepEqual(dotnet(run), {stdout: output, stderr: ''});
    });
});
