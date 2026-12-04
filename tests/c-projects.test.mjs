import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, symlink, utimes, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import JSZip from 'jszip';
import {parseCSource, prepareCSource} from '../scripts/lib/c-notes.mjs';

const source = await readFile(new URL('../specs/c.md', import.meta.url), 'utf8');
const projectGroups = ['preprocesador', 'compilacion-proyectos', 'depuracion'];
const {groups} = parseCSource(source);
const examples = groups.filter(({key}) => projectGroups.includes(key))
  .flatMap(group => group.children.flatMap(({body}) => body.examples));
const make = examples.find(({id}) => id === 'c/compilacion-proyectos/make/probar-proyecto-con-make');
const practical = groups.find(({key}) => key === 'proyectos-practicos')?.children.flatMap(({body}) => body.examples) ?? [];

test('las recetas de proyecto conservan cabecera, segunda unidad y Makefile', () => {
  assert.ok(make, 'Falta la receta de Make');
  assert.deepEqual(make.sourceFiles.map(({path}) => path), ['subtotal.h', 'subtotal.c', 'Makefile']);
  assert.ok(make.sourceFiles[2].code.includes('\t$(CC)'));
  assert.match(make.commands, /make -s test/);
  assert.match(make.archive, /\.zip$/);
  for (const path of ['../dano.h', 'main.c', '/ajustes.h', 'archivos/../ajustes.h']) {
    assert.throws(() => parseCSource(source.replace('c ajustes.h', 'c ' + path)), /Archivo de proyecto inválido/);
  }
});

test('el contrato separa enlace, advertencia y diagnóstico de ejecución de C', () => {
  for (const [id, phase, fragment] of [
    ['c/depuracion/errores-enlace/simbolo-ausente', 'enlace', 'subtotal'],
    ['c/depuracion/advertencias/variable-sin-uso', 'advertencia', 'sin_usar'],
    ['c/depuracion/sanitizers/detectar-desborde-heap', 'ejecucion', 'heap-buffer-overflow'],
    ['c/depuracion/sanitizers/detectar-desborde-int', 'ejecucion', 'signed integer overflow'],
  ]) {
    assert.deepEqual(examples.find(item => item.id === id)?.expected, {phase, fragment}, id);
  }
  assert.throws(() => parseCSource(source.replace('"phase":"enlace"', '"phase":"otra"')), /Diagnóstico esperado inválido/);
});

test('el ZIP de Make comparte byte por byte los archivos mostrados en la ficha', async () => {
  const {downloads} = await prepareCSource(source);
  const archive = await JSZip.loadAsync(downloads[make.archive]);
  const folder = 'probar-proyecto-con-make/';
  const expected = [{path: make.filename, code: make.code}, ...make.sourceFiles];
  assert.deepEqual(Object.keys(archive.files).sort(), expected.map(({path}) => folder + path).sort());
  for (const {path, code} of expected) assert.equal(await archive.file(folder + path).async('string'), code + '\n');
});

const cc = process.env.CC ?? 'cc';
const cxx = process.env.CXX ?? 'c++';
const bounded = {encoding: 'utf8', timeout: 12_000, maxBuffer: 512 * 1024};
const run = (cmd, args, cwd, env = process.env) => spawnSync(cmd, args, {...bounded, cwd, env});
const shell = (text, cwd, env) => run('bash', ['--noprofile', '--norc', '-e', '-c', text], cwd, env);
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function workspace(t) {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-c-projects-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const bin = join(directory, 'bin');
  await mkdir(bin);
  const useSystemPath = '#!/bin/sh\nexport PATH="$ALLDOC_SYSTEM_PATH"\n';
  await writeFile(join(bin, 'cc'), useSystemPath + 'exec "$ALLDOC_CC" "$@"\n', {mode: 0o700});
  await writeFile(join(bin, 'c++'), useSystemPath + 'exec "$ALLDOC_CXX" "$@"\n', {mode: 0o700});
  const env = {...process.env, LC_ALL: 'C', ALLDOC_CC: cc, ALLDOC_CXX: cxx,
    PATH: bin + ':' + process.env.PATH, ALLDOC_SYSTEM_PATH: process.env.PATH,
    ASAN_OPTIONS: 'detect_leaks=0', UBSAN_OPTIONS: 'halt_on_error=1'};
  return {directory, env};
}

