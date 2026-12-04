import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join, sep} from 'node:path';
import {test} from 'node:test';
import {pathToFileURL} from 'node:url';
import {parseCSource, prepareCSource} from '../scripts/lib/c-notes.mjs';
import {emitCourse} from '../scripts/lib/course-notes.mjs';

const sdd = await readFile(new URL('../specs/c-sdd.md', import.meta.url), 'utf8');
const source = await readFile(new URL('../specs/c.md', import.meta.url), 'utf8');
const strictFlags = ['-std=c17', '-Wall', '-Wextra', '-Wpedantic', '-pedantic-errors'];
const cLocale = {...process.env, LC_ALL: 'C'};
const algorithmGroups = ['algoritmos', 'estructuras-datos'];
const algorithmRecipes = groups => groups.filter(({key}) => algorithmGroups.includes(key))
  .flatMap(group => group.children.flatMap(({body}) => body.examples));

test('C genera 235 fichas hasta algoritmos y estructuras en el orden del temario', async t => {
  const table = sdd.split('## 2. Temario y dependencias')[1].split('## 3. Contrato')[0];
  const rows = [...table.matchAll(/^\| (.+?) \(`([a-z0-9-]+)`\) \| ([A-F]) · ([^|]+?) \| (.+) \|$/gm)];
  const seen = new Set();
  const curriculum = rows.map(([, label, key, block, dependencies, cells]) => {
    assert.ok(!seen.has(key), key);
    const prerequisites = dependencies === 'ninguno' ? [] : dependencies.split(', ');
    assert.ok(prerequisites.every(item => seen.has(item)), key);
    seen.add(key);
    const notes = cells.split('; ').map(cell => {
      const match = / \(`([a-z0-9-]+)`(?:, [^)]*)?\)\.?$/.exec(cell);
      assert.ok(match, cell);
      return match[1];
    });
    assert.equal(notes[0], 'definicion', key);
    assert.equal(new Set(notes).size, notes.length, key);
    return {label, key, block, notes};
  });
  assert.equal(curriculum.length, 23);
  assert.equal(curriculum.reduce((count, {notes}) => count + notes.length, 0), 261);

  const {groups} = parseCSource(source);
  const publishedCurriculum = curriculum.filter(group => group.block < 'E' || algorithmGroups.includes(group.key));
  assert.deepEqual(groups.map(({key}) => key), publishedCurriculum.map(({key}) => key));
  for (const [index, declared] of publishedCurriculum.entries()) {
    const published = groups[index];
    assert.equal(published.label, declared.label);
    assert.deepEqual(published.children.map(({meta}) => meta.id),
      declared.notes.map(leaf => `lenguajes/c/${declared.key}/${leaf}`));
  }
  const group = groups.find(({key}) => key === 'punteros');
  const declared = curriculum.find(({key}) => key === group.key);
  const indirection = group.children.find(({meta}) => meta.id === 'lenguajes/c/punteros/indireccion');
  const example = indirection.body.examples[0];
  assert.equal(example.id, 'c/punteros/indireccion/modificar-entero');
  assert.equal(example.external, true);
  assert.equal(example.filename, 'main.c');
  assert.deepEqual(example.expected, {stdout: '7\n', stderr: '', status: 0});
  assert.ok(indirection.meta.keywords.includes('*'));
  assert.ok(indirection.body.related.includes('lenguajes/c/punteros/definicion'));

  const stage = await mkdtemp(join(tmpdir(), 'alldoc-c-notes-'));
  t.after(() => rm(stage, {recursive: true, force: true}));
  const options = {tool: 'c', component: 'C', parse: prepareCSource, outputRoot: pathToFileURL(stage + sep)};
  assert.equal(await emitCourse(options), 235);
  const folder = join(stage, 'docs/lenguajes/c/punteros');
  assert.deepEqual((await readdir(folder)).sort(), declared.notes.map(note => note + '.mdx').sort());
  for (const {children} of groups) {
    for (const {meta} of children) {
      const mdx = await readFile(join(stage, 'docs', meta.id + '.mdx'), 'utf8');
      assert.ok(mdx.includes(JSON.stringify(meta.id)), meta.id);
    }
  }
  const downloaded = await readFile(join(stage, 'static/practice/c/datos/medidas.bin'));
  assert.deepEqual([...downloaded], [0, 15, 1, 44]);
  const zip = await readFile(join(stage, 'static/practice/c/proyectos/compilacion-proyectos/make/probar-proyecto-con-make.zip'));
  assert.equal(zip.subarray(0, 2).toString(), 'PK');
  assert.equal(await emitCourse({...options, check: true}), 235);
});

