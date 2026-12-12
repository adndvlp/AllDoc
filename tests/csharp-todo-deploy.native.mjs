import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {fileURLToPath} from 'node:url';
import {test} from 'node:test';
import {createTodoClient, json, signIn} from './csharp-todo-http.mjs';

test('todo-deploy: Compose conserva SQLite y la sesión al reemplazar el contenedor', {timeout: 540_000}, async t => {
  run('docker', ['info', '--format', '{{.ServerVersion}}'], {cwd: process.cwd(), env: process.env});
  const work = await mkdtemp(join(tmpdir(), 'alldoc-todo-deploy-'));
  t.after(() => rm(work, {recursive: true, force: true}));
  const archive = fileURLToPath(new URL('../static/practice/csharp/proyectos/todo-deploy.zip', import.meta.url));
  run('unzip', ['-q', archive, '-d', work], {cwd: work, env: process.env});

  const project = 'alldoc-csharp-' + randomBytes(8).toString('hex');
  const cwd = join(work, 'todo-deploy');
  const password = randomBytes(18).toString('hex') + 'Aa1!';
  const env = {...process.env, TODO_ANA_PASSWORD: '', TODO_PORT: '5050'};
  const compose = (args, overrides = {}) => run('docker', ['compose', '-p', project, ...args], {cwd, env: {...env, ...overrides}});

  try {
    compose(['up', '--build', '-d'], {TODO_ANA_PASSWORD: password});
    const before = compose(['ps', '-q', 'todo']);
    assert.ok(before);
    const binding = compose(['port', 'todo', '8080']);
    assert.equal(binding, '127.0.0.1:5050');
    const origin = 'http://' + binding;
    await waitForHealth(origin);
    assert.match(compose(['exec', '-T', 'todo', 'id', '-u']), /^[1-9]\d*$/);
    const request = createTodoClient(origin);
    const csrf = await signIn(request, password);
    const created = await request('/api/todo', json('POST', {title: 'Sobrevive al contenedor'}, csrf));
    assert.equal(created.status, 201);
    const location = created.headers.get('Location');
    assert.equal(location, '/api/todo/7');
    await created.json();

    compose(['up', '-d', '--force-recreate']);
    const after = compose(['ps', '-q', 'todo']);
    assert.ok(after && after !== before);
    await waitForHealth(origin);

    const saved = await request(location);
    assert.equal(saved.status, 200);
    assert.deepEqual(await saved.json(), {id: 7, title: 'Sobrevive al contenedor', isDone: false});
    const updated = await request(location, json('PUT', {title: 'Sobrevive al contenedor', isDone: true}, csrf));
    assert.equal(updated.status, 204);

    const newClient = createTodoClient(origin);
    await signIn(newClient, password);
    const completed = await newClient(location);
    assert.equal(completed.status, 200);
    assert.equal((await completed.json()).isDone, true);
  } catch (error) {
    try {t.diagnostic(compose(['logs', '--tail', '80']));}
    catch (logsError) {t.diagnostic(logsError.message);}
    throw error;
  } finally {
    compose(['down', '--volumes', '--remove-orphans']);
  }
});

function run(command, args, {cwd, env}) {
  const result = spawnSync(command, args, {cwd, env, encoding: 'utf8', timeout: 360_000, maxBuffer: 4 * 1024 * 1024});
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  return result.stdout.trim();
}

async function waitForHealth(origin) {
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      const response = await fetch(origin + '/health', {signal: AbortSignal.timeout(2000)});
      const text = await response.text();
      if (response.status === 200 && text === 'ok') return;
    } catch (error) {
      if (!(error instanceof TypeError) && error.name !== 'TimeoutError') throw error;
    }
    await delay(1000);
  }
  assert.fail('GET /health no devolvió 200 y ok');
}
