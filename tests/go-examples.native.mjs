import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {parseGoSource} from '../scripts/lib/go-notes.mjs';

test('las recetas iniciales de Go tienen formato gofmt y arrojan su resultado con Go 1.27.4', {timeout: 90_000}, async t => {
  const workspace = await mkdtemp(join(tmpdir(), 'alldoc-go-'));
  t.after(() => rm(workspace, {recursive: true, force: true}));
  const env = {...process.env, GOENV: 'off', GOWORK: 'off', GOFLAGS: '', GOTOOLCHAIN: 'local', GOPROXY: 'off',
    GOSUMDB: 'off', GOCACHE: join(workspace, 'cache'), CGO_ENABLED: '0', GOMAXPROCS: '2'};
  const run = (command, args, cwd = workspace) => {
    const result = spawnSync(command, args, {cwd, env, encoding: 'utf8', timeout: 60_000});
    assert.ifError(result.error);
    return {stdout: result.stdout, stderr: result.stderr, status: result.status};
  };
  const version = run('go', ['version']);
  assert.equal(version.status, 0, version.stderr);
  assert.match(version.stdout, /^go version go1\.27\.4 \S+\/\S+\n$/);
  const source = await readFile(new URL('../specs/go.md', import.meta.url), 'utf8');
  const {groups} = parseGoSource(source);
  const recipes = groups.flatMap(({children}) => children.flatMap(({body}) => body.examples));
  assert.equal(recipes.length, 3);
  for (const recipe of recipes) {
    const directory = join(workspace, recipe.id);
    await mkdir(directory, {recursive: true});
    await writeFile(join(directory, recipe.filename), recipe.code + '\n');
    assert.equal(recipe.commands, 'go run main.go');
    assert.deepEqual(run('gofmt', ['-l', recipe.filename], directory), {stdout: '', stderr: '', status: 0}, recipe.id);
    const actual = run('go', ['run', recipe.filename], directory);
    assert.deepEqual(actual, recipe.expected, recipe.id);
    t.diagnostic(`${recipe.id} → ${actual.stdout.trimEnd()}`);
  }
});