test('el contrato de C rechaza claves, enlaces y recetas locales inválidas', () => {
  const start = source.indexOf('#### Modificar un entero a través de un puntero');
  const recipe = source.slice(start, source.indexOf('\n##', start) + 1);
  for (const [text, error] of [
    [source.replace('`definicion`', '`primera`'), /Clave de Definición inválida/],
    [source.replace('`punteros/indireccion`', '`punteros/ausente`'), /Enlace de C sin destino/],
    [source.replace(recipe, recipe + recipe), /Receta de C duplicada/],
    [source.replace('`main.c`', '`../main.c`'), /Receta C17 incompleta/],
    [source.replace('"status":0', '"status":"0"'), /Resultado esperado inválido/],
  ]) assert.throws(() => parseCSource(text), error);
});

test('las recetas locales conservan la entrada y los argumentos sin interpretarlos como comandos', () => {
  const recipe = '**Archivo** `main.c`';
  const sample = source.replace(recipe, recipe + '\n**Entrada** "a\\nb\\n"\n**Argumentos** ["dos palabras","$dato"]');
  const example = parseCSource(sample).groups[0].children[0].body.examples[0];
  assert.deepEqual({stdin: example.stdin, args: example.args}, {stdin: 'a\nb\n', args: ['dos palabras', '$dato']});
  for (const [from, to, error] of [
    ['"a\\nb\\n"', '0', /Entrada estándar inválida/],
    ['["dos palabras","$dato"]', '{"nombre":"dato"}', /Argumentos inválidos/],
    ['"$dato"', '"\\u0000"', /Argumentos inválidos/],
  ]) assert.throws(() => parseCSource(sample.replace(from, to)), error);
  assert.equal(parseCSource(sample.replace('"a\\nb\\n"', '""')).groups[0].children[0].body.examples[0].stdin, '');
});

test('los archivos de C declaran bytes reproducibles y rechazan rutas o resultados inválidos', () => {
  const course = parseCSource(source);
  const recipes = course.groups.find(({key}) => key === 'archivos')?.children.flatMap(({body}) => body.examples);
  const copy = recipes?.find(({id}) => id === 'c/archivos/fread-fwrite/copiar-medidas');
  assert.deepEqual(copy?.inputFiles, ['datos/medidas.bin']);
  assert.deepEqual(copy?.expectedFiles, {'copia.bin': [0, 15, 1, 44]});
  assert.deepEqual([...course.downloads['datos/medidas.bin']], [0, 15, 1, 44]);
  for (const [from, to, error] of [
    ['["datos/medidas.bin"]', '["datos/../medidas.bin"]', /Archivos de entrada inválidos/],
    ['["datos/medidas.bin"]', '["datos/ausente.bin"]', /Archivo de entrada de C sin datos/],
    ['["datos/medidas.bin"]', '["datos/medidas.bin","datos/medidas.bin"]', /Archivos de entrada inválidos/],
    ['"copia.bin":[0,15,1,44]', '"../copia.bin":[0,15,1,44]', /Archivos esperados inválidos/],
    ['"copia.bin":[0,15,1,44]', '"copia.bin":[256]', /Archivos esperados inválidos/],
    ['["m"]', '["biblioteca-externa"]', /Bibliotecas inválidas/],
  ]) {
    assert.ok(source.includes(from), from);
    assert.throws(() => parseCSource(source.replace(from, to)), error);
  }
});

