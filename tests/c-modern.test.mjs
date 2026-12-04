import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import {parseCSource} from '../scripts/lib/c-notes.mjs';

const source = await readFile(new URL('../specs/c.md', import.meta.url), 'utf8');
const {groups, downloads} = parseCSource(source);
const examples = groups.filter(({key}) => ['c-moderno', 'concurrencia-plataformas'].includes(key))
  .flatMap(group => group.children.flatMap(({body}) => body.examples));
const defaultCC = process.env.CC ?? 'cc';
const c23CC = process.env.C23_CC ?? defaultCC;
const wasmCC = process.env.WASM_CC ?? 'clang';
const probes = new Map([
  ['comprobar-constexpr', 'constexpr int ancho = 2;\nstatic_assert(ancho == 2);\n'],
  ['incorporar-recurso', 'const unsigned char imagen[] = {\n#embed "datos/medidas.bin"\n};\n'],
]);

function run(command, args, cwd, env, input) {
  return spawnSync(command, args, {cwd, env, input, encoding: 'utf8', timeout: 12_000});
}

function checkResult(result, expected, id) {
  assert.equal(result.error, undefined, id);
  assert.equal(result.signal, null, id);
  assert.deepEqual({stdout: result.stdout, stderr: result.stderr, status: result.status}, expected, id);
}

async function stage(t, recipe) {
  const cwd = await mkdtemp(join(tmpdir(), 'alldoc-c-moderno-'));
  t.after(() => rm(cwd, {recursive: true, force: true}));
  await writeFile(join(cwd, recipe.filename), recipe.code + '\n');
  for (const path of recipe.inputFiles ?? []) {
    const output = join(cwd, path);
    await mkdir(dirname(output), {recursive: true});
    await writeFile(output, downloads[path]);
  }
  return cwd;
}

test('C moderno y plataformas declaran el estándar y ejecutan las recetas disponibles', {
  skip: process.platform === 'win32' ? 'Recorrido de compiladores POSIX' : false,
}, async t => {
  assert.equal(examples.length, 22);
  for (const recipe of examples.filter(({profile}) => profile !== 'c17-win32')) {
    await t.test(recipe.id, async t => {
      const cc = recipe.profile === 'c23-hosted' ? c23CC : defaultCC;
      const cwd = await stage(t, recipe);
      const bin = join(cwd, 'bin');
      await mkdir(bin);
      await writeFile(join(bin, 'cc'), '#!/bin/sh\nexport PATH="$ALLDOC_SYSTEM_PATH"\nexec "$ALLDOC_CC" "$@"\n', {mode: 0o700});
      const env = {...process.env, LC_ALL: 'C', PATH: bin + ':' + process.env.PATH,
        ALLDOC_SYSTEM_PATH: process.env.PATH, ALLDOC_CC: cc, WASM_CC: wasmCC};
      const profileVersion = recipe.profile.split('-')[0];
      assert.ok(recipe.commands.includes('-std=' + profileVersion), recipe.id);

      if (recipe.profile === 'c11-threads' && process.platform !== 'linux'
        && run(cc, ['-std=c11', '-fsyntax-only', '-x', 'c', '-'], cwd, env, '#include <threads.h>\n').status !== 0) {
        t.skip('La libc local carece de threads.h'); return;
      }
      if (recipe.profile === 'c17-glib' && run('pkg-config', ['--exists', 'glib-2.0'], cwd, env).status !== 0) {
        t.skip('Requiere los archivos de desarrollo de GLib 2.0'); return;
      }
      const feature = probes.get(recipe.id.split('/').at(-1));
      if (feature && run(cc, ['-std=c23', '-pedantic-errors', '-I.', '-fsyntax-only', '-x', 'c', '-'], cwd, env, feature).status !== 0) {
        t.skip('El compilador carece de esta característica de C23'); return;
      }
      if (recipe.profile === 'c17-wasm32' && !process.env.WASM_CC) {
        const probe = run(wasmCC, ['--target=wasm32', '-nostdlib', '-Wl,--no-entry', '-x', 'c', '-', '-o', 'prueba.wasm'],
          cwd, env, 'int prueba(void) {return 0;}\n');
        if (probe.status !== 0) {t.skip('Requiere Clang con wasm-ld o WASM_CC'); return;}
      }

      checkResult(run('bash', ['--noprofile', '--norc', '-e', '-c', recipe.commands], cwd, env), recipe.expected, recipe.id);
      if (recipe.id.endsWith('/usar-nullptr')) {
        const wrongMode = run(cc, ['-std=c17', '-pedantic-errors', '-fsyntax-only', recipe.filename], cwd, env);
        assert.ok(wrongMode.status > 0, wrongMode.stderr);
        assert.match(wrongMode.stderr, /nullptr/);
      }
      if (recipe.id.endsWith('/contar-bits-c23')) {
        const fallback = run(cc, ['-std=c23', '-DSIN_STDBIT', '-pedantic-errors', recipe.filename, '-o', 'alternativo'], cwd, env);
        assert.equal(fallback.status, 0, fallback.stderr);
        checkResult(run('./alternativo', [], cwd, env), recipe.expected, recipe.id);
      }
    });
  }
});

test('el ejemplo Win32 escribe exactamente el mensaje en la salida redirigida', {
  skip: process.platform === 'win32' ? false : 'Requiere Windows con MSVC',
}, async t => {
  const recipe = examples.find(({profile}) => profile === 'c17-win32');
  assert.ok(recipe?.commands.includes('/std:c17'));
  const cwd = await stage(t, recipe);
  const built = run('cl', ['/nologo', '/std:c17', '/W4', '/WX', recipe.filename, '/Fe:programa.exe'], cwd, process.env);
  assert.equal(built.status, 0, built.error?.message || built.stdout + built.stderr);
  checkResult(run(join(cwd, 'programa.exe'), [], cwd, process.env), recipe.expected, recipe.id);
});
