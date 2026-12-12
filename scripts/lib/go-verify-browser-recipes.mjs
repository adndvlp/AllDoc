import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {goRecipeCases} from './go-browser-recipes.mjs';
import {goVersion} from './go-browser-contract.mjs';

const edits = [
  {id: 'go/texto/utf8-range/contar-cafe', before: '"Café"', after: '"Piña"', stdout: '5 bytes, 4 runas\n0:P 1:i 2:ñ 4:a\n'},
  {id: 'go/slices/append/agregar-elementos', before: 'append(existencias, 4, 7)', after: 'append(existencias, 4, 9)', stdout: '[4 9] 2 3\n'},
  {id: 'go/canales/worker-pool/procesar-inventario', before: '{{1, 4}, {2, 0}, {3, 7}, {4, 4}, {5, 1}}',
    after: '{{3, 7}, {1, 4}, {5, 1}, {2, 0}, {4, 6}}', stdout: 'IDs: [1 2 3 4 5]\nUnidades: 18\n'},
  {id: 'go/tiempo-cancelacion/timeout/limitar-espera', before: 'time.After(0)',
    after: 'time.After(5 * time.Millisecond)', stdout: 'Plazo agotado\n'},
];
const cancellationMain = `func main() {
  ctx, cancel := context.WithCancel(context.Background())
  defer cancel()
  started := make(chan int, 2)
  finished := make(chan []Resultado, 1)
  go func() {
    finished <- procesar(ctx, inventario, func(ctx context.Context, producto Producto) Resultado {
      started <- producto.ID
      <-ctx.Done()
      return contar(ctx, producto)
    })
  }()
  ids := []int{<-started, <-started}
  slices.Sort(ids)
  cancel()
  fmt.Println("Iniciados:", ids)
  fmt.Println("Entregados:", len(<-finished))
}`;
const source = (body, preamble = 'import "fmt"') => `package main\n${preamble}\nfunc main() { ${body} }\n`;
const completionCases = [
  {id: 'local', marked: source('stock := 4; fmt.Println(«sto¦ckAnterior»)'), includes: ['stock']},
  {id: 'fuera-del-bloque', marked: source('if true { stock := 4; _ = stock }; fmt.Println(«sto¦»)'), includes: []},
  {id: 'funcion-estandar', marked: source('f.«Pr¦intf»("a")', 'import f "fmt"'),
    includes: ['Println'], detail: ['Println', '...any']},
  {id: 'campo', marked: source('p := Producto{}; fmt.Println(p.«St¦ockAnterior»)',
    'import "fmt"\ntype Producto struct { Stock int }'), includes: ['Stock'], detail: ['Stock', 'int']},
  {id: 'metodo-puntero', marked: source('p := Producto{}; p.«Re¦»()',
    'type Producto struct { Stock int }\nfunc (p *Producto) Reponer() { p.Stock++ }'), includes: ['Reponer']},
  {id: 'paquete-json', marked: source('json.«NewD¦»(nil)', 'import "encoding/json"'),
    includes: ['NewDecoder'], detail: ['NewDecoder', 'io.Reader']},
  {id: 'unicode', marked: source('café := 4; fmt.Println("🦫", «ca¦féPrevio»)'), includes: ['café']},
  {id: 'paquete-sombreado', marked: source('fmt := Producto{}; _ = fmt.«Pr¦»',
    'type Producto struct { Precio int }'), includes: ['Precio'], excludes: ['Println']},
  {id: 'import-no-permitido', marked: source('os.«Rea¦»()', 'import os "os/exec"'), includes: []},
  {id: 'contexto', marked: source('context.«WithCa¦»(context.Background())', 'import "context"'),
    includes: ['WithCancel'], detail: ['WithCancel', 'CancelFunc']},
  {id: 'grupo-de-goroutines', marked: source('var grupo sync.WaitGroup; grupo.«G¦»(func() {})', 'import "sync"'),
    includes: ['Go'], detail: ['Go', 'func()']},
];

function filesMatch(observed, recipe) {
  if (recipe.files === undefined) return true;
  const expected = Object.entries(recipe.expectedFiles ?? {});
  return Array.isArray(observed.files) && observed.files.length === expected.length
    && expected.every(([path, bytes]) => {
      const match = observed.files.find(file => file.path === path);
      return match !== undefined && (bytes === null ? match.bytes === null
        : match.bytes instanceof Uint8Array && Buffer.from(bytes).equals(Buffer.from(match.bytes)));
    });
}