const success = stdout => ({stdout, stderr: '', status: 0});
const failure = stderr => ({stdout: '', stderr, status: 1});
const inputVariants = {
  'c/cadenas/snprintf-sprintf/comprobar-truncamiento': [
    {args: ['Sol'], expected: success('Sol · 3 · completo\n')},
  ],
  'c/funciones/argc-argv/leer-argumento': [
    {args: [], expected: failure('Uso: programa NOMBRE\n')},
    {args: ['dos palabras'], expected: success('Nombre: dos palabras\n')},
  ],
  'c/entrada-estandar/stdin-eof/contar-bytes': [
    {stdin: '', expected: success('Bytes: 0\n')},
    {stdin: 'a\nb\n', expected: success('Bytes: 4\n')},
  ],
  'c/entrada-estandar/scanf/leer-cantidad-corta': [
    {stdin: 'abc\n', expected: failure('Se esperaba un entero corto\n')},
    {stdin: '', expected: failure('Entrada finalizada\n')},
  ],
  'c/entrada-estandar/fgets/leer-linea': [
    {stdin: '', expected: failure('Falta una línea\n')},
    {stdin: 'hola', expected: success('Línea: hola\n')},
  ],
  'c/entrada-estandar/strtol-strtoul/convertir-enteros': [
    {args: ['12x', '25'], expected: failure('Enteros inválidos\n')},
    {args: ['-12', '-1'], expected: failure('Enteros inválidos\n')},
    {args: ['9'.repeat(40), '25'], expected: failure('Enteros inválidos\n')},
    {args: ['-12', '9'.repeat(40)], expected: failure('Enteros inválidos\n')},
  ],
  'c/entrada-estandar/strtod/leer-medida': [
    {args: ['nan'], expected: failure('Medida inválida\n')},
    {args: ['1e99999'], expected: failure('Medida inválida\n')},
  ],
  'c/entrada-estandar/validacion/validar-unidades': [
    {stdin: '1\n', expected: success('Unidades: 1\n')},
    {stdin: '100\n', expected: success('Unidades: 100\n')},
    {stdin: '101\n', expected: failure('Unidades inválidas\n')},
    {stdin: '12x\n', expected: failure('Unidades inválidas\n')},
  ],
  'c/entrada-estandar/entrada-truncada/descartar-excedente': [
    {stdin: '1234567\nok\n', expected: success('Primera: 1234567\nSegunda: ok\n')},
    {stdin: '1234567', expected: success('Primera: 1234567\n')},
    {stdin: '123456789\nok\n', expected: success('Primera: demasiado larga\nSegunda: ok\n')},
  ],
  'c/memoria-dinamica/realloc/crecer-con-puntero-temporal': [
    {args: ['fallo'], expected: failure('Se conserva 7\n')},
  ],
  'c/memoria-dinamica/arrays-dinamicos/copiar-texto-dinamico': [
    {args: [''], expected: success('[] 1 bytes\n')},
    {args: [], expected: failure('Falta un texto\n')},
  ],
  'c/memoria-dinamica/errores-memoria/limpiar-tras-validar': [
    {args: ['error'], expected: failure('Valor inválido\n')},
  ],
  'c/archivos/definicion/contar-lineas-de-archivo': [
    {files: {'datos/palabras.txt': null}, expected: failure('No se pudo abrir palabras.txt\n')},
    {files: {'datos/palabras.txt': ''}, expected: success('Saltos: 0\n')},
  ],
  'c/archivos/fopen/crear-sin-sobrescribir': [
    {files: {'nuevo.txt': 'conservar\n'}, expected: failure('No se pudo crear nuevo.txt\n'),
      expectedFiles: {'nuevo.txt': 'conservar\n'}},
  ],
  'c/archivos/fread-fwrite/copiar-medidas': [
    {files: {'datos/medidas.bin': [0, 15, 1]}, expected: failure('Se requieren cuatro bytes\n'), expectedFiles: {'copia.bin': null}},
    {files: {'datos/medidas.bin': [0, 15, 1, 44, 0]}, expected: failure('Se requieren cuatro bytes\n'), expectedFiles: {'copia.bin': null}},
    {files: {'copia.bin': [7]}, expected: failure('Destino inaccesible\n'), expectedFiles: {'copia.bin': [7]}},
  ],
  'c/archivos/remove-rename/renombrar-y-limpiar': [
    {files: {'c-renombrado.txt': 'conservar\n'}, expected: failure('Destino inaccesible\n'),
      expectedFiles: {'c-temporal.txt': null, 'c-renombrado.txt': 'conservar\n'}},
  ],
  'c/biblioteca-estandar/errno-perror/detectar-entero-fuera-de-rango': [
    {args: ['detalle'], expected: {...success('ERANGE confirmado\n'), stderr: /^strtol: .+\n$/}},
  ],
  'c/biblioteca-estandar/qsort/ordenar-inventario': [
    {args: ['vacio'], expected: success('Sin productos\n')},
  ],
  'c/algoritmos/busqueda-lineal/buscar-primera-coincidencia': [
    {args: ['ausente'], expected: success('Sin coincidencias\n')},
    {args: ['vacio'], expected: success('Sin coincidencias\n')},
  ],
  'c/algoritmos/busqueda-binaria/buscar-primer-duplicado': [
    {args: ['ausente'], expected: success('Sin coincidencias\n')},
    {args: ['vacio'], expected: success('Sin coincidencias\n')},
  ],
};
const optimized = new Set([
  'c/punteros/indireccion/modificar-entero',
  'c/punteros/restrict/sumar-buffers',
  'c/arrays/aritmetica-punteros/distancia-en-array',
  'c/cadenas/strcpy-strncpy/copiar-con-limite',
  'c/cadenas/memmove/mover-dentro-del-buffer',
  'c/memoria-dinamica/realloc/crecer-con-puntero-temporal',
  'c/biblioteca-estandar/qsort/ordenar-inventario',
  'c/algoritmos/mergesort/mezclar-mitades',
  'c/algoritmos/quicksort/particionar-y-ordenar',
]);