async function writeRecipe(directory, example) {
  for (const {path, code} of [{path: example.filename, code: example.code}, ...(example.sourceFiles ?? [])]) {
    const destination = join(directory, path);
    await mkdir(dirname(destination), {recursive: true});
    await writeFile(destination, code + '\n');
  }
}

async function sanitizerAvailable(cwd, env, name) {
  await writeFile(join(cwd, 'probe.c'), 'int main(void) { return 0; }\n');
  const compiled = run('cc', ['-fsanitize=' + name, 'probe.c', '-o', 'sanity'], cwd, env);
  return compiled.status === 0 && run('./sanity', [], cwd, env).status === 0;
}

function checkResult(example, result) {
  const {expected, id} = example;
  const detail = id + '\n' + result.stderr;
  assert.equal(result.error, undefined, detail);
  assert.equal(result.signal, null, detail);
  if (example.resultKind === 'salida') {
    assert.deepEqual({stdout: result.stdout, stderr: result.stderr, status: result.status}, expected, detail);
  } else {
    if (expected.phase === 'advertencia') assert.equal(result.status, 0, detail);
    else assert.ok(result.status > 0, detail);
    assert.equal(result.stdout, '', detail);
    const fragment = escapeRegex(expected.fragment);
    const matcher = expected.line ? new RegExp('^' + escapeRegex(example.filename) + ':' + expected.line + ':[^\\n]*error:[^\\n]*' + fragment, 'm')
      : expected.phase === 'advertencia' ? new RegExp('warning:[^\\n]*' + fragment) : new RegExp(fragment);
    assert.match(result.stderr, matcher, detail);
  }
}