export function recipeVerdict(observed, expected, native) {
  if (!observed) return false;
  if (expected.kind === 'salida') {
    return observed.phase === 'execute' && !observed.truncated && observed.exit === expected.expected.status
      && observed.stdout === expected.expected.stdout && observed.stderr === expected.expected.stderr && filesMatch(observed, expected);
  }
  const {fragment, line, phase} = expected.expected;
  if (phase === 'ejecucion') {
    const prefix = fragment.startsWith('all goroutines are asleep') ? 'fatal error: ' : 'panic: ';
    return observed.phase === 'execute' && observed.exit === 2 && observed.stderr?.startsWith(prefix)
      && observed.stderr?.split('\n')[0].includes(fragment) && (!native || native.stdout === observed.stdout);
  }
  return observed.phase === 'compile' && typeof observed.exit === 'number' && observed.exit !== 0
    && (observed.stdout + observed.stderr).split('\n').some(row => row.startsWith(`main.go:${line}:`) && row.includes(fragment));
}

function describeCompileFailure(result) {
  // El driver nativo agrega el nombre temporal y el encabezado del paquete.
  const stderr = result.stderr.replace(/^.*(?:[/\\])main\.go:/gm, 'main.go:');
  return {phase: 'compile', exit: result.status, stdout: result.stdout, stderr};
}

export function b6VariantCases(recipes) {
  const scan = recipes.find(({id}) => id === 'go/entrada-salida/scan/sumar-entrada');
  const argv = recipes.find(({id}) => id === 'go/entrada-salida/argumentos/leer-argumentos');
  const files = recipes.find(({id}) => id === 'go/entrada-salida/archivos/guardar-resumen');
  return [
    {...scan, id: scan.id + '/stdin-editado', input: {stdin: '9\n13'},
      expected: {status: 0, stdout: '22\n', stderr: ''}},
    {...scan, id: scan.id + '/eof', input: {stdin: '9\n'},
      expected: {status: 1, stdout: '', stderr: 'Se requieren dos enteros\n'}},
    {...argv, id: argv.id + '/argv-editado', input: {args: ['-id', '5', 'Piña 🦫']},
      source: argv.source.replace('fmt.Println("ID:", *id)', 'fmt.Println("ID:", *id, flag.Arg(0))'),
      expected: {status: 0, stdout: 'ID: 5 Piña 🦫\n', stderr: ''}},
    {...files, id: files.id + '/fs-limpio', expectedFiles: {},
      source: source('_, err := os.ReadFile("resumen.txt"); fmt.Println(errors.Is(err, os.ErrNotExist))',
        'import ("fmt"; "os"; "errors")'),
      expected: {status: 0, stdout: 'true\n', stderr: ''}},
  ];
}

