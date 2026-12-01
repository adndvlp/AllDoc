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
const testedGroups = new Set(['arquitectura', 'representacion', 'sintaxis', 'registros', 'aritmetica',
  'bits', 'direccionamiento', 'datos', 'control-flujo']);
const examples = new Map(groups.filter(group => testedGroups.has(group.key))
  .flatMap(group => group.children.flatMap(note => note.body.examples)).map(example => [example.id, example]));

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

test(clang ? 'Clang ensambla literalmente los ejemplos A32 y Cortex-M0 de B1 y B2'
  : 'GNU as ensambla B1 y B2 y QEMU ejecuta sus programas Linux ARMv6', async t => {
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

  for (const example of examples.values()) await t.test(example.id, async () => {
    await assemble(example);
    if (clang) return;
    if (example.environment === 'linux-eabi') execute(example.expectedLinux);
    else {
      const disassembly = checked('arm-none-eabi-objdump', ['-dr', 'example.o'], directory);
      assert.match(disassembly, /<ejemplo>:/);
      assert.match(disassembly, /\bbx\s+lr\b/);
    }
  });

  await t.test('las ediciones de suma, divisor e índice se vuelven a ensamblar', async () => {
    for (const [id, before, after, status] of [
      ['aritmetica/add/sumar-dos-enteros', '#5', '#9', 16],
      ['aritmetica/division/dividir-por-restas', 'mov r1, #3', 'mov r1, #0', 255],
      ['datos/limites/rechazar-indice-igual-al-tamano', 'mov r2, #3', 'mov r2, #1', 5],
    ]) {
      const example = examples.get('asm-arm/' + id);
      assert.ok(example?.code.includes(before), id);
      const original = await assemble(example);
      const edited = await assemble({...example, code: example.code.replace(before, after)});
      assert.notDeepEqual(edited, original);
      if (!clang) execute({status, stdout: ''});
    }
  });

  await t.test('el ensamblador de Cortex-M0 rechaza el registro alto y el offset escalado de A32', async () => {
    const filename = 'invalido.s';
    for (const instruction of ['adds r0, r8, #5', 'ldr r0, [r1, r2, lsl #2]']) {
      await writeFile(join(directory, filename), '.syntax unified\n.cpu cortex-m0\n.thumb\n.text\n' + instruction + '\n');
      const result = run(clang ? 'clang' : thumb.assembler, assemblyArgs(thumb, filename), directory);
      assert.notEqual(result.status, 0, instruction);
      assert.match(result.stderr, /invalido\.s:5/);
    }
  });

  await t.test('las comprobaciones detectan un byte sin extensión de signo y una palabra en orden inverso', async () => {
    for (const [id, before, after] of [
      ['direccionamiento/carga-signo/comparar-los-tres-bytes', 'ldrsb r2, [r1]', 'ldrb r2, [r1]'],
      ['datos/datos-numericos/verificar-orden-de-bytes', '.word 0x12345678', '.word 0x78563412'],
    ]) {
      const example = examples.get('asm-arm/' + id);
      assert.ok(example?.code.includes(before), id);
      const original = await assemble(example);
      const edited = await assemble({...example, code: example.code.replace(before, after)});
      assert.notDeepEqual(edited, original);
      if (!clang) execute({status: 1, stdout: ''});
    }
  });

  await t.test('el vector normal, vacío y unitario deja los registros esperados en observar', async t => {
    const example = examples.get('asm-arm/control-flujo/recorrido/analizar-vector');
    const seed = '    .word -3, 7, 0, -1, 7, 2\n';
    const marker = '\nobservar:\n';
    assert.ok(example?.code.includes(seed) && example.code.includes(marker));
    for (const [label, data, sum, min, positives, hasMinimum] of [
      ['seis elementos', seed, 12, -3, 3, 1],
      ['vacío con puntero nulo', '', 0, undefined, 0, 0],
      ['un elemento', '    .word 42\n', 42, 42, 1, 1],
    ]) await t.test(label, async () => {
      const code = example.code.replace(seed, data).replace('ldr r1, =vector', data ? 'ldr r1, =vector' : 'mov r1, #0');
      if (!clang) {
        await assemble({...example, code});
        execute({status: sum & 255, stdout: ''});
      }

      // Verificar los registros justo en el punto de observación de la ficha.
      const registers = [['r3', sum], ['r4', min], ['r5', positives], ['r6', hasMinimum]];
      const checks = registers.filter(([, value]) => value !== undefined).map(([register, value]) =>
        `    ldr r0, =${value}\n    cmp ${register}, r0\n    bne .Lregistro_incorrecto\n`).join('');
      const probe = checks + '    mov r0, #0\n    b .Lterminar_prueba\n.Lregistro_incorrecto:\n'
        + '    mov r0, #1\n.Lterminar_prueba:\n    mov r7, #1\n    svc #0\n';
      await assemble({...example, code: code.replace(marker, marker + probe)});
      if (!clang) execute({status: 0, stdout: ''});
    });
  });
});
