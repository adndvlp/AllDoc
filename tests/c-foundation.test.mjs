import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, sep} from 'node:path';
import {test} from 'node:test';
import {pathToFileURL} from 'node:url';
import {parseCSource} from '../scripts/lib/c-notes.mjs';
import {emitCourse} from '../scripts/lib/course-notes.mjs';

const sdd = await readFile(new URL('../specs/c-sdd.md', import.meta.url), 'utf8');
const source = await readFile(new URL('../specs/c.md', import.meta.url), 'utf8');

test('C genera las 128 fichas de los bloques A y B en el orden del temario', async t => {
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
  const publishedCurriculum = curriculum.filter(group => ['A', 'B'].includes(group.block));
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
  const options = {tool: 'c', component: 'C', parse: parseCSource, outputRoot: pathToFileURL(stage + sep)};
  assert.equal(await emitCourse(options), 128);
  const folder = join(stage, 'docs/lenguajes/c/punteros');
  assert.deepEqual((await readdir(folder)).sort(), declared.notes.map(note => note + '.mdx').sort());
  for (const {children} of groups) {
    for (const {meta} of children) {
      const mdx = await readFile(join(stage, 'docs', meta.id + '.mdx'), 'utf8');
      assert.ok(mdx.includes(JSON.stringify(meta.id)), meta.id);
    }
  }
  assert.equal(await emitCourse({...options, check: true}), 128);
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
};
const optimized = new Set([
  'c/punteros/indireccion/modificar-entero',
  'c/punteros/restrict/sumar-buffers',
  'c/arrays/aritmetica-punteros/distancia-en-array',
  'c/cadenas/strcpy-strncpy/copiar-con-limite',
  'c/cadenas/memmove/mover-dentro-del-buffer',
]);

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

test('las recetas C17 publicadas producen la salida o el diagnóstico declarado', async t => {
  const compilers = new Map();
  for (const command of new Set([process.env.CC, 'clang', 'gcc', 'cc'].filter(Boolean))) {
    const probe = spawnSync(command, ['--version'], {encoding: 'utf8', timeout: 5_000});
    if (probe.status === 0 && !compilers.has(probe.stdout)) compilers.set(probe.stdout, command);
  }
  if (!compilers.size) {t.skip('Requiere un compilador con soporte C17'); return;}
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-c-native-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const native = parseCSource(source).groups.flatMap(group => group.children.flatMap(({body}) => body.examples));
  assert.ok(native.length >= 130);
  assert.ok(native.every(example => !/\bgets\s*\(/.test(example.code)));
  for (const id of [...Object.keys(inputVariants), ...optimized]) assert.ok(native.some(example => example.id === id), id);
  assert.deepEqual(native.filter(example => example.resultKind === 'diagnostico').map(({id}) => id), [
    'c/introduccion/identificadores/detectar-identificador-no-declarado',
    'c/variables-constantes/const/rechazar-asignacion-a-const',
  ]);
  const indirection = native.find(({id}) => id === 'c/punteros/indireccion/modificar-entero');
  const modified = indirection.code.replace('*p += 3;', '*p += 5;');
  assert.notEqual(modified, indirection.code);
  const cases = [...native, {...indirection, code: modified, expected: {...indirection.expected, stdout: '9\n'}}];
  for (const [version, compiler] of compilers) {
    t.diagnostic(version.split('\n', 1)[0]);
    for (const [index, {id, filename, code, resultKind, expected, stdin, args: programArgs}] of cases.entries()) {
      const output = join(directory, 'programa-' + index);
      await writeFile(join(directory, filename), code + '\n');
      const flags = ['-std=c17', '-Wall', '-Wextra', '-Wpedantic', '-pedantic-errors'];
      const diagnostics = resultKind === 'diagnostico';
      const args = diagnostics ? [...flags, '-fsyntax-only', filename] : [...flags, filename, '-o', output];
      const compiled = spawnSync(compiler, args, {
        cwd: directory, encoding: 'utf8', timeout: 10_000, env: {...process.env, LC_ALL: 'C'},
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
      function checkExecution(input, args, result) {
        const {stdout, stderr, status, signal, error} = spawnSync(output, args ?? [], {
          cwd: directory, input: input ?? '', encoding: 'utf8', timeout: 5_000,
        });
        assert.equal(error, undefined, id);
        assert.deepEqual({stdout, stderr, status, signal}, {...result, signal: null}, id + ' ' + JSON.stringify({input, args}));
      }
      checkExecution(stdin, programArgs, expected);
      for (const run of inputVariants[id] ?? []) checkExecution(run.stdin ?? stdin, run.args ?? programArgs, run.expected);
      if (optimized.has(id) && code !== modified) {
        const faster = spawnSync(compiler, ['-O2', ...args], {cwd: directory, encoding: 'utf8', timeout: 10_000});
        assert.equal(faster.status, 0, id + '\n' + faster.stderr);
        assert.equal(faster.stderr, '', id);
        checkExecution(stdin, programArgs, expected);
      }
    }
  }
});