const bounded = {
  encoding: 'utf8',
  timeout: 5_000,
  env: cLocale,
};

async function checkExecution(directory, output, example, downloads, variant = {}, env = cLocale) {
  const cwd = await mkdtemp(join(directory, 'run-'));
  try {
    const files = {...Object.fromEntries((example.inputFiles ?? []).map(path => [path, downloads[path]])), ...variant.files};
    for (const [path, bytes] of Object.entries(files)) {
      if (bytes === null) continue;
      const destination = join(cwd, path);
      await mkdir(dirname(destination), {recursive: true});
      await writeFile(destination, Buffer.from(bytes));
    }
    const args = variant.args ?? example.args ?? [];
    const expected = variant.expected ?? example.expected;
    const label = example.id + ' ' + JSON.stringify(variant);
    const {stdout, stderr, status, signal, error} = spawnSync(output, args, {
      ...bounded, env, cwd, input: variant.stdin ?? example.stdin ?? '',
    });
    assert.equal(error, undefined, label);
    assert.equal(signal, null, label + '\n' + stderr);
    assert.equal(status, expected.status, label + '\n' + stderr);
    assert.equal(stdout, expected.stdout, label);
    if (expected.stderr instanceof RegExp) assert.match(stderr, expected.stderr, label);
    else assert.equal(stderr, expected.stderr, label);
    for (const [path, bytes] of Object.entries(variant.expectedFiles ?? example.expectedFiles ?? {})) {
      const file = join(cwd, path);
      if (bytes === null) await assert.rejects(readFile(file), {code: 'ENOENT'}, label + ' ' + path);
      else assert.deepEqual(await readFile(file), Buffer.from(bytes), label + ' ' + path);
    }
  } finally {
    await rm(cwd, {recursive: true, force: true});
  }
}

