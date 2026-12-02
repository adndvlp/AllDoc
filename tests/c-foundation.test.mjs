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

test('C fija el árbol y genera las dos fichas de la primera muestra con identidades canónicas', async t => {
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
  assert.deepEqual(groups.map(({key}) => key), ['punteros']);
  const [group] = groups;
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
  assert.equal(await emitCourse(options), 2);
  const folder = join(stage, 'docs/lenguajes/c/punteros');
  assert.deepEqual((await readdir(folder)).sort(), ['definicion.mdx', 'indireccion.mdx']);
  for (const {meta} of group.children) {
    const mdx = await readFile(join(stage, 'docs', meta.id + '.mdx'), 'utf8');
    assert.ok(mdx.includes(JSON.stringify(meta.id)), meta.id);
  }
  assert.equal(await emitCourse({...options, check: true}), 2);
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

test('el C17 original y editado producen la salida declarada en un compilador nativo', async t => {
  const compilers = new Map();
  for (const command of ['clang', 'gcc', 'cc']) {
    const probe = spawnSync(command, ['--version'], {encoding: 'utf8', timeout: 5_000});
    if (probe.status === 0 && !compilers.has(probe.stdout)) compilers.set(probe.stdout, command);
  }
  if (!compilers.size) {t.skip('Requiere un compilador con soporte C17'); return;}
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-c-native-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const native = parseCSource(source).groups[0].children.flatMap(({body}) => body.examples);
  const modified = native[1].code.replace('*p += 3;', '*p += 5;');
  assert.notEqual(modified, native[1].code);
  const cases = [...native, {...native[1], code: modified, expected: {...native[1].expected, stdout: '9\n'}}];
  for (const [version, compiler] of compilers) {
    t.diagnostic(version.split('\n', 1)[0]);
    for (const [index, {filename, code, expected}] of cases.entries()) {
      const output = join(directory, compiler + '-' + index);
      await writeFile(join(directory, filename), code + '\n');
      const compiled = spawnSync(compiler, ['-std=c17', '-Wall', '-Wextra', '-Wpedantic', '-pedantic-errors', filename, '-o', output],
        {cwd: directory, encoding: 'utf8', timeout: 10_000});
      assert.equal(compiled.status, 0, compiled.error?.message ?? compiled.stderr);
      assert.equal(compiled.stderr, '');
      const {stdout, stderr, status, signal} = spawnSync(output, [], {cwd: directory, encoding: 'utf8', timeout: 5_000});
      assert.deepEqual({stdout, stderr, status, signal}, {...expected, signal: null});
    }
  }
});
