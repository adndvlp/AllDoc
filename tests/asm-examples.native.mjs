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

function inspect(cwd, expressions) {
  const commands = ['set disable-randomization off', 'break observar', 'run', ...expressions];
  return checked('gdb', ['-q', '-nx', '-batch', ...commands.flatMap(command => ['-ex', command]), './main'], cwd);
}

function printedRegisters(output) {
  return [...output.matchAll(/^\$\d+ = (0x[0-9a-f]+)[ \t]*\r?$/gim)].map(([, value]) => BigInt(value));
}

test('NASM, GNU ld y GDB verifican los ejemplos de ASM en Linux x86-64',
  {skip: supportedHost ? false : 'Requiere Linux x86-64 con NASM, GNU Binutils y GDB'}, async t => {
    t.diagnostic(checked('nasm', ['-v']).trim());
    t.diagnostic(checked('ld', ['--version']).split('\n')[0]);
    t.diagnostic(checked('gdb', ['--version']).split('\n')[0]);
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

    async function linkForInspection(exampleId) {
      const {cwd, filename} = await prepare(exampleId);
      checked('nasm', ['-f', 'elf64', '-g', '-F', 'dwarf', filename, '-o', 'main.o'], cwd);
      checked('ld', ['-m', 'elf_x86_64', '-o', 'main', 'main.o'], cwd);
      return cwd;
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

    const registerCases = [
      {id: 'registros/subregistros/escribir-subregistros', title: 'AX, AH y AL conservan los bits ajenos y EAX limpia la mitad alta',
        expressions: ['p/x $rbx', 'p/x $rcx', 'p/x $rax'],
        expected: [0x112233445566bbccn, 0x11223344556699aan, 0x2an]},
      {id: 'transferencia/movzx/byte-sin-signo', title: 'MOVZX amplía el byte 0x80 con ceros',
        expressions: ['p/x $rax'], expected: [0x80n]},
      {id: 'transferencia/movsx-movsxd/byte-y-dword-con-signo', title: 'MOVSX y MOVSXD extienden hasta el ancho del destino',
        expressions: ['p/x $rax', 'p/x $rbx', 'p/x $rcx'],
        expected: [0xffffffffffffff80n, 0xffffffff80000000n, 0x00000000ffffff80n]},
      {id: 'transferencia/lea/direccion-y-lectura', title: 'LEA calcula la dirección y MOV carga el segundo dword little-endian',
        expressions: ['p/x ($rax - $rbx)', 'p/x $ecx', 'x/8bx $rbx'], expected: [0x4n, 0x2an],
        bytes: /0x07\s+0x00\s+0x00\s+0x00\s+0x2a\s+0x00\s+0x00\s+0x00/i},
      {id: 'transferencia/mov/copia-con-registro', title: 'la copia mediante ECX conserva el valor y los cuatro bytes',
        expressions: ['p/x $ecx', 'x/4bx $rax'], expected: [0x12345678n],
        bytes: /0x78\s+0x56\s+0x34\s+0x12/i},
    ];
    for (const {id, title, expressions, expected, bytes} of registerCases) {
      await t.test(title, async () => {
        const cwd = await linkForInspection(id);
        const output = inspect(cwd, expressions);
        assert.deepEqual(printedRegisters(output), expected, output);
        if (bytes) assert.match(output, bytes);
      });
    }

    await t.test('la referencia a RIP genera una relocación y carga el dword enlazado', async () => {
      const cwd = await linkForInspection('transferencia/rip-relativo/relocacion-rip');
      assert.match(checked('objdump', ['-d', '-M', 'intel', 'main.o'], cwd), /\[rip[+-]/i);
      assert.match(checked('readelf', ['-r', 'main.o'], cwd), /R_X86_64_PC32[^\n]*\.rodata/);
      const output = inspect(cwd, ['p/x $rbx']);
      assert.deepEqual(printedRegisters(output), [0x12345678n], output);
    });

    await t.test('NASM rechaza el MOV con dos operandos de memoria', async () => {
      const {cwd, filename} = await prepare('transferencia/mov/dos-operandos-en-memoria');
      const result = run('nasm', ['-f', 'elf64', filename, '-o', 'main.o'], cwd);
      assert.ok(result.status > 0);
      assert.match(result.stderr, /main\.asm:3:.*invalid.*operands?/i);
    });
  });
