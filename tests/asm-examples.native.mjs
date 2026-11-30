import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {parseAsmSource} from '../scripts/lib/asm-notes.mjs';

const source = await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8');
const examples = new Map(parseAsmSource(source).groups
  .flatMap(group => group.children.flatMap(note => note.body.examples))
  .map(example => [example.id, example]));
const supportedHost = process.platform === 'linux' && process.arch === 'x64';

function run(command, args, cwd) {
  const result = spawnSync(command, args, {cwd, encoding: 'utf8', timeout: 10_000,
    env: {...process.env, LC_ALL: 'C'}});
  if (result.error) throw result.error;
  assert.equal(result.signal, null, command);
  return result;
}

function checked(command, args, cwd) {
  const result = run(command, args, cwd);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  return result.stdout;
}

test('NASM y GNU ld reproducen los ejemplos de iniciación en Linux x86-64',
  {skip: supportedHost ? false : 'Requiere Linux x86-64 con NASM y GNU Binutils'}, async t => {
    t.diagnostic(checked('nasm', ['-v']).trim());
    t.diagnostic(checked('ld', ['--version']).split('\n')[0]);
    const root = await mkdtemp(join(tmpdir(), 'alldoc-asm-'));
    t.after(() => rm(root, {recursive: true, force: true}));

    async function prepare(exampleId) {
      const example = examples.get('asm/' + exampleId);
      assert.ok(example, exampleId);
      const cwd = join(root, example.id.split('/').at(-1));
      await mkdir(cwd);
      await writeFile(join(cwd, example.filename), example.code + '\n');
      return {cwd, filename: example.filename};
    }

    await t.test('el primer programa imprime Hola, ASM y termina con estado 0', async () => {
      const {cwd, filename} = await prepare('herramientas/primer-programa/hola-asm-elf64');
      checked('nasm', ['-f', 'elf64', filename, '-o', 'main.o'], cwd);
      checked('ld', ['-m', 'elf_x86_64', '-o', 'main', 'main.o'], cwd);
      const {stdout, stderr, status} = run('./main', [], cwd);
      assert.deepEqual({stdout, stderr, status}, {stdout: 'Hola, ASM\n', stderr: '', status: 0});
    });

    await t.test('el dword del apunte se emite en orden little-endian', async () => {
      const {cwd, filename} = await prepare('fundamentos/little-endian/orden-dword');
      checked('nasm', ['-f', 'bin', filename, '-o', 'main.bin'], cwd);
      assert.deepEqual(await readFile(join(cwd, 'main.bin')), Buffer.from('78563412', 'hex'));
    });

    await t.test('el diagnóstico real identifica el símbolo y la línea', async () => {
      const {cwd, filename} = await prepare('herramientas/diagnosticos/simbolo-no-definido');
      const result = run('nasm', ['-f', 'elf64', filename, '-o', 'main.o'], cwd);
      assert.ok(result.status > 0);
      assert.match(result.stderr, /main\.asm:3:.*symbol .*dato.*not defined/i);
    });
  });
