import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {parseGoSource} from '../scripts/lib/go-notes.mjs';

test('las recetas de Go conservan su salida o diagnóstico con Go 1.27.4', {timeout: 180_000}, async t => {
  const workspace = await mkdtemp(join(tmpdir(), 'alldoc-go-'));
  t.after(() => rm(workspace, {recursive: true, force: true}));
  const env = {...process.env, GOENV: 'off', GOWORK: 'off', GOFLAGS: '', GOTOOLCHAIN: 'local', GOPROXY: 'off',
    GOSUMDB: 'off', GOCACHE: join(workspace, 'cache'), CGO_ENABLED: '0', GOMAXPROCS: '2', GOTRACEBACK: 'single'};
  const run = (command, args, cwd = workspace) => {
    const result = spawnSync(command, args, {cwd, env, encoding: 'utf8', timeout: 60_000});
    assert.ifError(result.error);
    return {stdout: result.stdout, stderr: result.stderr, status: result.status};
  };
  const version = run('go', ['version']);
  assert.equal(version.status, 0, version.stderr);
  assert.match(version.stdout, /^go version go1\.27\.4 \S+\/\S+\n$/);
  const tools = new Map([
    ['go version', ['go', 'version']],
    ['go run main.go', ['go', 'run', 'main.go']],
    ['go build main.go', ['go', 'build', 'main.go']],
    ['gofmt -l main.go', ['gofmt', '-l', 'main.go']],
    ['go fmt main.go', ['go', 'fmt', 'main.go']],
  ]);
  const successful = {stdout: '', stderr: '', status: 0};
  const executable = process.platform === 'win32' ? 'main.exe' : 'main';
  const source = await readFile(new URL('../specs/go.md', import.meta.url), 'utf8');
  const {groups} = parseGoSource(source);
  const recipes = groups.flatMap(({children}) => children.flatMap(({body}) => body.examples));
  const runtimeStdout = new Map([
    ['go/interfaces/type-assertion/provocar-assertion-incorrecta', ''],
    ['go/errores/panic/interrumpir-inventario', 'liberar\n'],
  ]);
  assert.equal(recipes.length, 150);
  assert.equal(recipes.filter(recipe => recipe.resultKind === 'diagnostico').length, 6);
  assert.deepEqual(recipes.filter(recipe => recipe.expected.phase === 'ejecucion').map(recipe => recipe.id), [...runtimeStdout.keys()]);
  for (const recipe of recipes) {
    const directory = join(workspace, recipe.id);
    await mkdir(directory, {recursive: true});
    await writeFile(join(directory, recipe.filename), recipe.code + '\n');
    assert.deepEqual(run('gofmt', ['-l', recipe.filename], directory), successful, recipe.id);
    if (recipe.resultKind === 'salida' || runtimeStdout.has(recipe.id)) {
      assert.deepEqual(run('go', ['vet', recipe.filename], directory), successful, recipe.id);
    }
    const commands = recipe.commands.split('\n');
    assert.ok(commands.includes('go run main.go'), recipe.id);
    for (const command of commands) {
      const invocation = tools.get(command);
      assert.ok(invocation, `Comando sin verificación: ${command}`);
      const [program, ...args] = invocation;
      const actual = run(program, args, directory);
      if (command === 'go run main.go' && recipe.resultKind === 'diagnostico') {
        assert.equal(actual.status, 1, recipe.id);
        assert.equal(actual.stdout, runtimeStdout.get(recipe.id) ?? '', recipe.id);
        if (recipe.expected.phase === 'ejecucion') {
          assert.match(actual.stderr, /^panic: /);
          assert.match(actual.stderr, /^exit status 2$/m);
        } else {
          assert.ok(actual.stderr.includes(`main.go:${recipe.expected.line}:`), actual.stderr);
        }
        assert.ok(actual.stderr.includes(recipe.expected.fragment), actual.stderr);
        t.diagnostic(`${recipe.id} → código ${actual.status} · ${recipe.expected.fragment}`);
      } else if (command === 'go run main.go') {
        assert.deepEqual(actual, recipe.expected, recipe.id);
        t.diagnostic(`${recipe.id} → código ${actual.status} · ${JSON.stringify(actual.stdout)}`);
      } else {
        assert.deepEqual(actual, command === 'go version' ? version : successful, `${recipe.id} · ${command}`);
        if (command === 'go build main.go') {
          assert.deepEqual(run(join(directory, executable), [], directory), recipe.expected, recipe.id);
        }
      }
    }
  }
  const versions = [
    ['estructuras/literales-selectores/inicializar-stock-promovido', '1.27', '1.26', /promoted field Inventario\.Stock.*go1\.27/],
    ['genericos/funciones-genericas/inferir-argumentos', '1.18'],
    ['genericos/funciones-genericas/inferir-en-literal', '1.27'],
    ['genericos/alias-genericos/compartir-identidad', '1.24'],
    ['genericos/iteradores/detener-recorrido', '1.23', '1.22', /cannot range over.*requires go1\.23/],
    ['genericos/metodos-genericos/transformar-caja', '1.27', '1.26', /generic method requires go1\.27/],
    ['genericos/metodos-genericos/transformar-con-funcion', '1.18'],
  ];
  for (const [path, minimum, previous, rejection] of versions) {
    const recipe = recipes.find(item => item.id === 'go/' + path);
    assert.ok(recipe, path);
    const directory = join(workspace, recipe.id);
    const inLanguageMode = version => run('go', ['run', `-gcflags=-lang=go${version}`, recipe.filename], directory);
    assert.deepEqual(inLanguageMode(minimum), recipe.expected, recipe.id);
    t.diagnostic(`${recipe.id} · modo Go ${minimum}: salida comprobada`);
    if (previous) {
      const older = inLanguageMode(previous);
      assert.equal(older.status, 1, older.stderr);
      assert.equal(older.stdout, '', recipe.id);
      assert.match(older.stderr, rejection);
      t.diagnostic(`${recipe.id} · modo Go ${previous}: diagnóstico comprobado`);
    }
  }
});
