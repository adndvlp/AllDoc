import assert from 'node:assert/strict';
import {spawn, spawnSync} from 'node:child_process';
import {randomBytes} from 'node:crypto';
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

  const env = {
    ...process.env, DOTNET_CLI_TELEMETRY_OPTOUT: '1', DOTNET_NOLOGO: '1', DOTNET_CLI_UI_LANGUAGE: 'en-US',
    MSBUILDDISABLENODEREUSE: '1',
    ConnectionStrings__Todo: `Data Source="${join(cwd, 'integration.db')}";Foreign Keys=True`,
  };
  const password = randomBytes(18).toString('hex') + 'Aa1!';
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
  dotnet(['tool', 'restore']);
  dotnet(['ef', 'migrations', 'has-pending-model-changes', '--project', 'Todo.Web/Todo.Web.csproj', '--no-build']);
  dotnet(['ef', 'database', 'update', '--project', 'Todo.Web/Todo.Web.csproj', '--no-build']);
  assert.match(dotnet(['test', 'Todo.Web.slnx', '--no-build', '--no-restore']),
    /Failed:\s+0, Passed:\s+24, Skipped:\s+0/);

  await withTodoServer(cwd, {...env, Todo__Passwords__Ana: password}, async request => {
    const health = await request('/health');
    assert.equal(health.status, 200);
    assert.equal(await health.text(), 'ok');
    const unauthorized = await request('/api/todo');
    assert.equal(unauthorized.status, 401);
    await unauthorized.text();
    const csrf = await signIn(request, password);
    const tasks = await request('/api/todo');
    assert.equal(tasks.status, 200);
    assert.deepEqual((await tasks.json()).map(task => task.id), [1, 2, 3]);
    const invalid = await request('/api/todo', json('POST', {title: 'Leer', userId: 2}, csrf));
    assert.equal(invalid.status, 400);
    await invalid.text();
    const created = await request('/api/todo', json('POST', {title: 'Informe integrado'}, csrf));
    assert.equal(created.status, 201);
    const location = created.headers.get('Location');
    assert.equal(location, '/api/todo/7');
    assert.deepEqual(await created.json(), {id: 7, title: 'Informe integrado', isDone: false});
    const updated = await request(location, json('PUT', {title: 'Informe integrado', isDone: true}, csrf));
    assert.equal(updated.status, 204);
  });
  await withTodoServer(cwd, env, async request => {
    const csrf = await signIn(request, password);
    const item = await request('/api/todo/7');
    assert.equal(item.status, 200);
    assert.deepEqual(await item.json(), {id: 7, title: 'Informe integrado', isDone: true});
    const view = await request('/todo');
    assert.equal(view.status, 200);
    assert.match(await view.text(), /Informe integrado · Completada/);
    const deleted = await request('/api/todo/7', {method: 'DELETE', headers: {'X-Todo-Antiforgery': csrf}});
    assert.equal(deleted.status, 204);
    const absent = await request('/api/todo/7');
    assert.equal(absent.status, 404);
    await absent.text();
  });
});

function json(method, data, csrf) {
  return {
    method, headers: {'Content-Type': 'application/json', 'X-Todo-Antiforgery': csrf},
    body: JSON.stringify(data),
  };
}

async function signIn(request, password) {
  const page = await request('/cuenta/entrar');
  assert.equal(page.status, 200);
  const loginToken = /<input [^>]*name="__RequestVerificationToken"[^>]*value="([^"]+)"/.exec(await page.text())?.[1];
  assert.ok(loginToken);
  const session = await request('/cuenta/entrar', {
    method: 'POST',
    body: new URLSearchParams({UserName: 'Ana', Password: password, __RequestVerificationToken: loginToken}),
  });
  assert.equal(session.status, 302);
  assert.equal(session.headers.get('Location'), '/todo');
  await session.text();
  const csrf = await request('/api/todo/antiforgery');
  assert.equal(csrf.status, 200);
  const {requestToken} = await csrf.json();
  assert.ok(requestToken);
  return requestToken;
}

async function withTodoServer(cwd, env, check) {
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
    const cookies = new Map();
    await check(async (path, options) => {
      const headers = new Headers(options?.headers);
      if (cookies.size) headers.set('Cookie', [...cookies.values()].join('; '));
      const response = await fetch(origin + path, {...options, headers, redirect: 'manual', signal: AbortSignal.timeout(5_000)});
      for (const cookie of response.headers.getSetCookie()) {
        const pair = cookie.split(';', 1)[0];
        const separator = pair.indexOf('=');
        if (separator >= 0) cookies.set(pair.slice(0, separator), pair);
      }
      return response;
    });
  } finally {
    clearTimeout(startupTimer);
    if (server.exitCode === null && server.signalCode === null) server.kill();
    const stopTimer = setTimeout(() => server.kill('SIGKILL'), 5_000);
    await closed;
    clearTimeout(stopTimer);
  }
}
