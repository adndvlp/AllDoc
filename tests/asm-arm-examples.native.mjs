import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {parseAsmArmSource} from '../scripts/lib/asm-arm-notes.mjs';

const clang = process.env.ARM_ASSEMBLER === 'clang';
const a32 = {cpu: 'arm1176jzf-s', target: 'armv6-linux-gnueabi', assembler: 'arm-linux-gnueabi-as', thumb: false};
const thumb = {cpu: 'cortex-m0', target: 'arm-none-eabi', assembler: 'arm-none-eabi-as', thumb: true};
const profiles = new Map([['armv6-a32', a32], ['armv6m-thumb', thumb]]);
const {groups} = parseAsmArmSource(await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8'));
const basics = new Set(['arquitectura', 'representacion', 'sintaxis', 'registros', 'aritmetica']);
const examples = groups.filter(group => basics.has(group.key)).flatMap(group => group.children.flatMap(note => note.body.examples));

function run(program, args, cwd) {
  const result = spawnSync(program, args, {cwd, encoding: 'utf8', timeout: 10_000, env: {...process.env, LC_ALL: 'C'}});
  if (result.error) throw result.error;
  assert.equal(result.signal, null, program);
  return result;
}

function checked(program, args, cwd) {
  const result = run(program, args, cwd);
  assert.equal(result.status, 0, result.stderr || result.stdout || program);
  return result.stdout;
}

function assemblyArgs(profile, filename) {
  const mode = [`-mcpu=${profile.cpu}`, ...(profile.thumb ? ['-mthumb'] : [])];
  return clang ? [`--target=${profile.target}`, ...mode, '-c', filename, '-o', 'example.o']
    : [...mode, filename, '-o', 'example.o'];
}

test(clang ? 'Clang ensambla literalmente los ejemplos A32 y Cortex-M0 de B1'
  : 'GNU as ensambla B1 y QEMU ejecuta todos los programas Linux ARMv6', async t => {
  const tools = clang ? ['clang'] : [a32.assembler, 'arm-linux-gnueabi-ld', thumb.assembler, 'arm-none-eabi-objdump', 'qemu-arm'];
  for (const tool of tools) t.diagnostic(checked(tool, ['--version']).split('\n')[0]);
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-asm-arm-'));
  t.after(() => rm(directory, {recursive: true, force: true}));

  async function assemble(example) {
    const profile = profiles.get(example.profile);
    assert.ok(profile, example.id);
    await writeFile(join(directory, example.filename), example.code + '\n');
    checked(clang ? 'clang' : profile.assembler, assemblyArgs(profile, example.filename), directory);
    const bytes = await readFile(join(directory, 'example.o'));
    assert.equal(bytes.subarray(0, 6).toString('hex'), '7f454c460101', 'ELF32 little-endian');
    assert.equal(bytes.readUInt16LE(16), 1, 'objeto relocatable');
    assert.equal(bytes.readUInt16LE(18), 40, 'EM_ARM');
    return bytes;
  }

  function execute(expected) {
    assert.ok(expected, 'El programa requiere un estado de salida declarado');
    checked('arm-linux-gnueabi-ld', ['-e', '_start', 'example.o', '-o', 'example'], directory);
    const {stdout, stderr, status} = run('qemu-arm', ['-cpu', 'arm1176', './example'], directory);
    assert.deepEqual({stdout, stderr, status}, {...expected, stderr: ''});
  }

  for (const example of examples) await t.test(example.id, async () => {
    await assemble(example);
    if (clang) return;
    if (example.environment === 'linux-eabi') execute(example.expectedLinux);
    else {
      const disassembly = checked('arm-none-eabi-objdump', ['-dr', 'example.o'], directory);
      assert.match(disassembly, /<ejemplo>:/);
      assert.match(disassembly, /\bbx\s+lr\b/);
    }
  });

  await t.test('editar #5 a #9 y cambiar el divisor por cero produce los casos esperados', async () => {
    for (const [id, before, after, status] of [
      ['aritmetica/add/sumar-dos-enteros', '#5', '#9', 16],
      ['aritmetica/division/dividir-por-restas', 'mov r1, #3', 'mov r1, #0', 255],
    ]) {
      const example = examples.find(item => item.id === 'asm-arm/' + id);
      assert.ok(example?.code.includes(before), id);
      const original = await assemble(example);
      const edited = await assemble({...example, code: example.code.replace(before, after)});
      assert.notDeepEqual(edited, original);
      if (!clang) execute({status, stdout: ''});
    }
  });

  await t.test('el ensamblador de Cortex-M0 rechaza ADD inmediato con un registro alto', async () => {
    const filename = 'invalido.s';
    await writeFile(join(directory, filename), '.syntax unified\n.cpu cortex-m0\n.thumb\n.text\nadds r0, r8, #5\n');
    const result = run(clang ? 'clang' : thumb.assembler, assemblyArgs(thumb, filename), directory);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /invalido\.s:5/);
  });
});
