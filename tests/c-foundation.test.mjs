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

test('C genera las 68 fichas del bloque A y conserva la muestra de Punteros', async t => {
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
  const blockA = curriculum.filter(group => group.block === 'A');
  assert.deepEqual(groups.map(({key}) => key), [...blockA.map(({key}) => key), 'punteros']);
  for (const [index, declared] of blockA.entries()) {
    const published = groups[index];
    assert.equal(published.label, declared.label);
    assert.deepEqual(published.children.map(({meta}) => meta.id),
      declared.notes.map(leaf => `lenguajes/c/${declared.key}/${leaf}`));
  }
  const group = groups.at(-1);
  const declared = curriculum.find(({key}) => key === group.key);
  assert.equal(group.label, declared.label);
  assert.deepEqual(group.children.map(({meta}) => meta.id), ['definicion', 'indireccion'].map(leaf => `lenguajes/c/punteros/${leaf}`));
  assert.ok(group.children.every(({meta}) => declared.notes.includes(meta.id.split('/').at(-1))));
  const example = group.children[1].body.examples[0];
  assert.equal(example.id, 'c/punteros/indireccion/modificar-entero');
  assert.equal(example.external, true);
  assert.equal(example.filename, 'main.c');
  assert.deepEqual(example.expected, {stdout: '7\n', stderr: '', status: 0});
  assert.ok(group.children[1].meta.keywords.includes('*'));
  assert.deepEqual(group.children[1].body.related, ['lenguajes/c/punteros/definicion']);

  const stage = await mkdtemp(join(tmpdir(), 'alldoc-c-notes-'));
  t.after(() => rm(stage, {recursive: true, force: true}));
  const options = {tool: 'c', component: 'C', parse: parseCSource, outputRoot: pathToFileURL(stage + sep)};
  assert.equal(await emitCourse(options), 70);
  const folder = join(stage, 'docs/lenguajes/c/punteros');
  assert.deepEqual((await readdir(folder)).sort(), ['definicion.mdx', 'indireccion.mdx']);
  for (const {children} of groups) {
    for (const {meta} of children) {
      const mdx = await readFile(join(stage, 'docs', meta.id + '.mdx'), 'utf8');
      assert.ok(mdx.includes(JSON.stringify(meta.id)), meta.id);
    }
  }
  assert.equal(await emitCourse({...options, check: true}), 70);
});

test('el contrato de C rechaza claves, enlaces y recetas locales inválidas', () => {
  const recipe = source.slice(source.indexOf('#### Modificar'), source.indexOf('## Fuentes'));
  for (const [text, error] of [
    [source.replace('`definicion`', '`primera`'), /Clave de Definición inválida/],
    [source.replace('`punteros/indireccion`', '`punteros/ausente`'), /Enlace de C sin destino/],
    [source.replace('## Fuentes', recipe + '## Fuentes'), /Receta de C duplicada/],
    [source.replace('`main.c`', '`../main.c`'), /Receta C17 incompleta/],
    [source.replace('"status":0', '"status":"0"'), /Resultado esperado inválido/],
  ]) assert.throws(() => parseCSource(text), error);
});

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
  assert.ok(native.length >= 70);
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
    for (const [index, {id, filename, code, resultKind, expected}] of cases.entries()) {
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
      const {stdout, stderr, status, signal} = spawnSync(output, [], {cwd: directory, encoding: 'utf8', timeout: 5_000});
      assert.deepEqual({stdout, stderr, status, signal}, {...expected, signal: null}, id);
    }
  }
});
