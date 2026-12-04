import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {parseCppSource, prepareCppSource} from '../scripts/lib/cpp-notes.mjs';
import {emitCourse} from '../scripts/lib/course-notes.mjs';

const source = await readFile(new URL('../specs/cpp.md', import.meta.url), 'utf8');
const flags = ['-std=c++20', '-Wall', '-Wextra', '-Wpedantic', '-pedantic-errors'];

test('el árbol del SDD declara 30 grupos y 301 rutas, con Definición al inicio y dependencias previas', async () => {
  const markdown = await readFile(new URL('../specs/cpp-sdd.md', import.meta.url), 'utf8');
  const table = markdown.split('## 2. Temario y dependencias')[1].split('### Retos')[0];
  const rows = [...table.matchAll(/^\| (.+?) \[`([a-z0-9-]+)`\] \| (B[1-5]) \| ([^|]+) \| (.+) \|$/gm)];
  assert.equal(rows.length, 30);
  const groups = new Map();
  const totals = new Map();
  for (const [, , key, block, requirements, children] of rows) {
    assert.equal(groups.has(key), false, key);
    const dependencies = [...requirements.matchAll(/`([a-z0-9-]+)`/g)].map(match => match[1]);
    assert.ok(dependencies.every(item => groups.has(item)), key);
    const notes = [...children.matchAll(/\[`([a-z0-9-]+)`\]/g)].map(match => match[1]);
    assert.equal(notes[0], 'definicion', key);
    assert.equal(new Set(notes).size, notes.length, key);
    groups.set(key, notes.map(note => `lenguajes/cpp/${key}/${note}`));
    totals.set(block, (totals.get(block) ?? 0) + notes.length);
  }
  assert.deepEqual([...totals.values()], [66, 103, 90, 35, 7]);
  for (const {key, children} of parseCppSource(source).groups) {
    const planned = groups.get(key);
    assert.ok(planned, key);
    const ids = children.map(({meta}) => meta.id);
    assert.deepEqual(planned.filter(id => ids.includes(id)), ids, key);
  }
});

test('el generador coteja las fichas de C++ y conserva clave, archivo, resultado y símbolos', async () => {
  assert.equal(await emitCourse({tool: 'cpp', component: 'Cpp', parse: prepareCppSource, check: true}), 2);
  const [group] = parseCppSource(source).groups;
  const {body, meta} = group.children[1];
  const [recipe] = body.examples;
  assert.equal(group.children[0].meta.label, 'Definición');
  assert.equal(meta.id, 'lenguajes/cpp/funciones/referencias');
  assert.ok(meta.keywords.includes('T&'));
  assert.deepEqual(body.related, ['lenguajes/cpp/funciones/definicion']);
  assert.equal(recipe.id, 'cpp/funciones/referencias/modificar-valor');
  assert.equal(recipe.filename, 'main.cpp');
  assert.equal(recipe.profile, 'cpp20-hosted');
  assert.equal(recipe.external, true);
  assert.deepEqual(recipe.expected, {stdout: '5\n', stderr: '', status: 0});
});

test('el contrato de C++ rechaza fichas, recetas o resultados inválidos', () => {
  const recipe = source.slice(source.indexOf('#### Modificar el valor original'), source.indexOf('## Fuentes'));
  for (const [markdown, pattern] of [
    [source.replace('### Definición', '### Otro tema'), /Falta Definición inicial/],
    [source.replace('**Clave** `definicion`', '**Clave** `otra`'), /Clave de Definición inválida/],
    [source.replace('**Clave** `referencias`', '**Clave** `definicion`'), /Ficha duplicada/],
    [source.replace(recipe, recipe + recipe), /Receta de C\+\+ duplicada/],
    [source.replace('`main.cpp`', '`../main.cpp`'), /Receta de C\+\+ incompleta/],
    [source.replace('`cpp20-hosted`', '`c17-hosted`'), /Receta de C\+\+ incompleta/],
    [source.replace('"status":0', '"status":"0"'), /Resultado esperado inválido/],
  ]) assert.throws(() => parseCppSource(markdown), pattern);
});

test('C++20 nativo ejecuta ambos ejemplos, comprueba la edición y rechaza un literal para int&', {
  skip: process.platform === 'win32' ? 'Recorrido para GCC y Clang con terminal POSIX' : false,
}, async t => {
  const recipes = parseCppSource(source).groups[0].children.flatMap(({body}) => body.examples);
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-cpp-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const run = (command, args) => spawnSync(command, args, {cwd: directory, encoding: 'utf8', timeout: 15_000,
    env: {...process.env, LC_ALL: 'C'}});
  for (const compiler of new Set([process.env.CXX ?? 'c++', 'clang++'])) {
    const version = run(compiler, ['--version']);
    assert.equal(version.status, 0, version.error?.message || version.stderr);
    t.diagnostic(version.stdout.split('\n')[0]);
    async function compileAndRun(recipe, code = recipe.code, expected = recipe.expected) {
      assert.ok(recipe.commands.includes('-std=c++20'));
      await writeFile(join(directory, recipe.filename), code + '\n');
      const compilation = run(compiler, [...flags, recipe.filename, '-o', 'ejemplo']);
      assert.equal(compilation.status, 0, compilation.error?.message || compilation.stderr);
      assert.equal(compilation.stderr, '');
      const {stdout, stderr, status} = run('./ejemplo', []);
      assert.deepEqual({stdout, stderr, status}, expected, recipe.id);
    }
    for (const recipe of recipes) await compileAndRun(recipe);
    const reference = recipes.find(({id}) => id === 'cpp/funciones/referencias/modificar-valor');
    await compileAndRun(reference, reference.code.replace('cantidad{4}', 'cantidad{9}'), {...reference.expected, stdout: '10\n'});
    await writeFile(join(directory, reference.filename), reference.code.replace('incrementar(cantidad);', 'incrementar(4);') + '\n');
    const rejected = run(compiler, [...flags, '-fsyntax-only', reference.filename]);
    assert.equal(rejected.status, 1, rejected.error?.message || rejected.stderr);
    assert.match(rejected.stderr, /incrementar/);
  }
});