function nativeCompilers() {
  const compilers = new Map();
  for (const command of new Set([process.env.CC, 'clang', 'gcc', 'cc'].filter(Boolean))) {
    const probe = spawnSync(command, ['--version'], bounded);
    if (probe.status === 0 && !compilers.has(probe.stdout)) compilers.set(probe.stdout, command);
  }
  return compilers;
}

test('C separa diagnóstico de compilación y salida, y exige una ubicación verificable', () => {
  const fixture = source.replace('**Tipo de resultado** `salida`', '**Tipo de resultado** `diagnostico`')
    .replace(/\*\*Resultado esperado\*\* [^\n]+/, '**Resultado esperado** {"line":3,"fragment":"no_declarada"}');
  const example = parseCSource(fixture).groups[0].children[0].body.examples[0];
  assert.equal(example.resultKind, 'diagnostico');
  assert.equal(example.resultLabel, 'Ver diagnóstico esperado');
  assert.deepEqual(example.expected, {line: 3, fragment: 'no_declarada'});
  assert.throws(() => parseCSource(fixture.replace('"line":3', '"line":0')), /Diagnóstico esperado inválido/);
  assert.throws(() => parseCSource(fixture.replace('"no_declarada"', '""')), /Diagnóstico esperado inválido/);
});

async function checkNativeRecipes(t, cases, downloads) {
  const compilers = nativeCompilers();
  if (!compilers.size) {t.skip('Requiere un compilador con soporte C17'); return;}
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-c-native-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  assert.ok(cases.every(example => !/\bgets\s*\(/.test(example.code)));
  for (const [version, compiler] of compilers) {
    t.diagnostic(version.split('\n', 1)[0]);
    const hasUchar = spawnSync(compiler, [...strictFlags, '-fsyntax-only', '-x', 'c', '-'], {
      ...bounded, input: '#include <uchar.h>\nint main(void) { return 0; }\n',
    }).status === 0;
    for (const example of cases) {
      const {id, filename, code, resultKind, expected, libraries} = example;
      const output = join(directory, 'programa');
      await writeFile(join(directory, filename), code + '\n');
      const diagnostics = resultKind === 'diagnostico';
      const args = diagnostics ? [...strictFlags, '-fsyntax-only', filename]
        : [...strictFlags, filename, ...(libraries ?? []).map(lib => '-l' + lib), '-o', output];
      const compiled = spawnSync(compiler, args, {
        ...bounded, cwd: directory, timeout: 10_000,
      });
      assert.equal(compiled.error, undefined, id);
      assert.equal(compiled.signal, null, id);
      if (diagnostics) {
        assert.ok(compiled.status > 0, id);
        const errors = compiled.stderr.split('\n').filter(line => line.includes('error:'));
        assert.ok(errors.some(line => line.startsWith(`${filename}:${expected.line}:`) && line.includes(expected.fragment)),
          id + '\n' + compiled.stderr);
        continue;
      }
      assert.equal(compiled.status, 0, id + '\n' + compiled.stderr);
      assert.equal(compiled.stderr, '', id);
      await checkExecution(directory, output, example, downloads);
      for (const run of inputVariants[id] ?? []) await checkExecution(directory, output, example, downloads, run);
      if (hasUchar && id === 'c/biblioteca-estandar/texto-localizacion/convertir-caracter-en-locale-c') {
        const unicode = spawnSync(compiler, ['-DCON_UCHAR', ...args], {...bounded, cwd: directory, timeout: 10_000});
        assert.equal(unicode.status, 0, id + '\n' + unicode.stderr);
        assert.equal(unicode.stderr, '', id);
        await checkExecution(directory, output, example, downloads);
      }
      if (optimized.has(id)) {
        const faster = spawnSync(compiler, ['-O2', ...args], {cwd: directory, encoding: 'utf8', timeout: 10_000});
        assert.equal(faster.status, 0, id + '\n' + faster.stderr);
        assert.equal(faster.stderr, '', id);
        await checkExecution(directory, output, example, downloads);
      }
    }
  }
}

test('las recetas C17 de los bloques A a C producen la salida o el diagnóstico declarado', async t => {
  const {groups, downloads} = parseCSource(source);
  const native = groups.slice(0, 15).flatMap(group => group.children.flatMap(({body}) => body.examples));
  assert.equal(native.length, 181);
  const ids = new Set([...native, ...algorithmRecipes(groups)].map(({id}) => id));
  for (const id of [...Object.keys(inputVariants), ...optimized]) assert.ok(ids.has(id), id);
  assert.deepEqual(native.filter(example => example.resultKind === 'diagnostico').map(({id}) => id), [
    'c/introduccion/identificadores/detectar-identificador-no-declarado',
    'c/variables-constantes/const/rechazar-asignacion-a-const',
  ]);
  const indirection = native.find(({id}) => id === 'c/punteros/indireccion/modificar-entero');
  const modified = indirection.code.replace('*p += 3;', '*p += 5;');
  assert.notEqual(modified, indirection.code);
  await checkNativeRecipes(t, [...native, {...indirection, code: modified, expected: {...indirection.expected, stdout: '9\n'}}], downloads);
});

test('las 24 recetas de algoritmos y estructuras cubren repetidos, ausencias y capacidad', async t => {
  const {groups, downloads} = parseCSource(source);
  const examples = algorithmRecipes(groups);
  assert.equal(examples.length, 24);
  assert.ok(examples.every(example => example.resultKind === 'salida' && !example.sourceFiles));
  await checkNativeRecipes(t, examples, downloads);
});

test('C17 comprueba memoria, archivos y estructuras con ASan y UBSan cuando están disponibles', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-c-sanitizers-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const program = join(directory, 'main.c');
  const output = join(directory, 'programa');
  const sanitizerFlags = ['-fsanitize=address,undefined', '-fno-sanitize-recover=all', '-g', '-fno-omit-frame-pointer'];
  const env = {...cLocale, ASAN_OPTIONS: process.platform === 'darwin' ? 'detect_leaks=0' : 'detect_leaks=1'};
  const compile = compiler => spawnSync(compiler, [...strictFlags, ...sanitizerFlags, program, '-o', output], {...bounded, timeout: 10_000});
  await writeFile(program, 'int main(void) { return 0; }\n');
  let available;
  for (const [version, compiler] of nativeCompilers()) {
    if (compile(compiler).status === 0 && spawnSync(output, [], {...bounded, env}).status === 0) {
      available = compiler;
      t.diagnostic(version.split('\n', 1)[0]);
      break;
    }
  }
  if (!available) {t.skip('Ningún compilador pudo iniciar ASan y UBSan'); return;}

  const selected = [
    'c/tipos-agregados/tipos-incompletos/reservar-lote-flexible',
    'c/memoria-dinamica/realloc/crecer-con-puntero-temporal',
    'c/memoria-dinamica/matrices-dinamicas/sumar-matriz-contigua',
    'c/memoria-dinamica/errores-memoria/limpiar-tras-validar',
    'c/archivos/fread-fwrite/copiar-medidas',
    'c/biblioteca-estandar/qsort/ordenar-inventario',
  ];
  const {groups, downloads} = parseCSource(source);
  const algorithms = algorithmRecipes(groups);
  assert.equal(algorithms.length, 24);
  selected.push(...algorithms.map(({id}) => id));
  const examples = groups.flatMap(group => group.children.flatMap(({body}) => body.examples));
  for (const id of selected) {
    const example = examples.find(recipe => recipe.id === id);
    assert.ok(example, id);
    await writeFile(program, example.code + '\n');
    const compiled = compile(available);
    assert.equal(compiled.status, 0, id + '\n' + compiled.stderr);
    for (const run of [{}, ...(inputVariants[id] ?? [])]) {
      await checkExecution(directory, output, example, downloads, run, env);
    }
  }
});