async function nativeChanges(directory, item) {
  const originals = new Map(item.files.map(({path, content}) => [path, Buffer.from(content)]));
  const paths = new Set([...originals.keys(), ...Object.keys(item.expectedFiles ?? {})]);
  const changes = [];
  for (const path of paths) {
    const bytes = await readFile(join(directory, path)).catch(error => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    const previous = originals.get(path) ?? null;
    if (previous ? !bytes?.equals(previous) : bytes !== null) changes.push({path, bytes});
  }
  return changes;
}

export async function nativeRecipeOutcomes(go, directory) {
  const recipes = goRecipeCases();
  const variants = edits.map(({id, before, after, stdout}) => {
    const recipe = recipes.find(item => item.id === id);
    assert.ok(recipe && recipe.source.includes(before) && recipe.source.indexOf(before) === recipe.source.lastIndexOf(before),
      'Edición de receta Go inválida: ' + id);
    return {...recipe, id: id + '/editado', kind: 'salida', source: recipe.source.replace(before, after),
      expected: {status: 0, stdout, stderr: ''}};
  });
  const inventory = recipes.find(({id}) => id === 'go/canales/worker-pool/procesar-inventario');
  const entry = inventory?.source.indexOf('\nfunc main() {');
  assert.ok(inventory && entry > 0 && entry === inventory.source.lastIndexOf('\nfunc main() {'),
    'Falta el main.go verificable del inventario');
  variants.push({...inventory, id: inventory.id + '/cancelado',
    source: inventory.source.slice(0, entry + 1) + cancellationMain,
    expected: {status: 0, stdout: 'Iniciados: [1 2]\nEntregados: 0\n', stderr: ''}});
  variants.push(...b6VariantCases(recipes));
  const scratch = await mkdtemp(join(directory, 'recetas-'));
  const executable = join(scratch, process.platform === 'win32' ? 'main.exe' : 'main');
  const env = {...process.env, GOENV: 'off', GOWORK: 'off', GOFLAGS: '', GOTOOLCHAIN: 'local', GOPROXY: 'off',
    GOSUMDB: 'off', GOMAXPROCS: '2', GOTRACEBACK: 'single', CGO_ENABLED: '0', GOOS: '', GOARCH: ''};
  const launch = (program, args, {cwd = scratch, input} = {}) => {
    const result = spawnSync(program, args, {cwd, input, encoding: 'utf8', env, timeout: 30_000});
    if (result.error) throw result.error;
    return result;
  };
  try {
    assert.match(launch(go, ['version']).stdout, new RegExp('^go version go' + goVersion.replaceAll('.', '\\.') + ' '));
    const outcomes = [];
    for (const item of [...recipes, ...variants]) {
      await writeFile(join(scratch, 'main.go'), item.source);
      const build = launch(go, ['build', '-p=1', '-o', executable, 'main.go']);
      let observed = describeCompileFailure(build);
      if (build.status === 0) {
        const working = await mkdtemp(join(scratch, 'ejecucion-'));
        try {
          for (const {path, content} of item.files ?? []) {
            const destination = join(working, path);
            await mkdir(dirname(destination), {recursive: true});
            await writeFile(destination, Buffer.from(content));
          }
          const run = launch(executable, item.input?.args ?? [], {cwd: working, input: item.input?.stdin ?? ''});
          observed = {phase: 'execute', stdout: run.stdout, stderr: run.stderr, exit: run.status,
            ...(item.files && {files: await nativeChanges(working, item)})};
        } finally {await rm(working, {recursive: true, force: true});}
      }
      assert.ok(recipeVerdict(observed, item), item.id + ' · ' + JSON.stringify(observed));
      outcomes.push({...item, native: observed});
    }
    return outcomes;
  } finally {await rm(scratch, {recursive: true, force: true});}
}

export async function browserRecipeOutcomes(frame, recipes) {
  const cases = [];
  for (const item of recipes) {
    const result = await frame.evaluate(({source, input, files}) => {
      document.querySelector('textarea').value = source;
      globalThis.goProbe.state.execution = {input, files: files?.map(({path, content}) => ({
        path, bytes: typeof content === 'string' ? new TextEncoder().encode(content) : Uint8Array.from(content),
      }))};
      document.querySelector('#run').click();
      return globalThis.goProbe.state.pending;
    }, {source: item.source, input: item.input, files: item.files});
    const passed = recipeVerdict(result, item, item.native);
    cases.push({id: item.id, passed, phase: result?.phase, exit: result?.exit,
      ...(passed ? {} : {stdout: result?.stdout, stderr: result?.stderr, detail: result?.detail})});
  }
  const completions = [];
  for (const item of completionCases) {
    const [start, selected, end] = item.marked.split(/[«»]/);
    const [prefix, suffix] = selected.split('¦');
    const position = start.length + prefix.length;
    const result = await frame.evaluate(({source, position}) => globalThis.goProbe.complete(source, position),
      {source: start + prefix + suffix + end, position});
    const items = result?.items ?? [];
    const passed = result?.from === start.length && result.to === position + suffix.length
      && (item.includes.length || items.length === 0)
      && item.includes.every(label => items.some(candidate => candidate.label === label && candidate.insertText === label))
      && (item.excludes ?? []).every(label => items.every(candidate => candidate.label !== label))
      && (!item.detail || items.some(candidate => candidate.label === item.detail[0] && candidate.detail?.includes(item.detail[1])));
    completions.push({id: item.id, passed: Boolean(passed), ...(!passed && {result})});
  }
  return {cases, completions};
}
