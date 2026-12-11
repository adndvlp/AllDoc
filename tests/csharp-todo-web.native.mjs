import assert from 'node:assert/strict';
import {spawn, spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import JSZip from 'jszip';
import sdk from '../specs/csharp/global.json' with {type: 'json'};

test('todo-web: el ZIP restaura, prueba las rutas e inicia Kestrel con el dominio canónico', {timeout: 180_000}, async t => {
  const workspace = await mkdtemp(join(tmpdir(), 'alldoc-todo-web-'));
  t.after(() => rm(workspace, {recursive: true, force: true}));
  const cwd = join(workspace, 'todo-web');
  const archive = await readFile(new URL('../static/practice/csharp/proyectos/todo-web.zip', import.meta.url));
  const {files} = await JSZip.loadAsync(archive);
  for (const file of Object.values(files)) {
    if (file.dir) continue;
    assert.match(file.name, /^todo-web\/[\w.-]+(?:\/[\w.-]+)*$/);
    assert.ok(file.name.split('/').every(segment => segment !== '.' && segment !== '..'));
    const path = join(workspace, file.name);
    await mkdir(dirname(path), {recursive: true});
    await writeFile(path, await file.async('nodebuffer'));
  }

  const env = {...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1', DOTNET_CLI_UI_LANGUAGE: 'en-US'};
  function dotnet(args) {
    const result = spawnSync('dotnet', args, {cwd, env, encoding: 'utf8', timeout: 60_000});
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stdout + result.stderr);
    return result.stdout;
  }

  assert.equal(dotnet(['--version']).trim(), sdk.sdk.version);
  const locks = ['Todo.Core', 'Todo.Web', 'Todo.Web.Tests'].map(project => join(cwd, project, 'packages.lock.json'));
  const lockedFiles = () => Promise.all(locks.map(path => readFile(path)));
  const originalLocks = await lockedFiles();
  dotnet(['restore', 'Todo.Web.slnx', '--locked-mode']);
  assert.deepEqual(await lockedFiles(), originalLocks);
  dotnet(['build', 'Todo.Web.slnx', '--no-restore', '--disable-build-servers', '-m:1']);
  assert.match(dotnet(['test', 'Todo.Web.slnx', '--no-build', '--no-restore']),
    /Failed:\s+0, Passed:\s+13, Skipped:\s+0/);

  const server = spawn('dotnet', ['bin/Debug/net10.0/Todo.Web.dll', '--urls', 'http://127.0.0.1:0'], {
    cwd: join(cwd, 'Todo.Web'), env: {...env, ASPNETCORE_ENVIRONMENT: 'Development'}, stdio: ['ignore', 'pipe', 'pipe'],
  });
  const closed = new Promise(resolve => server.once('close', resolve));
  let logs = '';
  let startupTimer;
  try {
    const origin = await new Promise((resolve, reject) => {
      startupTimer = setTimeout(() => reject(new Error('Kestrel no anunció su puerto.\n' + logs)), 15_000);
      server.once('error', reject);
      server.once('close', code => reject(new Error('Kestrel terminó con código ' + code + '\n' + logs)));
      server.stderr.on('data', chunk => {logs += chunk;});
      server.stdout.on('data', chunk => {
        logs += chunk;
        const match = /Now listening on: (http:\/\/127\.0\.0\.1:\d+)/.exec(logs);
        if (match) resolve(match[1]);
      });
    });
    clearTimeout(startupTimer);
    const request = (path, options) => fetch(origin + path, {...options, signal: AbortSignal.timeout(5_000)});
    const post = body => request('/api/todo', {method: 'POST', headers: {'Content-Type': 'application/json'}, body});

    const health = await request('/health');
    assert.equal(health.status, 200);
    assert.equal(await health.text(), 'ok');
    const tasks = await request('/api/todo');
    assert.equal(tasks.status, 200);
    assert.deepEqual((await tasks.json()).map(task => task.id), [1, 2, 3]);
    const invalid = await post(JSON.stringify({title: 'Leer', userId: 2}));
    assert.equal(invalid.status, 400);
    await invalid.text();
    const created = await post(JSON.stringify({title: 'Informe integrado'}));
    assert.equal(created.status, 201);
    const location = created.headers.get('Location');
    assert.equal(location, '/api/todo/7');
    assert.deepEqual(await created.json(), {id: 7, title: 'Informe integrado', isDone: false});
    const item = await request(location);
    assert.equal(item.status, 200);
    assert.equal((await item.json()).title, 'Informe integrado');
    const view = await request('/todo');
    assert.equal(view.status, 200);
    assert.match(await view.text(), /Informe integrado/);
  } finally {
    clearTimeout(startupTimer);
    if (server.exitCode === null && server.signalCode === null) server.kill();
    const stopTimer = setTimeout(() => server.kill('SIGKILL'), 5_000);
    await closed;
    clearTimeout(stopTimer);
  }
});
