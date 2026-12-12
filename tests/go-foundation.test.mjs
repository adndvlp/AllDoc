import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import JSZip from 'jszip';
import {parseGoSource, prepareGoSource} from '../scripts/lib/go-notes.mjs';

const specs = new URL('../specs/', import.meta.url);
const source = await readFile(new URL('go.md', specs), 'utf8');

test('el SDD de Go conserva 26 grupos ordenados y 232 claves de fichas por bloque', async () => {
  const sdd = await readFile(new URL('go-sdd.md', specs), 'utf8');
  const outline = sdd.split('## 2. Temario y dependencias')[1].split('## 3. Contrato editorial')[0];
  const planned = new Map();
  const totals = {};
  for (const section of outline.split(/^### /m).slice(1)) {
    const key = /^.+ — `([a-z0-9-]+)`\n/.exec(section)?.[1];
    assert.ok(key && !planned.has(key), 'Grupo sin clave única: ' + key);
    const [, block, requirements] = /\*\*Bloque:\*\* (B[1-7])\. \*\*Prerrequisitos:\*\* ([^.]+)\./.exec(section);
    for (const prerequisite of requirements.split(', ')) {
      assert.ok(prerequisite === '—' || planned.has(prerequisite), `${key} requiere ${prerequisite}`);
    }
    const leaves = section.split('\n').filter(line => line.startsWith('- ')).map(line => {
      const leaf = /\(`([a-z0-9-]+)`\)$/.exec(line)?.[1];
      assert.ok(leaf, `Ficha sin clave en ${key}`);
      return leaf;
    });
    assert.equal(leaves[0], 'definicion', key);
    assert.equal(new Set(leaves).size, leaves.length, key);
    planned.set(key, leaves);
    totals[block] = (totals[block] ?? 0) + leaves.length;
  }
  assert.equal(planned.size, 26);
  assert.deepEqual(totals, {B1: 55, B2: 49, B3: 39, B4: 25, B5: 28, B6: 31, B7: 5});
  const {groups} = parseGoSource(source);
  assert.deepEqual(groups.map(({key}) => key), [...planned.keys()]);
  const published = new Map(groups.map(({key, children}) => [key, children.map(({meta}) => meta.id.split('/').at(-1))]));
  assert.deepEqual(published, planned);
});

test('B7 cierra el inventario, la CLI, los workers y la API con proyectos descargables', async () => {
  const {groups, downloads} = await prepareGoSource(source);
  const exercises = groups.find(({key}) => key === 'ejercicios');
  assert.ok(exercises, 'Faltan los ejercicios integradores de Go');
  const recipes = new Map(exercises.children.map(({meta, body}) => [meta.id.split('/').at(-1), body.examples[0]]));
  const memory = recipes.get('inventario');
  assert.match(memory.code, /Café descafeinado/);
  assert.match(memory.expected.stdout, /16 unidades, 25000 centavos/);
  assert.match(memory.expected.stdout, /Agotados: \[2\]/);
  assert.match(memory.expected.stdout, /producto no encontrado: 99/);
  const cli = recipes.get('cli-inventario');
  assert.equal(cli.expected.stdout, 'Pan 7\n');
  assert.match(cli.commands, /go test \.\/\.\.\.\ngo run \.\/cmd\/inventario -id 3/);
  const batch = recipes.get('procesamiento-concurrente');
  assert.match(batch.commands, /go test -race -count=1/);
  assert.match(batch.expected.stdout, /IDs: \[1 2 3 4 5\]\nUnidades: 16/);
  assert.match(batch.sourceFiles.find(({path}) => path.endsWith('_test.go')).code, /func TestCancelacionDuranteLote/);
  const api = recipes.get('api-inventario');
  assert.match(api.expected.stdout, /^200 \[1 2 3 4 5\]\n200 Pan 7\n404 producto no encontrado\n$/);
  assert.match(api.sourceFiles.find(({path}) => path.endsWith('httpapi_test.go')).code, /httptest.NewRecorder/);

  for (const recipe of [memory, cli, batch, api]) {
    assert.ok(recipe.sourceFiles.some(({path}) => path === 'go.mod'), recipe.id);
    assert.ok(recipe.sourceFiles.some(({path}) => path.endsWith('_test.go')), recipe.id);
    const published = await readFile(new URL('../static/practice/go/' + recipe.archive, import.meta.url));
    assert.deepEqual(published, downloads[recipe.archive], recipe.id);
    const zip = await JSZip.loadAsync(published);
    const folder = recipe.id.split('/').at(-1);
    for (const {path, code} of [{path: recipe.filename, code: recipe.code}, ...recipe.sourceFiles]) {
      assert.equal(await zip.file(folder + '/' + path).async('string'), code + '\n', path);
    }
    for (const path of recipe.inputFiles ?? []) {
      assert.deepEqual(await zip.file(folder + '/' + path).async('nodebuffer'), downloads[path], path);
    }
  }
});

test('B6 publica datos descargables y proyectos nativos de HTTP, SQLite, WebAssembly y CGO', async () => {
  const {groups, downloads} = await prepareGoSource(source);
  const recipes = path => {
    const note = groups.flatMap(({children}) => children).find(({meta}) => meta.id === 'lenguajes/go/' + path);
    assert.ok(note, 'Falta la ficha ' + path);
    return note.body.examples;
  };
  const [scan] = recipes('entrada-salida/scan');
  assert.equal(scan.stdin, '4\n7\n');
  assert.equal(scan.expected.stdout, '11\n');
  assert.equal(downloads['datos/entrada.txt'].toString(), scan.stdin);
  assert.deepEqual(JSON.parse(downloads['datos/productos.json']).map(product => product.id), [1, 2, 3, 4, 5]);
  assert.match(downloads['datos/productos.csv'].toString(), /^id,nombre,categoria,stock,precio_centavos\n/);
  for (const kind of ['json', 'csv']) {
    const [valid, invalid] = recipes('biblioteca/' + kind);
    assert.deepEqual(valid.inputFiles, ['datos/productos.' + kind]);
    assert.equal(valid.expected.stdout, '5 productos, 16 unidades\n');
    assert.match(invalid.expected.stdout, /inválid[oa]/);
  }
  const [http] = recipes('http/servidor');
  assert.match(http.expected.stdout, /^200 \{"id":3,"nombre":"Pan","stock":7\}\n404 /);
  assert.ok(http.sourceFiles.some(file => file.path.endsWith('_test.go') && file.code.includes('httptest.NewServer')));
  const [sql] = recipes('http/database-sql');
  assert.match(sql.sourceFiles.find(file => file.path === 'go.mod').code, /require github\.com\/mattn\/go-sqlite3 v1\.14\.32/);
  assert.ok(sql.sourceFiles.some(file => file.path === 'go.sum'));
  assert.equal(sql.expected.stdout, 'Pan 7\nsin producto\n');
  assert.match(recipes('plataformas/wasm-js')[0].commands, /GOOS=js GOARCH=wasm/);
  assert.match(recipes('plataformas/wasi')[0].commands, /GOOS=wasip1 GOARCH=wasm/);
  const [cgo] = recipes('plataformas/cgo');
  assert.equal(cgo.expected.stdout, '5\n');
  const zip = await JSZip.loadAsync(downloads[cgo.archive]);
  for (const path of ['main.go', 'sum.c', 'sum.h', 'go.mod']) {
    assert.ok(zip.file(cgo.archive.split('/').at(-1).slice(0, -4) + '/' + path), path);
  }
});

test('la declaración corta explica el rechazo de := y la división distingue entero y float64', () => {
  const {groups} = parseGoSource(source);
  const notes = groups.flatMap(({children}) => children.map(({body}) => body));
  const short = notes.find(note => note.id === 'lenguajes/go/variables-constantes/declaracion-corta');
  assert.ok(short, 'Falta publicar la ficha de :=');
  const rejected = short.examples.find(recipe => recipe.id.endsWith('/redeclarar'));
  assert.equal(rejected?.resultKind, 'diagnostico');
  assert.equal(rejected?.expected.fragment, 'no new variables on left side of :=');
  assert.match(rejected.code.split('\n')[rejected.expected.line - 1], /existencias := 7/);
  const corrected = short.examples.find(recipe => recipe.id.endsWith('/asignar'));
  assert.match(corrected?.code, /existencias = 7/);
  assert.deepEqual(corrected?.expected, {stdout: '7\n', stderr: '', status: 0});

  const arithmetic = notes.find(note => note.id === 'lenguajes/go/operadores/aritmeticos');
  const division = arithmetic?.examples.find(recipe => recipe.id.endsWith('/comparar-division'));
  assert.deepEqual(division?.expected, {stdout: '2 -2 1 2.5\n', stderr: '', status: 0});
});

test('B2 separa bytes, copia, aliasing, valores nil y selectores de Go 1.27', () => {
  const {groups} = parseGoSource(source);
  const notes = new Map(groups.flatMap(({children}) => children.map(({body}) => [body.id, body])));
  for (const [path, stdout] of [
    ['texto/utf8-range', '5 bytes, 4 runas\n0:C 1:a 2:f 3:é\n'],
    ['arrays/copia-comparacion', 'true false [4 7] [9 7]\n'],
    ['slices/aliasing', '[9 7 5] [9 7] [4 7]\n'],
    ['slices/literales-nil', 'true false 0 0\n'],
    ['mapas/mapa-nil', 'true 0 0 false\nfalse 4\n'],
    ['punteros/puntero-nil', 'true false 4\n'],
    ['estructuras/literales-selectores', 'Café 4 true\n'],
  ]) {
    const note = notes.get(`lenguajes/go/${path}`);
    assert.ok(note, `Falta la ficha ${path}`);
    assert.deepEqual(note.examples[0].expected, {stdout, stderr: '', status: 0}, path);
  }
  const selectors = notes.get('lenguajes/go/estructuras/literales-selectores').examples[0];
  assert.match(selectors.requirements, /Go 1\.27/);
  assert.match(selectors.code, /Producto\{Nombre: "Café", Stock: 4\}/);
  assert.match(selectors.code, /Producto\{Nombre: "Café", Inventario: Inventario\{Stock: 4\}\}/);
});

test('B3 comprueba receptores, interfaz nil, assertions, wrapping y defer', () => {
  const {groups} = parseGoSource(source);
  const notes = new Map(groups.flatMap(({children}) => children.map(({body}) => [body.id, body])));
  const recipes = (path) => {
    const note = notes.get(`lenguajes/go/${path}`);
    assert.ok(note, `Falta la ficha ${path}`);
    return note.examples;
  };
  for (const [path, stdout] of [
    ['metodos/valor-puntero', '7 4\n7\n'],
    ['interfaces/nil-tipado', 'false true true\n'],
    ['errores/is-as', 'true true Café\n'],
    ['errores/defer', 'trabajo\ncerrar\nliberar\n'],
    ['errores/recover', 'liberar\nrecuperado: estado de inventario inválido\ncontinuar\n'],
  ]) {
    assert.deepEqual(recipes(path)[0].expected, {stdout, stderr: '', status: 0}, path);
  }
  const [wrongReceiver, pointer] = recipes('metodos/method-set');
  assert.equal(wrongReceiver.resultKind, 'diagnostico');
  assert.equal(wrongReceiver.expected.fragment, 'method Reponer has pointer receiver');
  assert.match(wrongReceiver.code.split('\n')[wrongReceiver.expected.line - 1], /var _ Reponedor = Producto\{\}/);
  assert.deepEqual(pointer.expected, {stdout: '7\n', stderr: '', status: 0});

  const [wrongAssertion, commaOK] = recipes('interfaces/type-assertion');
  assert.equal(wrongAssertion.resultKind, 'diagnostico');
  assert.deepEqual(wrongAssertion.expected, {phase: 'ejecucion', fragment: 'interface conversion: interface {} is int, not string'});
  assert.deepEqual(commaOK.expected, {stdout: '"Café" true\n"" false\n', stderr: '', status: 0});
  assert.deepEqual(recipes('errores/panic')[0].expected, {phase: 'ejecucion', fragment: 'panic: estado de inventario inválido'});
});

test('Genéricos distingue inferencia, constraints y requisitos de versión', () => {
  const {groups} = parseGoSource(source);
  const generics = groups.find(group => group.key === 'genericos');
  assert.ok(generics, 'Falta el grupo de Genéricos');
  const recipe = id => generics.children.flatMap(({body}) => body.examples)
    .find(example => example.id === 'go/genericos/' + id);

  const invalid = recipe('constraints/rechazar-flotante');
  assert.equal(invalid?.resultKind, 'diagnostico');
  assert.match(invalid.expected.fragment, /float64 does not satisfy Cuenta/);
  assert.match(invalid.code.split('\n')[invalid.expected.line - 1], /sumar\(2\.5, 3\.5\)/);
  for (const [id, stdout, minimum] of [
    ['constraints/sumar-cantidades', '7\n', '1.18'],
    ['funciones-genericas/inferir-argumentos', '4 Café\n', '1.18'],
    ['funciones-genericas/inferir-en-literal', '4 unidades\n', '1.27'],
    ['alias-genericos/compartir-identidad', 'Café true\n', '1.24'],
    ['metodos-genericos/transformar-caja', '4 unidades\n', '1.27'],
    ['metodos-genericos/transformar-con-funcion', '4 unidades\n', '1.18'],
    ['iteradores/detener-recorrido', '4\n7\nvisitados: 2\n', '1.23'],
  ]) {
    const example = recipe(id);
    assert.deepEqual(example?.expected, {stdout, stderr: '', status: 0}, id);
    assert.ok(example.requirements.startsWith('Go ' + minimum + ' o posterior.'), id);
  }
  assert.match(recipe('metodos-genericos/transformar-caja').code, /func \(c Caja\[T\]\) Transformar\[U any\]/);
  assert.match(recipe('receptor-generico/leer-caja').code, /func \(c Caja\[T\]\) Obtener\(\) T/);
  assert.match(recipe('iteradores/detener-recorrido').code, /if !yield\(cantidad\) \{\s*return/);
});

test('B4 publica el inventario modular, la variante de ciclo y el workspace', () => {
  const {groups} = parseGoSource(source);
  const note = path => groups.flatMap(group => group.children).find(({meta}) => meta.id === 'lenguajes/go/' + path)?.body;
  const project = note('paquetes-modulos/internal-cmd')?.examples.find(example => example.id.endsWith('/inventario-modular'));
  assert.ok(project, 'Falta el inventario modular');
  assert.equal(project.filename, 'cmd/inventario/main.go');
  assert.equal(project.archive, 'proyectos/paquetes-modulos/internal-cmd/inventario-modular.zip');
  const files = Object.fromEntries(project.sourceFiles.map(({path, code}) => [path, code]));
  assert.deepEqual(Object.keys(files).sort(), ['go.mod', 'internal/inventario/inventario.go', 'internal/inventario/inventario_test.go']);
  assert.match(files['go.mod'], /^module example\.com\/alldoc\/inventario\n\ngo 1\.27\.0$/);
  assert.match(files['internal/inventario/inventario_test.go'], /"semilla".*16/);
  assert.match(files['internal/inventario/inventario_test.go'], /"vacio".*0/);
  for (const command of ['go test ./...', 'go vet ./...', 'go run ./cmd/inventario', 'go build ./cmd/inventario']) {
    assert.ok(project.commands.split('\n').includes(command), command);
  }
  assert.deepEqual(project.expected, {stdout: '16\n', stderr: '', status: 0});

  const [cycle, corrected] = note('paquetes-modulos/ciclos').examples;
  assert.deepEqual(cycle.expected, {phase: 'compilacion', fragment: 'import cycle not allowed'});
  assert.deepEqual(corrected.expected, {stdout: '4\n', stderr: '', status: 0});
  const [workspace] = note('paquetes-modulos/go-work').examples;
  assert.deepEqual(workspace.sourceFiles.map(({path}) => path).sort(), ['app/go.mod', 'go.work', 'lib/cantidades.go', 'lib/go.mod']);
  assert.match(workspace.commands, /go work sync\ngo run \.\/app/);
  assert.deepEqual(workspace.expected, {stdout: '11\n', stderr: '', status: 0});
  const [dependency] = note('paquetes-modulos/mod-tidy').examples;
  const manifest = dependency.sourceFiles.find(file => file.path === 'go.mod').code;
  const checksums = dependency.sourceFiles.find(file => file.path === 'go.sum').code;
  assert.match(manifest, /require example\.com\/alldoc\/etiqueta v1\.0\.0/);
  assert.match(checksums, /^example\.com\/alldoc\/etiqueta v1\.0\.0 h1:/m);
  assert.match(dependency.commands, /go mod download/);
});

test('el contrato de Go admite fuentes, pruebas y manifiestos de un proyecto', () => {
  const fixture = source.replace('```bash\ngo run main.go',
    '```text go.mod\nmodule example.com/alldoc/fixture\n\ngo 1.27.0\n```\n\n```go extra_test.go\npackage main\n```\n\n```bash\ngo run main.go');
  const example = parseGoSource(fixture).groups[0].children[0].body.examples[0];
  assert.deepEqual(example.sourceFiles.map(({path, language}) => [path, language]), [['go.mod', 'text'], ['extra_test.go', 'go']]);
  assert.throws(() => parseGoSource(fixture.replace('text go.mod', 'text ../go.mod')), /Archivo de proyecto inválido/);
  assert.throws(() => parseGoSource(fixture.replace('go extra_test.go', 'go main.go')), /Archivo de proyecto inválido/);
  assert.throws(() => parseGoSource(fixture.replace('go extra_test.go', 'c extra_test.go')), /Archivo de proyecto inválido/);
});

test('el ZIP publicado del inventario conserva rutas y bytes de la receta', async () => {
  const {groups, downloads} = await prepareGoSource(source);
  const project = groups.find(group => group.key === 'paquetes-modulos').children
    .find(({meta}) => meta.id.endsWith('/internal-cmd')).body.examples[0];
  const published = await readFile(new URL('../static/practice/go/' + project.archive, import.meta.url));
  assert.deepEqual(published, downloads[project.archive]);
  const zip = await JSZip.loadAsync(published);
  const files = [{path: project.filename, code: project.code}, ...project.sourceFiles];
  assert.equal(Object.keys(zip.files).length, files.length);
  for (const file of files) {
    assert.equal(await zip.file('inventario-modular/' + file.path).async('string'), file.code + '\n');
  }
});

test('B5 publica el procesamiento por lotes, la cancelación y los diagnósticos nativos', () => {
  const {groups} = parseGoSource(source);
  const note = path => groups.flatMap(group => group.children).find(({meta}) => meta.id === 'lenguajes/go/' + path)?.body;
  const pool = note('canales/worker-pool')?.examples[0];
  assert.ok(pool, 'Falta el worker pool de inventario');
  assert.equal(pool.archive, 'proyectos/canales/worker-pool/procesar-inventario.zip');
  assert.deepEqual(pool.expected, {stdout: 'IDs: [1 2 3 4 5]\nUnidades: 16\n', stderr: '', status: 0});
  assert.match(pool.code, /for range 2/);
  assert.match(pool.code, /defer close\(trabajos\)/);
  assert.match(pool.code, /grupo\.Wait\(\)\s+close\(resultados\)/);
  const poolTests = pool.sourceFiles.find(file => file.path === 'inventario_test.go').code;
  assert.match(poolTests, /func TestProcesamientoCompleto/);
  assert.match(poolTests, /func TestCancelacionEnCurso/);
  assert.doesNotMatch(poolTests, /time\.Sleep/);
  assert.match(pool.commands, /go test \.\/\.\.\.\ngo run \./);

  for (const [path, stdout] of [
    ['canales/close', '4 true\n0 false\n'], ['canales/select', 'disponible 4\nsin dato\n'],
    ['tiempo-cancelacion/with-cancel', 'context canceled\nterminado\n'],
    ['tiempo-cancelacion/deadline', 'context deadline exceeded true\n'],
  ]) {
    assert.deepEqual(note(path).examples[0].expected, {stdout, stderr: '', status: 0}, path);
  }
  const [unsafe, fixed] = note('concurrencia/race').examples;
  assert.deepEqual(unsafe.expected, {phase: 'ejecucion', fragment: 'WARNING: DATA RACE'});
  assert.match(unsafe.commands, /^go test -race /);
  assert.match(fixed.commands, /go test -race .*\ngo run \./);
  assert.match(fixed.code, /sync\.Mutex/);
  assert.deepEqual(fixed.expected, {stdout: '2\n', stderr: '', status: 0});
  assert.deepEqual(note('concurrencia/deadlocks').examples[0].expected,
    {phase: 'ejecucion', fragment: 'all goroutines are asleep - deadlock!'});
});

test('la muestra de append conserva código, receta local, resultado y referencia', () => {
  const {groups} = parseGoSource(source);
  const append = groups.find(group => group.key === 'slices').children.find(({meta}) => meta.label === 'append');
  const [recipe] = append.body.examples;
  assert.equal(append.meta.id, 'lenguajes/go/slices/append');
  assert.equal(recipe.id, 'go/slices/append/agregar-elementos');
  assert.equal(recipe.filename, 'main.go');
  assert.equal(recipe.language, 'go');
  assert.equal(recipe.profile, 'go-native');
  assert.equal(recipe.external, true);
  assert.match(recipe.code, /append\(existencias, 4, 7\)/);
  assert.equal(recipe.commands, 'go run main.go');
  assert.deepEqual(recipe.expected, {stdout: '[4 7] 2 3\n', stderr: '', status: 0});
  assert.equal(append.body.reference, 'https://go.dev/ref/spec#Appending_and_copying_slices');
});

test('el parser de Go rechaza definiciones y recetas sin el contrato editorial', () => {
  assert.throws(() => parseGoSource(source.replace('### Definición', '### Introducción')), /Definición inicial/);
  assert.throws(() => parseGoSource(source.replace('`definicion`', '`introduccion`')), /Clave de Definición/);
  assert.throws(() => parseGoSource(source.replace('`main.go`', '`main.c`')), /Receta de Go incompleta/);
  assert.throws(() => parseGoSource(source.replace('`go-native`', '`go-browser`')), /Receta de Go incompleta/);
  assert.throws(() => parseGoSource(source.replace('"status":0', '"status":"0"')), /Resultado esperado inválido/);
  assert.throws(() => parseGoSource(source.replace('**Búsqueda** append', '**Alias** append')), /Ficha duplicada o incompleta/);
});
