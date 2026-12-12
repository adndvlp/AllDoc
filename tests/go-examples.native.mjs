import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {copyFile, mkdir, mkdtemp, readFile, realpath, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {test} from 'node:test';
import JSZip from 'jszip';
import {prepareGoSource} from '../scripts/lib/go-notes.mjs';

const localProxy = 'GOPROXY="file://$PWD/proxy" GOSUMDB=off ';
const raceCommand = 'go test -race -count=1 ./...';
const raceDiagnostic = 'go/concurrencia/race/reproducir-race';
const sqliteDownload = 'go mod download github.com/mattn/go-sqlite3';
const jsBridge = 'cp "$(go env GOROOT)/lib/wasm/wasm_exec.js" .';
const jsRun = 'GOMAXPROCS=1 node "$(go env GOROOT)/lib/wasm/wasm_exec_node.js" inventario.wasm';
const targetBuilds = new Map([
  ['CGO_ENABLED=0 GOOS=linux GOARCH=arm64 go build -o inventario-linux-arm64 main.go',
    {GOOS: 'linux', GOARCH: 'arm64'}],
  ['CGO_ENABLED=0 GOOS=windows GOARCH=amd64 go build -o inventario-windows-amd64.exe main.go',
    {GOOS: 'windows', GOARCH: 'amd64'}],
  ['GOOS=js GOARCH=wasm go build -o inventario.wasm main.go', {GOOS: 'js', GOARCH: 'wasm'}],
  ['GOOS=wasip1 GOARCH=wasm go build -o inventario.wasm main.go', {GOOS: 'wasip1', GOARCH: 'wasm'}],
]);
const targetMetadata = new Map([
  ['go version -m inventario-linux-arm64', {GOOS: 'linux', GOARCH: 'arm64', CGO_ENABLED: '0'}],
  ['go version -m inventario-windows-amd64.exe', {GOOS: 'windows', GOARCH: 'amd64', CGO_ENABLED: '0'}],
  ['go version -m inventario', {'-trimpath': 'true'}],
]);
const argumentRuns = new Set(['go run ./cmd/inventario -id 3', 'go run ./cmd/servidor -comprobar', 'go run main.go -id 3']);
const stdinRun = 'go run main.go < datos/entrada.txt';
const cgoRun = 'CGO_ENABLED=1 go run .';
const wasiRun = 'node --disable-warning=ExperimentalWarning ejecutar.mjs';
const tools = new Set([
  ...targetBuilds.keys(), ...targetMetadata.keys(), ...argumentRuns,
  sqliteDownload, jsBridge, jsRun, stdinRun, cgoRun, wasiRun, 'go build -trimpath -o inventario .', './inventario',
  'go version', 'gofmt -l main.go', 'go fmt main.go', 'go fmt ./...',
  'go run main.go', 'go run .', 'go run ./app', 'go run ./cmd/inventario', 'go run -tags detallado .', 'go run -mod=vendor .',
  'go build main.go', 'go build .', 'go build ./cmd/inventario', 'go install .',
  'go mod init example.com/alldoc/primero', 'go mod tidy', 'go mod verify', 'go mod vendor', 'go work sync',
  localProxy + 'go mod download example.com/alldoc/etiqueta', localProxy + 'go get example.com/alldoc/etiqueta@v1.0.0',
  'unzip -oq dependencias.zip', 'go test ./...', raceCommand, 'go vet ./...', 'go doc Total',
  "go test -run '^TestVacio$'", "go test -run '^TestTotalTabla$'", "go test -v -run '^TestTotal$/^semilla$'",
  "go test -run '^ExampleTotal$'", 'go test -coverprofile cobertura.out ./...', 'go tool cover -func cobertura.out',
  "go test -run '^$' -bench '^BenchmarkTotal$' -benchtime=1x", "go test -run '^FuzzTotal$'",
  "go test -run '^$' -fuzz '^FuzzTotal$' -fuzztime=10x -parallel=1",
  "go test -run '^$' -bench '^BenchmarkTotal$' -benchtime=100ms -cpuprofile perfil.out", 'go tool pprof -top perfil.out',
]);

async function extractRecipe(directory, recipe, downloads) {
  const paths = [recipe.filename, ...(recipe.sourceFiles ?? []).map(({path}) => path), ...(recipe.inputFiles ?? [])];
  if (!recipe.archive) {
    await writeFile(join(directory, recipe.filename), recipe.code + '\n');
    for (const path of recipe.inputFiles ?? []) {
      const destination = join(directory, path);
      await mkdir(dirname(destination), {recursive: true});
      await writeFile(destination, downloads[path]);
    }
    return paths;
  }
  const zip = await JSZip.loadAsync(downloads[recipe.archive]);
  const folder = recipe.archive.split('/').at(-1).slice(0, -4);
  assert.deepEqual(Object.keys(zip.files).sort(), paths.map(path => `${folder}/${path}`).sort());
  for (const path of paths) {
    const destination = join(directory, path);
    await mkdir(dirname(destination), {recursive: true});
    await writeFile(destination, await zip.file(`${folder}/${path}`).async('nodebuffer'));
  }
  return paths;
}

function verifyToolOutput(command, actual, id, version) {
  assert.equal(actual.status, 0, `${id} · ${command}\n${actual.stdout}\n${actual.stderr}`);
  if (command === 'go version') assert.deepEqual(actual, version, id);
  if (command.startsWith('go vet ')) assert.equal(actual.stderr, '', id);
  if (command.startsWith('go test ')) assert.match(actual.stdout, /^ok\s|^PASS$/m, id);
  if (command === raceCommand) assert.doesNotMatch(actual.stdout + actual.stderr, /WARNING: DATA RACE/, id);
  if (command.includes('-bench ')) assert.match(actual.stdout, /^BenchmarkTotal(?:-\d+)?\s/m, id);
  if (command.includes('-fuzz ')) assert.match(actual.stdout, /^fuzz:/m, id);
  if (command.includes('^TestTotal$/^semilla$')) {
    assert.match(actual.stdout, /--- PASS: TestTotal\/semilla/);
    assert.doesNotMatch(actual.stdout, /TestTotal\/vacio/);
  }
  if (command.startsWith('go tool cover ')) assert.match(actual.stdout, /\bTotal\s+100\.0%/);
  if (command.startsWith('go tool pprof ')) assert.match(actual.stdout, /^Type: cpu$/m);
  if (command === 'go doc Total') assert.match(actual.stdout, /func Total\(stock \[\]int\) int/);
  if (command === 'go mod verify') assert.match(actual.stdout, /^all modules verified$/m);
  for (const [key, value] of Object.entries(targetMetadata.get(command) ?? {})) {
    assert.ok(actual.stdout.includes(`\tbuild\t${key}=${value}\n`), actual.stdout);
  }
}

test('las recetas de Go conservan su salida o diagnóstico con Go 1.27.4', {timeout: 360_000}, async t => {
  const workspace = await realpath(await mkdtemp(join(tmpdir(), 'alldoc-go-')));
  t.after(() => rm(workspace, {recursive: true, force: true}));
  const env = {...process.env, GOENV: 'off', GOWORK: 'off', GOFLAGS: '', GOTOOLCHAIN: 'local', GOPROXY: 'off',
    GOSUMDB: 'off', GOCACHE: join(workspace, 'cache'), GOMODCACHE: join(workspace, 'modcache'),
    CGO_ENABLED: '0', GOMAXPROCS: '2', GOTRACEBACK: 'single'};
  const run = (command, args, cwd = workspace, overrides = {}, input) => {
    const result = spawnSync(command, args, {cwd, env: {...env, ...overrides}, input, encoding: 'utf8', timeout: 60_000});
    assert.ifError(result.error);
    return {stdout: result.stdout, stderr: result.stderr, status: result.status};
  };
  const version = run('go', ['version']);
  assert.equal(version.status, 0, version.stderr);
  assert.match(version.stdout, /^go version go1\.27\.4 \S+\/\S+\n$/);
  const successful = {stdout: '', stderr: '', status: 0};
  const executable = name => process.platform === 'win32' ? name + '.exe' : name;
  const source = await readFile(new URL('../specs/go.md', import.meta.url), 'utf8');
  const {groups, downloads} = await prepareGoSource(source);
  const recipes = groups.flatMap(({children}) => children.flatMap(({body}) => body.examples));
  const runtimeStdout = new Map([
    ['go/interfaces/type-assertion/provocar-assertion-incorrecta', ''],
    ['go/errores/panic/interrumpir-inventario', 'liberar\n'],
    ['go/concurrencia/deadlocks/reproducir-bloqueo', ''],
  ]);
  assert.equal(recipes.length, 246);
  assert.equal(recipes.filter(recipe => recipe.resultKind === 'diagnostico').length, 9);
  assert.deepEqual(recipes.filter(recipe => recipe.expected.phase === 'ejecucion').map(recipe => recipe.id).sort(),
    [...runtimeStdout.keys(), raceDiagnostic].sort());
  const group = process.env.GO_RECIPE_GROUP;
  const selected = group ? recipes.filter(({id}) => id.split('/')[1] === group) : recipes;
  assert.ok(selected.length, `Grupo de recetas desconocido: ${group}`);
  for (const recipe of selected) {
    const directory = join(workspace, recipe.id);
    await mkdir(directory, {recursive: true});
    const paths = await extractRecipe(directory, recipe, downloads);
    assert.deepEqual(run('gofmt', ['-l', ...paths.filter(path => path.endsWith('.go'))], directory), successful, recipe.id);
    const settings = {GOWORK: paths.includes('go.work') ? join(directory, 'go.work') : 'off', GOBIN: join(directory, 'bin')};
    if (paths.includes('dependencias.zip')) {
      settings.GOMODCACHE = join(workspace, 'dependencies', recipe.id);
      settings.GOFLAGS = '-modcacherw';
    }
    const commands = recipe.commands.split('\n');
    const wasmBuild = commands.find(command => targetBuilds.get(command)?.GOARCH === 'wasm');
    if (wasmBuild) Object.assign(settings, targetBuilds.get(wasmBuild));
    if (commands.includes(cgoRun)) settings.CGO_ENABLED = '1';
    for (const [index, command] of commands.entries()) {
      assert.ok(tools.has(command), `Comando sin verificación: ${command}`);
      const proxy = command.startsWith(localProxy);
      const overrides = {...settings};
      if (proxy) overrides.GOPROXY = pathToFileURL(join(directory, 'proxy')).href;
      if (command === raceCommand) Object.assign(overrides, {CGO_ENABLED: '1', GORACE: 'halt_on_error=0'});
      if (command === sqliteDownload) overrides.GOPROXY = process.env.GO_RECIPE_PROXY ?? 'https://proxy.golang.org';
      const buildTarget = targetBuilds.get(command);
      if (buildTarget) Object.assign(overrides, buildTarget);
      const executableCommand = (proxy ? command.slice(localProxy.length) : command)
        .replace(/^(?:(?:CGO_ENABLED|GOOS|GOARCH)=[^ ]+ )+/, '');
      const [program, ...args] = executableCommand.match(/'[^']*'|[^ ]+/g).map(arg => arg.replace(/^'|'$/g, ''));
      let actual;
      if (command === jsBridge || command === jsRun) {
        const goroot = run('go', ['env', 'GOROOT']);
        assert.equal(goroot.status, 0, goroot.stderr);
        const wasmLib = join(goroot.stdout.trim(), 'lib', 'wasm');
        if (command === jsBridge) {
          await copyFile(join(wasmLib, 'wasm_exec.js'), join(directory, 'wasm_exec.js'));
          continue;
        }
        actual = run(process.execPath, [join(wasmLib, 'wasm_exec_node.js'), 'inventario.wasm'], directory,
          {...overrides, GOMAXPROCS: '1'});
      } else if (command === stdinRun) {
        const input = await readFile(join(directory, 'datos', 'entrada.txt'), 'utf8');
        assert.equal(input, recipe.stdin, recipe.id);
        actual = run(program, args.slice(0, 2), directory, overrides, input);
      } else {
        if (argumentRuns.has(command)) assert.deepEqual(args.slice(2), recipe.args, recipe.id);
        const executablePath = command === './inventario' ? join(directory, executable('inventario')) : program;
        actual = run(executablePath, args, directory, overrides);
      }
      if (recipe.resultKind === 'diagnostico' && index === commands.length - 1) {
        assert.equal(actual.status, 1, recipe.id);
        if (recipe.id === raceDiagnostic) {
          assert.match(actual.stdout, /^WARNING: DATA RACE$/m);
          assert.match(actual.stdout, /race detected during execution of test/);
          assert.ok(actual.stdout.includes(recipe.expected.fragment), actual.stdout);
          t.diagnostic(`${recipe.id} → código ${actual.status} · ${recipe.expected.fragment}`);
          continue;
        }
        assert.equal(actual.stdout, runtimeStdout.get(recipe.id) ?? '', recipe.id);
        if (recipe.expected.phase === 'ejecucion') {
          assert.match(actual.stderr, /^(?:panic|fatal error): /);
          assert.match(actual.stderr, /^exit status 2$/m);
        } else if ('line' in recipe.expected) {
          assert.ok(actual.stderr.includes(`main.go:${recipe.expected.line}:`), actual.stderr);
        }
        assert.ok(actual.stderr.includes(recipe.expected.fragment), actual.stderr);
        t.diagnostic(`${recipe.id} → código ${actual.status} · ${recipe.expected.fragment}`);
      } else if (executableCommand.startsWith('go run ') || [jsRun, wasiRun, './inventario'].includes(command)) {
        const expected = command === 'go run .' && commands.includes('go run -tags detallado .')
          ? {...recipe.expected, stdout: 'resumen\n'} : recipe.expected;
        assert.deepEqual(actual, expected, recipe.id);
        t.diagnostic(`${recipe.id} → código ${actual.status} · ${JSON.stringify(actual.stdout)}`);
      } else {
        verifyToolOutput(command, actual, recipe.id, version);
        if (buildTarget?.GOARCH === 'wasm') {
          const wasm = await readFile(join(directory, 'inventario.wasm'));
          assert.ok(WebAssembly.validate(wasm), recipe.id);
        }
        const binary = {'go build main.go': 'main', 'go build ./cmd/inventario': 'inventario', 'go install .': 'bin/reporte'}[command];
        if (binary) assert.deepEqual(run(join(directory, executable(binary)), [], directory, settings), recipe.expected, recipe.id);
      }
    }
    for (const [path, bytes] of Object.entries(recipe.expectedFiles ?? {})) {
      if (bytes === null) {
        await assert.rejects(readFile(join(directory, path)), {code: 'ENOENT'}, recipe.id);
      } else {
        assert.deepEqual(await readFile(join(directory, path)), Buffer.from(bytes), recipe.id);
      }
    }
    if (recipe.resultKind === 'salida' || runtimeStdout.has(recipe.id)) {
      const vet = paths.includes('go.work') ? ['./app/...', './lib/...']
        : paths.includes('go.mod') || commands.some(command => command.startsWith('go mod init ')) ? ['./...'] : [recipe.filename];
      assert.deepEqual(run('go', ['vet', ...vet], directory, settings), successful, recipe.id);
    }
    if (paths.includes('dependencias.zip')) {
      assert.match(await readFile(join(directory, 'go.mod'), 'utf8'), /require example\.com\/alldoc\/etiqueta v1\.0\.0/);
      const expectedSums = recipe.sourceFiles.find(file => file.path === 'go.sum').code;
      assert.equal(await readFile(join(directory, 'go.sum'), 'utf8'), expectedSums + '\n');
    }
  }
  if (group) return;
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