test('las 34 recetas nuevas ejecutan sus comandos publicados en carpetas separadas', async t => {
  assert.equal(examples.length, 34);
  const {directory, env} = await workspace(t);
  const compiler = run('cc', ['--version'], directory, env);
  if (compiler.status !== 0 && !process.env.CI) {t.skip('Requiere un compilador C17'); return;}
  assert.equal(compiler.status, 0, compiler.stderr);
  t.diagnostic(compiler.stdout.split('\n')[0]);
  const supportsAddress = await sanitizerAvailable(directory, env, 'address');
  const supportsUndefined = await sanitizerAvailable(directory, env, 'undefined');
  for (const [index, example] of examples.entries()) {
    const cwd = join(directory, String(index));
    await writeRecipe(cwd, example);
    const unavailable = (example.commands.includes('-fsanitize=address') && !supportsAddress)
      || (example.commands.includes('-fsanitize=undefined') && !supportsUndefined);
    if (unavailable && !process.env.CI) {
      t.diagnostic('Runtime de sanitizador ausente: ' + example.id);
      continue;
    }
    const result = shell(example.commands, cwd, env);
    checkResult(example, result);
    if (example.expected.phase === 'enlace') assert.ok((await readFile(join(cwd, 'main.o'))).length > 0);
    if (example.expected.phase === 'ejecucion') assert.ok((await readFile(join(cwd, 'programa'))).length > 0);
    if (example.id.endsWith('/conservar-intermedios')) {
      const preprocessed = await readFile(join(cwd, 'main.i'), 'utf8');
      assert.match(preprocessed, /return 0;/);
      assert.equal(/^\s*#\s*\d+\s+"/m.test(preprocessed), false, 'main.i conserva marcadores de línea');
      for (const name of ['main.s', 'main.o']) assert.ok((await readFile(join(cwd, name))).length > 0);
    }
  }
});

test('Make recompila las dos unidades cuando cambia la cabecera compartida', async t => {
  const {directory, env} = await workspace(t);
  await writeRecipe(directory, make);
  checkResult(make, shell(make.commands, directory, env));
  const query = () => run('make', ['-q', 'programa'], directory, env);
  assert.equal(query().status, 0);
  const older = new Date('2000-01-01T00:00:00Z');
  const objectTime = new Date('2000-01-02T00:00:00Z');
  for (const file of ['main.c', 'subtotal.c']) await utimes(join(directory, file), older, older);
  for (const file of ['main.o', 'subtotal.o']) await utimes(join(directory, file), objectTime, objectTime);
  assert.equal(query().status, 1);
  const rebuilt = run('make', ['test'], directory, env);
  assert.equal(rebuilt.status, 0, rebuilt.stderr);
  assert.match(rebuilt.stdout, /-c main\.c/);
  assert.match(rebuilt.stdout, /-c subtotal\.c/);
  assert.match(rebuilt.stdout, /Subtotal: 24/);
  assert.equal(query().status, 0);
});

test('el ZIP de inventario es autocontenido, ordena los datos y preserva la salida ante entradas inválidas', async t => {
  const recipe = practical.find(({id}) => id.endsWith('/inventario'));
  assert.ok(recipe, 'Falta el proyecto de inventario');
  const conflict = source.replace('"datos/medidas.bin":', '"include/inventario.h": "Conflicto",\n  "datos/medidas.bin":')
    .replace('["datos/inventario.txt","datos/invalido.txt"]', '["datos/invalido.txt","include/inventario.h"]');
  assert.throws(() => parseCSource(conflict), /Archivo de entrada de C en conflicto/);
  const {downloads} = await prepareCSource(source);
  const archive = await JSZip.loadAsync(downloads[recipe.archive]);
  const expectedPaths = ['Makefile', 'datos/invalido.txt', 'datos/inventario.txt', 'include/inventario.h',
    'src/inventario.c', 'src/main.c', 'tests/test_inventario.c'];
  assert.deepEqual(Object.keys(archive.files).sort(), expectedPaths.map(path => 'inventario/' + path));

  const {directory, env} = await workspace(t);
  const cwd = join(directory, 'inventario');
  for (const path of expectedPaths) {
    const output = join(cwd, path);
    await mkdir(dirname(output), {recursive: true});
    const contents = await archive.file('inventario/' + path).async('nodebuffer');
    if (path.startsWith('datos/')) assert.deepEqual(contents, downloads[path]);
    await writeFile(output, contents);
  }
  const expectedRows = '101;Cuaderno;4;2500\n102;Regla;7;1200\n103;Lapiz;12;500\n104;Lapiz color;12;800\n105;Goma;0;300\n';
  const result = shell(recipe.commands, cwd, env);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, '');
  assert.equal(result.stdout, 'productos=5\nunidades=35\ntotal_centavos=34000\nagotados=1\n');
  const output = join(cwd, 'build/resultado.txt');
  assert.equal(await readFile(output, 'utf8'), expectedRows);

  const invalid = run('./build/inventario', ['datos/invalido.txt', 'build/resultado.txt'], cwd, env);
  assert.ok(invalid.status > 0, invalid.stderr);
  assert.equal(invalid.stdout, '');
  assert.match(invalid.stderr, /datos\/invalido\.txt:1:.*inválid/);
  assert.equal(await readFile(output, 'utf8'), expectedRows);
  assert.ok(run('./build/inventario', ['datos/invalido.txt', 'build/salida-nueva.txt'], cwd, env).status > 0);
  await assert.rejects(readFile(join(cwd, 'build/salida-nueva.txt')), {code: 'ENOENT'});

  const bin = join(directory, 'sin-make');
  await mkdir(bin);
  for (const command of ['bash', 'cc', 'mkdir', 'mktemp', 'rm']) {
    const found = shell('command -v ' + command, cwd, env);
    assert.equal(found.status, 0, command);
    await symlink(found.stdout.trim(), join(bin, command));
  }
  checkResult(recipe, shell(recipe.commands, cwd, {...env, PATH: bin}));
  assert.equal(await readFile(output, 'utf8'), expectedRows);

  if (await sanitizerAvailable(directory, env, 'address') && await sanitizerAvailable(directory, env, 'undefined')) {
    const sanitized = shell("make -s BUILD=build/sanitizado CFLAGS='-g -fsanitize=address,undefined -fno-omit-frame-pointer' test", cwd, {
      ...env, ASAN_OPTIONS: process.platform === 'darwin' ? 'detect_leaks=0' : 'detect_leaks=1',
    });
    assert.equal(sanitized.status, 0, sanitized.stderr);
    assert.equal(sanitized.stderr, '');
  }
});

