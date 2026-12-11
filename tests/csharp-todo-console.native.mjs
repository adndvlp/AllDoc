import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import JSZip from 'jszip';
import sdk from '../specs/csharp/global.json' with {type: 'json'};

test('todo-console: el ZIP restaura, compila, prueba, ejecuta y publica con .NET 10', {timeout: 180_000}, async t => {
  const workspace = await mkdtemp(join(tmpdir(), 'alldoc-todo-console-'));
  t.after(() => rm(workspace, {recursive: true, force: true}));
  const cwd = join(workspace, 'todo-console');
  const archive = await readFile(new URL('../static/practice/csharp/proyectos/todo-console.zip', import.meta.url));
  const {files} = await JSZip.loadAsync(archive);
  for (const file of Object.values(files)) {
    if (file.dir) continue;
    assert.match(file.name, /^todo-console\/[\w.-]+(?:\/[\w.-]+)*$/);
    assert.ok(file.name.split('/').every(segment => segment !== '.' && segment !== '..'));
    const path = join(workspace, file.name);
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, await file.async('nodebuffer'));
  }

  const env = {...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1', DOTNET_CLI_UI_LANGUAGE: 'en-US'};
  function dotnet(args, status = 0) {
    const result = spawnSync('dotnet', args, {cwd, env, encoding: 'utf8', timeout: 60_000});
    assert.ifError(result.error);
    assert.equal(result.status, status, result.stdout + result.stderr);
    return {stdout: result.stdout.replaceAll('\r\n', '\n'), stderr: result.stderr.replaceAll('\r\n', '\n')};
  }

  assert.equal(dotnet(['--version']).stdout.trim(), sdk.sdk.version);
  const locks = ['Core', 'Console', 'Tests'].map(project => `Todo.${project}/packages.lock.json`);
  const lockedFiles = () => Promise.all(locks.map(name => readFile(join(cwd, name))));
  const originalLocks = await lockedFiles();
  dotnet(['restore', 'Todo.slnx', '--locked-mode']);
  assert.deepEqual(await lockedFiles(), originalLocks);
  const projects = dotnet(['sln', 'Todo.slnx', 'list']).stdout.replaceAll('\\', '/');
  for (const project of ['Core', 'Console', 'Tests']) assert.ok(projects.includes(`Todo.${project}/Todo.${project}.csproj`));
  const build = dotnet(['build', 'Todo.slnx', '--no-restore', '--disable-build-servers', '-m:1']);
  assert.match(build.stdout, /0 Warning\(s\)/);

  const unit = dotnet(['test', 'Todo.slnx', '--no-build', '--no-restore']);
  assert.match(unit.stdout, /Failed:\s+0, Passed:\s+10, Skipped:\s+0/);
  const theory = dotnet(['test', 'Todo.Tests/Todo.Tests.csproj', '--no-build', '--no-restore',
    '--filter', 'FullyQualifiedName~RejectsBlankTitlesWithoutChangingTasks']);
  assert.match(theory.stdout, /Failed:\s+0, Passed:\s+2, Skipped:\s+0/);

  const run = ['run', '--project', 'Todo.Console/Todo.Console.csproj', '--no-build', '--'];
  const report = ['Pendientes: 1,3,4,6', 'Ana: 2 pendientes', 'Luis: 2 pendientes', 'Eva: 0 pendientes',
    'Vencidas: 1', 'Horas pendientes: 9.5', 'Prioridad High: 3', 'Por vencimiento: 1,3,6,4', ''].join('\n');
  assert.deepEqual(dotnet(run), {stdout: report, stderr: ''});
  assert.deepEqual(dotnet([...run, '1']), {stderr: '', stdout: ['Pendientes: 1,3', 'Ana: 2 pendientes',
    'Vencidas: 1', 'Horas pendientes: 5.0', 'Prioridad High: 2', 'Por vencimiento: 1,3', ''].join('\n')});
  assert.deepEqual(dotnet([...run, '3']), {stderr: '', stdout: ['Pendientes: ', 'Eva: 0 pendientes', 'Vencidas: 0',
    'Horas pendientes: 0.0', 'Prioridad High: 0', 'Por vencimiento: ', ''].join('\n')});
  assert.deepEqual(dotnet([...run, '99'], 2), {stdout: '', stderr: 'Indica un usuario de la semilla: 1, 2 o 3.\n'});
  assert.equal(dotnet([...run, '--configuracion']).stdout, 'Debug\n');

  const packages = dotnet(['list', 'Todo.Tests/Todo.Tests.csproj', 'package', '--include-transitive', '--no-restore']).stdout;
  for (const [name, version] of [['Microsoft.NET.Test.Sdk', '17.14.1'], ['xunit', '2.9.3'], ['xunit.runner.visualstudio', '3.1.4']]) {
    assert.ok(packages.split('\n').some(line => line.includes(name) && line.includes(version)), name);
  }
  assert.equal(dotnet(['run', '--file', 'tools/ContarTareas.cs', '--', 'Leer', 'Revisar']).stdout, 'Tareas indicadas: 2\n');
  dotnet(['new', 'console', '-n', 'Ejemplo', '-o', 'plantilla', '-f', 'net10.0']);
  assert.equal(dotnet(['run', '--project', 'plantilla/Ejemplo.csproj']).stdout, 'Hello, World!\n');
  dotnet(['publish', 'Todo.Console/Todo.Console.csproj', '-c', 'Release', '--no-restore', '-o', 'publicado']);
  assert.equal(dotnet(['publicado/Todo.Console.dll', '--configuracion']).stdout, 'Release\n');
  assert.deepEqual(dotnet(['publicado/Todo.Console.dll']), {stdout: report, stderr: ''});

  const testProject = join(cwd, 'Todo.Tests/Todo.Tests.csproj');
  const originalProject = await readFile(testProject, 'utf8');
  await writeFile(testProject, originalProject.replace('Version="[2.9.3]"', 'Version="[2.9.2]"'));
  const refused = dotnet(['restore', 'Todo.slnx', '--locked-mode'], 1);
  assert.match(refused.stdout + refused.stderr, /NU1004/);
  assert.deepEqual(await lockedFiles(), originalLocks);
});