test('las recetas cortas ejecutan el resumen y distinguen un archivo vacío de una palabra demasiado larga', async t => {
  const {downloads} = parseCSource(source);
  const {directory, env} = await workspace(t);
  const recipes = practical.filter(recipe => !recipe.archive);
  assert.equal(recipes.length, 3);
  for (const recipe of recipes) {
    const cwd = join(directory, recipe.id.split('/').at(-1));
    await writeRecipe(cwd, recipe);
    for (const path of recipe.inputFiles ?? []) {
      const output = join(cwd, path);
      await mkdir(dirname(output), {recursive: true});
      await writeFile(output, downloads[path]);
    }
    checkResult(recipe, shell(recipe.commands, cwd, env));
    if (recipe.id.endsWith('/contar-palabras')) {
      const words = join(cwd, 'datos/palabras.txt');
      await writeFile(words, '');
      const empty = run('./programa', [], cwd, env);
      assert.equal(empty.status, 0, empty.stderr);
      assert.equal(empty.stdout, '');
      await writeFile(words, 'a'.repeat(32));
      const invalid = run('./programa', [], cwd, env);
      assert.ok(invalid.status > 0);
      assert.equal(invalid.stdout, '');
      assert.equal(invalid.stderr, 'No se pudieron contar las palabras\n');
    }
  }
});

test('el ejecutable de depuración conserva el punto de ruptura en subtotal', async t => {
  const {directory, env} = await workspace(t);
  const example = examples.find(item => item.id.endsWith('/inspeccionar-argumentos'));
  await writeRecipe(directory, example);
  checkResult(example, shell(example.commands, directory, env));
  if (process.platform === 'linux' && run('gdb', ['--version'], directory, env).status === 0) {
    const debuggerRun = run('gdb', ['-nx', '-q', '--batch', '-ex', 'set disable-randomization off',
      '-ex', 'break subtotal', '-ex', 'run', '-ex', 'info args', '-ex', 'bt', '-ex', 'continue', './programa'], directory, env);
    assert.equal(debuggerRun.status, 0, debuggerRun.stderr);
    assert.match(debuggerRun.stdout, /cantidad = 3/);
    assert.match(debuggerRun.stdout, /precio = 8/);
    assert.match(debuggerRun.stdout, /#1.+ main /);
    assert.match(debuggerRun.stdout, /Subtotal: 24/);
  } else if (run('lldb', ['--version'], directory, env).status === 0) {
    const breakpoint = run('lldb', ['--no-lldbinit', '--batch', '-o', 'breakpoint set --name subtotal', './programa'], directory, env);
    assert.equal(breakpoint.status, 0, breakpoint.stderr);
    assert.match(breakpoint.stdout, /Breakpoint 1: where = .*subtotal.*main\.c:/);
    t.diagnostic('LLDB resolvió la ubicación desde los símbolos del ejecutable.');
  } else {
    t.skip('Requiere GDB o LLDB');
  }
});
