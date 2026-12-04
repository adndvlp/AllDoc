import assert from 'node:assert/strict';
import {spawn, spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {existsSync} from 'node:fs';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {setTimeout as delay} from 'node:timers/promises';
import {fileURLToPath} from 'node:url';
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

function run(program, args, cwd, input, timeout = 10_000) {
  const result = spawnSync(program, args, {cwd, input, encoding: 'utf8', timeout, env: {...process.env, LC_ALL: 'C'}});
  if (result.error) throw result.error;
  assert.equal(result.signal, null, program);
  return result;
}

function checked(program, args, cwd, timeout) {
  const result = run(program, args, cwd, undefined, timeout);
  assert.equal(result.status, 0, result.stderr || result.stdout || program);
  return result.stdout;
}

function assemblyArgs(profile, filename) {
  const mode = [`-mcpu=${profile.cpu}`, ...(profile.thumb ? ['-mthumb'] : [])];
  return clang ? [`--target=${profile.target}`, ...mode, '-c', filename, '-o', 'example.o']
    : [...mode, filename, '-o', 'example.o'];
}

function assertArmElf(bytes, type) {
  assert.equal(bytes.subarray(0, 6).toString('hex'), '7f454c460101', 'ELF32 little-endian');
  assert.equal(bytes.readUInt16LE(16), type);
  assert.equal(bytes.readUInt16LE(18), 40, 'EM_ARM');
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
    assertArmElf(bytes, 1);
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

const b3 = new Set(['subrutinas', 'pila', 'aapcs32', 'herramientas', 'proyectos']);
const projectExamples = groups.filter(group => b3.has(group.key))
  .flatMap(group => group.children.flatMap(note => note.body.examples));
const crossGcc = 'arm-linux-gnueabi-gcc';
const crossLd = 'arm-linux-gnueabi-ld';
const cpuFlags = ['-mcpu=arm1176jzf-s', '-marm', '-mfloat-abi=soft'];

function armLinker() {
  if (!clang) return crossLd;
  if (process.env.ARM_LD) return process.env.ARM_LD;
  if (spawnSync('ld.lld', ['--version']).status === 0) return 'ld.lld';
  const sysroot = checked('rustc', ['--print', 'sysroot']).trim();
  const host = checked('rustc', ['-vV']).match(/^host: (\S+)$/m)[1];
  return join(sysroot, 'lib', 'rustlib', host, 'bin', 'gcc-ld', 'ld.lld');
}

function readArmSections(elf) {
  const sectionHeader = elf.readUInt32LE(32);
  const sectionSize = elf.readUInt16LE(46);
  const namesHeader = sectionHeader + elf.readUInt16LE(50) * sectionSize;
  const names = elf.readUInt32LE(namesHeader + 16);
  return new Map(Array.from({length: elf.readUInt16LE(48)}, (_, index) => {
    const section = sectionHeader + sectionSize * index;
    const nameAt = names + elf.readUInt32LE(section);
    const name = elf.toString('utf8', nameAt, elf.indexOf(0, nameAt));
    return [name, {kind: elf.readUInt32LE(section + 4), address: elf.readUInt32LE(section + 12),
      offset: elf.readUInt32LE(section + 16), size: elf.readUInt32LE(section + 20)}];
  }));
}

function checkM3Image(bytes) {
  assertArmElf(bytes, 2);
  const entry = bytes.readUInt32LE(24);
  const programHeader = bytes.readUInt32LE(28);
  const headers = Array.from({length: bytes.readUInt16LE(44)}, (_, index) => {
    const offset = programHeader + index * bytes.readUInt16LE(42);
    const [type, fileOffset, vma, lma, fileSize] = Array.from({length: 5}, (_, field) => bytes.readUInt32LE(offset + field * 4));
    return {type, fileOffset, vma, lma, fileSize};
  }).filter(header => header.type === 1);
  const vectors = headers.find(header => header.vma === 0 && header.lma === 0 && header.fileSize >= 64);
  assert.ok(vectors, 'La tabla se carga en flash desde 0x00000000');
  assert.equal(bytes.readUInt32LE(vectors.fileOffset), 0x20010000, 'MSP al final de la SRAM de Stellaris');
  assert.equal(bytes.readUInt32LE(vectors.fileOffset + 4), entry, 'El vector de reset apunta a la entrada ELF');
  assert.ok(entry >= 64 && entry < 256 * 1024 && (entry & 1), 'La entrada es una dirección Thumb en flash');
  for (const index of [7, 8, 9, 10, 13]) assert.equal(bytes.readUInt32LE(vectors.fileOffset + index * 4), 0, 'Vector reservado');
  const svc = bytes.readUInt32LE(vectors.fileOffset + 44);
  assert.ok(svc >= 64 && svc < 256 * 1024 && (svc & 1), 'El vector SVC apunta a código Thumb en flash');
  return {data: headers.find(header => header.vma === 0x20000000 && header.fileSize > 0),
    customSvc: svc !== bytes.readUInt32LE(vectors.fileOffset + 12)};
}

async function debugSystemFirmware(directory, machineArgs, elf, commands) {
  const socket = join(directory, 'arm.sock');
  const emulator = spawn('qemu-system-arm', [...machineArgs, '-display', 'none', '-serial', 'none',
    '-monitor', 'none', '-S',
    '-chardev', 'socket,id=debugger,path=' + socket + ',server=on,wait=off', '-gdb', 'chardev:debugger'],
    {cwd: directory, stdio: ['ignore', 'ignore', 'pipe'], timeout: 15_000});
  const closed = once(emulator, 'close');
  let stderr = '';
  emulator.stderr.setEncoding('utf8').on('data', data => {stderr += data;});
  try {
    await Promise.race([
      closed.then(([status]) => {throw new Error(`QEMU terminó antes de conectar GDB (${status}): ${stderr}`);}),
      (async () => {
        for (let attempt = 0; attempt < 100 && !existsSync(socket); attempt++) await delay(20);
        assert.ok(existsSync(socket), 'QEMU publica el socket de depuración');
      })(),
    ]);
    return checked('gdb-multiarch', ['-nx', '-batch', elf,
      ...['target remote ' + socket, ...commands].flatMap(command => ['-ex', command])], directory);
  } finally {
    emulator.kill();
    await closed;
  }
}

async function bootM3(directory, hasSeed, expected) {
  const transcript = await debugSystemFirmware(directory, ['-M', 'lm3s6965evb', '-kernel', 'firmware.elf'], 'firmware.elf', [
      'printf "msp=%#x\\n", $sp',
      'set *(unsigned int *)&resultado = 0xfeedbeef',
      ...(hasSeed ? ['set *(unsigned int *)&semilla = 0xffffffff'] : []),
      'hbreak *&ejercicio', 'continue',
      'printf "bss=%u\\n", *(unsigned int *)&resultado',
      ...(hasSeed ? ['printf "semilla=%u\\n", *(unsigned int *)&semilla'] : []),
      'hbreak *&observar', 'continue',
      'printf "resultado=%d\\n", *(int *)&resultado',
  ]);
  assert.match(transcript, /^msp=0x20010000$/m);
  assert.match(transcript, /^bss=0$/m);
  if (hasSeed) assert.match(transcript, new RegExp('^semilla=' + hasSeed + '$', 'm'));
  assert.match(transcript, new RegExp('^resultado=' + expected + '$', 'm'));
}

test(clang ? 'Cortex-M3: Clang y LLD enlazan el firmware de G17 y verifican su imagen de arranque'
  : 'Cortex-M3: QEMU arranca el firmware de G17 y GDB observa la SRAM', async t => {
  const lessons = groups.find(group => group.key === 'bare-metal')?.children;
  assert.equal(lessons?.length, 11, 'Faltan las recetas de Cortex-M3');
  const project = lessons.find(({meta}) => meta.id.endsWith('/arranque')).body.examples[0];
  const exercise = project.files.find(file => file.filename === 'ejercicio.s');
  const tools = clang ? ['clang', armLinker()] : ['arm-none-eabi-as', 'arm-none-eabi-ld', 'qemu-system-arm', 'gdb-multiarch'];
  for (const tool of tools) t.diagnostic(checked(tool, ['--version']).split('\n')[0]);
  const buildFlags = clang ? ['ARM_AS=clang --target=arm-none-eabi -c', 'ARM_LD=' + tools[1]] : [];
  const parent = await mkdtemp(join(tmpdir(), 'alldoc-m3-'));
  t.after(() => rm(parent, {recursive: true, force: true}));

  const expected = {'definicion': 12, 'arranque': 12, 'linker-script': 47, 'vectores-excepcion': 1, mmio: 999,
    polling: 1, 'thumb-2': 12, 'control-thumb2': 0, 'movw-movt': 0x12345678, 'division-thumb2': -2, excepciones: 11};
  const variants = [
    ['arranque-editado', {...exercise, code: exercise.code.replace('adds r0, #5', 'adds r0, #9')}, 16, 7],
    ...[['positivo', 'movs r0, #7', 1], ['negativo', 'mvn r0, #6', 2]].map(([name, operand, result]) => [
      'control-' + name, {...exercise, code: lessons.find(({meta}) => meta.id.endsWith('/control-thumb2')).body.examples[0].code
        .replace('movs r0, #0', operand)}, result, 0,
    ]),
  ];
  const cases = lessons.map(({meta, body}) => {
    const key = meta.id.split('/').at(-1);
    return [key, key === 'arranque' ? exercise : body.examples[0], expected[key], key === 'linker-script' ? 42 : key === 'arranque' ? 7 : 0];
  });
  async function writeProject(directory, program) {
    for (const file of [project, ...project.files.filter(file => file !== exercise), program]) {
      await writeFile(join(directory, file.filename), file.code + '\n');
    }
  }
  for (const [name, program, value, seed] of [...cases, ...variants]) await t.test(name, async () => {
    const directory = await mkdtemp(join(parent, 'firmware-'));
    await writeProject(directory, program);
    checked('make', ['-s', 'build', ...buildFlags], directory);
    const elf = await readFile(join(directory, 'firmware.elf'));
    const {data, customSvc} = checkM3Image(elf);
    assert.equal(customSvc, name === 'excepciones');
    if (seed) {
      assert.ok(data && data.lma < 256 * 1024 - 3 && data.lma % 4 === 0, '.data inicial vive en flash');
      assert.equal(elf.readUInt32LE(data.fileOffset), seed);
    }
    if (!clang) await bootM3(directory, seed, value);
  });
  await t.test('el enlace rechaza .bss si invade la pila', async () => {
    const directory = await mkdtemp(join(parent, 'firmware-'));
    await writeProject(directory, {...exercise, code: exercise.code + '\n.bss\n.space 64512'});
    const linked = run('make', ['-s', 'build', ...buildFlags], directory);
    assert.notEqual(linked.status, 0);
    assert.match(linked.stderr, /SRAM insuficiente para la pila/);
  });
  await t.test('el ensamblador rechaza UDIV en Cortex-M0', async () => {
    const filename = 'division.s';
    await writeFile(join(parent, filename), '.syntax unified\n.cpu cortex-m0\n.thumb\n.text\nudiv r2, r0, r1\n');
    const compiled = run(tools[0], assemblyArgs(thumb, filename), parent);
    assert.notEqual(compiled.status, 0);
    assert.match(compiled.stderr, /division\.s:5/);
  });
});

test(clang ? 'BCM2835: Clang y LLD generan el ELF y la imagen plana del proyecto'
  : 'BCM2835: GNU genera kernel.img y QEMU raspi0 ejecuta la IRQ del timer', async t => {
  const lessons = groups.find(group => group.key === 'raspberry-pi')?.children;
  assert.equal(lessons?.length, 10);
  const project = lessons.at(-1).body.examples[0];
  const linker = clang ? armLinker() : 'arm-none-eabi-ld';
  const assembler = clang ? 'clang' : 'arm-none-eabi-as';
  for (const tool of clang ? [assembler, linker] : [assembler, linker, 'arm-none-eabi-objcopy', 'qemu-system-arm', 'gdb-multiarch']) {
    t.diagnostic(checked(tool, ['--version']).split('\n')[0]);
  }
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-raspi-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const assemble = (filename, object) => checked(assembler, [
    ...(clang ? ['--target=arm-none-eabi', '-c'] : []), '-mcpu=arm1176jzf-s', '-o', object, filename,
  ], directory);
  for (const {meta, body} of lessons.slice(0, -1)) await t.test(meta.id, async () => {
    const fragment = body.examples[0];
    await writeFile(join(directory, fragment.filename), fragment.code + '\n');
    assemble(fragment.filename, 'fragmento.o');
    assertArmElf(await readFile(join(directory, 'fragmento.o')), 1);
  });

  for (const file of [project, ...project.files]) await writeFile(join(directory, file.filename), file.code + '\n');
  if (clang) {
    checked('make', ['-s', 'kernel.elf', 'ARM_AS=clang --target=arm-none-eabi -c', 'ARM_LD=' + linker], directory);
    // LLD produce la imagen plana cuando no hay GNU objcopy en el host.
    checked(linker, ['--oformat=binary', '-T', 'memory.ld', '-o', 'kernel.img', 'start.o', 'gpio.o', 'timer.o'], directory);
  } else checked('make', ['-s', 'build'], directory);

  const elf = await readFile(join(directory, 'kernel.elf'));
  const image = await readFile(join(directory, 'kernel.img'));
  assertArmElf(elf, 2);
  assert.equal(elf.readUInt32LE(24), 0x8000);
  const sections = readArmSections(elf);
  for (const name of ['.text.boot', '.vectors', '.text']) {
    const {address, offset, size} = sections.get(name);
    assert.deepEqual(image.subarray(address - 0x8000, address - 0x8000 + size), elf.subarray(offset, offset + size));
  }
  const table = sections.get('.vectors');
  assert.equal(table.address % 32, 0);
  assert.equal(table.size, 64);
  for (let i = 0; i < 8; i++) assert.equal(elf.readUInt32LE(table.offset + i * 4), 0xe59ff018);
  const irq = elf.readUInt32LE(table.offset + 0x38);
  assert.notEqual(irq, elf.readUInt32LE(table.offset + 0x3c));
  const text = sections.get('.text');
  assert.ok(irq >= text.address && irq < text.address + text.size);
  assert.equal(sections.get('.stacks').kind, 8, 'NOLOAD');
  assert.equal(sections.get('.stacks').size, 5120);
  assert.ok(image.length <= sections.get('.bss').address - 0x8000);

  if (!clang) {
    const transcript = await debugSystemFirmware(directory, ['-M', 'raspi0',
      '-device', 'loader,file=kernel.img,addr=0x8000,cpu-num=0,force-raw=on'], 'kernel.elf', [
      'printf "entrada=%#x\\n", $pc', 'set *(unsigned int *)&ticks = 0xfeedbeef',
      'hbreak *&en_espera', 'continue',
      'printf "bss=%u\\n", *(unsigned int *)&ticks',
      'set $original_sp = $sp', 'set $original_cpsr = $cpsr',
      'delete 1', 'hbreak *&tick_actualizado', 'continue',
      'printf "irq=%u tick=%u\\n", $cpsr & 31, *(unsigned int *)&ticks',
      'delete 2', 'hbreak *&en_espera', 'continue',
      'printf "contexto=%u\\n", ($sp == $original_sp) && ($cpsr == $original_cpsr)',
      'delete 3', 'hbreak *&tick_actualizado', 'continue',
      'printf "irq=%u tick=%u\\n", $cpsr & 31, *(unsigned int *)&ticks',
    ]);
    assert.match(transcript, /^entrada=0x8000$/m);
    assert.match(transcript, /^bss=0$/m);
    assert.match(transcript, /^irq=18 tick=1\n[\s\S]*^contexto=1\n[\s\S]*^irq=18 tick=2$/m);
  }
});

test('Arduino Due: compila G19 y verifica los vectores de reset, SysTick y PIOC', async t => {
  const lessons = groups.find(group => group.key === 'arduino-due')?.children;
  assert.equal(lessons?.length, 10);
  const project = lessons.at(-1).body.examples[0];
  const assembler = clang ? 'clang' : thumb.assembler;
  const linker = clang ? armLinker() : 'arm-none-eabi-ld';
  const objcopy = clang ? process.env.ARM_OBJCOPY ??
    (spawnSync('llvm-objcopy', ['--version']).status === 0 ? 'llvm-objcopy' : undefined) : 'arm-none-eabi-objcopy';
  for (const tool of [assembler, linker, objcopy].filter(Boolean)) t.diagnostic(checked(tool, ['--version']).split('\n')[0]);
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-due-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const m3 = {...thumb, cpu: 'cortex-m3'};
  for (const {meta, body} of lessons.slice(0, -1)) await t.test(meta.id, async () => {
    const fragment = body.examples[0];
    await writeFile(join(directory, fragment.filename), fragment.code + '\n');
    checked(assembler, assemblyArgs(m3, fragment.filename), directory);
    assertArmElf(await readFile(join(directory, 'example.o')), 1);
  });
  for (const file of [project, ...project.files]) await writeFile(join(directory, file.filename), file.code + '\n');
  const overrides = clang ? ['ARM_AS=clang --target=arm-none-eabi -c', 'ARM_LD=' + linker] : [];
  checked('make', ['-s', objcopy ? 'build' : 'due.elf', ...overrides, ...(objcopy ? ['ARM_OBJCOPY=' + objcopy] : [])], directory);

  const elf = await readFile(join(directory, 'due.elf'));
  assertArmElf(elf, 2);
  const sections = readArmSections(elf);
  const vectors = sections.get('.isr_vector');
  assert.equal(vectors.address, 0x80000);
  assert.equal(vectors.size, 61 * 4);
  const vector = slot => elf.readUInt32LE(vectors.offset + slot * 4);
  assert.equal(vector(0), 0x20080000);
  assert.equal(vector(1), elf.readUInt32LE(24));
  const symbols = sections.get('.symtab'), strings = sections.get('.strtab');
  const addresses = new Map();
  for (let offset = symbols.offset; offset < symbols.offset + symbols.size; offset += 16) {
    const name = strings.offset + elf.readUInt32LE(offset);
    addresses.set(elf.toString('utf8', name, elf.indexOf(0, name)), elf.readUInt32LE(offset + 4));
  }
  for (const [slot, name] of [[1, 'Reset_Handler'], [15, 'SysTick_Handler'], [16 + 13, 'PIOC_Handler']]) {
    assert.equal(vector(slot) & 1, 1, name + ' en Thumb');
    assert.equal(vector(slot) & ~1, addresses.get(name) & ~1, name);
  }
  assert.equal(new Set([vector(1), vector(15), vector(29)]).size, 3);
  assert.equal(sections.get('.bss').address, 0x20070000);
  assert.equal(sections.get('.bss').kind, 8);
  if (objcopy) {
    const image = await readFile(join(directory, 'due.bin'));
    for (const name of ['.isr_vector', '.text']) {
      const {address, offset, size} = sections.get(name);
      assert.deepEqual(image.subarray(address - 0x80000, address - 0x80000 + size), elf.subarray(offset, offset + size));
    }
    const {address, size} = sections.get('.text');
    assert.equal(image.length, address - 0x80000 + size, 'La imagen plana termina en flash');
  } else t.diagnostic('ARM_OBJCOPY permite verificar también la imagen plana con Clang.');
});

async function debugElf(directory) {
  const socket = join(directory, 'arm.sock');
  const emulator = spawn('qemu-arm', ['-cpu', 'arm1176', '-g', socket, './main'], {cwd: directory, timeout: 15_000});
  const exited = once(emulator, 'close');
  // A launch error also rejects the socket-waiting branch.
  let stderr = '';
  emulator.stderr.setEncoding('utf8').on('data', chunk => {stderr += chunk;});
  try {
    const debuggerOutput = await Promise.race([
      exited.then(([status]) => {throw new Error(`QEMU cerró antes de GDB (${status}): ${stderr}`);}),
      (async () => {
        for (let attempt = 0; attempt < 100 && !existsSync(socket); attempt++) await delay(20);
        assert.ok(existsSync(socket), 'QEMU publica su socket GDB');
        const commands = [
          `target remote ${socket}`, 'break *&medir', 'continue',
          'printf "antes=%d\\n", $r0', 'stepi',
          'printf "suma=%d\\n", $r0', 'stepi',
          'printf "memoria=%d\\n", *(int *) $r1', 'continue',
        ];
        return checked('gdb-multiarch', ['-nx', '-batch', './main', ...commands.flatMap(command => ['-ex', command])], directory);
      })(),
    ]);
    assert.match(debuggerOutput, /antes=7\n[\s\S]*suma=12\n[\s\S]*memoria=12/);
    assert.deepEqual(await exited, [12, null], stderr);
  } finally {
    emulator.kill();
  }
}

test(clang ? 'Clang y LLD verifican las unidades de B3 y enlazan el proyecto ASM+C'
  : 'GNU, QEMU y GDB comprueban B3 y el proyecto ASM+C', async t => {
  assert.ok(projectExamples.length, 'Faltan recetas B3');
  const linker = armLinker();
  const extraTools = clang ? [linker] : [crossGcc, 'arm-linux-gnueabi-readelf', 'gdb-multiarch'];
  for (const tool of extraTools) t.diagnostic(checked(tool, ['--version']).split('\n')[0]);
  const parent = await mkdtemp(join(tmpdir(), 'alldoc-arm-b3-'));
  t.after(() => rm(parent, {recursive: true, force: true}));

  async function buildProject(directory) {
    const override = clang ? [`ARM_CC=clang --target=${a32.target} -fuse-ld=${linker}`] : [];
    return run('make', ['-s', 'build', ...override], directory);
  }

  const buildUnits = async (example, directory) => {
    const files = [{...example, language: 'asm'}, ...(example.files ?? [])];
    for (const file of files) await writeFile(join(directory, file.filename), file.code + '\n');
    const objects = [];
    const profile = profiles.get(example.profile);
    for (const file of files.filter(file => !file.filename.endsWith('.inc') && file.language !== 'makefile')) {
      const output = `unit-${objects.length}.o`;
      const useGcc = file.language === 'c' || file.filename.endsWith('.S');
      const args = useGcc
        ? [...(clang ? [`--target=${profile.target}`] : []), ...cpuFlags, '-g', '-O2', '-ffreestanding', '-fno-builtin',
          '-fno-pie', '-fno-stack-protector', '-c', file.filename, '-o', output]
        : ['-g', ...assemblyArgs(profile, file.filename).map(arg => arg === 'example.o' ? output : arg)];
      const result = run(clang ? 'clang' : useGcc ? crossGcc : profile.assembler, args, directory);
      if (example.resultKind === 'error-ensamblado') {
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, /main\.s:7:/);
        assert.match(result.stderr, /sumainexistente/);
        return;
      }
      assert.equal(result.status, 0, result.stderr);
      const bytes = await readFile(join(directory, output));
      assertArmElf(bytes, 1);
      objects.push(output);
    }
    return objects;
  };

  for (const example of projectExamples) await t.test(example.id, async () => {
    const directory = await mkdtemp(join(parent, 'recipe-'));
    const objects = await buildUnits(example, directory);
    if (example.resultKind === 'error-ensamblado') return;
    if (example.profile === 'armv6m-thumb') {
      if (!clang) {
        const disassembly = checked('arm-none-eabi-objdump', ['-dr', objects[0]], directory);
        assert.match(disassembly, /<ejemplo>:/);
        assert.match(disassembly, /\bbx\s+lr\b|\bpop\s+\{[^}]*pc\}/);
      }
      return;
    }
    const link = run(linker, ['-e', '_start', ...objects, '-o', 'main'], directory);
    if (example.resultKind === 'error-enlace') {
      assert.notEqual(link.status, 0);
      assert.match(link.stderr, /undefined (?:symbol|reference)[^\n]*falta_sumar/);
      return;
    }
    assert.equal(link.status, 0, link.stderr);
    if (!clang) {
      const {stdout, stderr, status} = run('qemu-arm', ['-cpu', 'arm1176', './main'], directory);
      assert.deepEqual({stdout, stderr, status}, {...example.expectedLinux, stderr: ''});
      if (example.id.endsWith('/ver-registro-y-memoria')) await debugElf(directory);
      if (example.id.endsWith('/resolver-r-arm-call')) {
        assert.match(checked('arm-linux-gnueabi-readelf', ['-rW', objects[0]], directory), /R_ARM_CALL[^\n]*sumar/);
      }
      if (example.id.endsWith('/tres-secciones')) {
        assert.match(checked('arm-linux-gnueabi-readelf', ['-SW', 'main'], directory), /\.bss\s+NOBITS/);
      }
      if (example.id.endsWith('/float-en-r0')) {
        for (const [abi, flags] of [['base', cpuFlags], ['vfp', ['-mcpu=cortex-a7', '-mfpu=vfpv3-d16', '-mfloat-abi=hard']]]) {
          checked(crossGcc, [...flags, '-O1', '-S', '-o', `${abi}.s`, 'llamador.c'], directory);
          checked(crossGcc, [...flags, '-c', '-o', `${abi}.o`, `${abi}.s`], directory);
        }
        const attributes = output => checked('arm-linux-gnueabi-readelf', ['-A', `${output}.o`], directory);
        assert.doesNotMatch(attributes('base'), /Tag_ABI_VFP_args: VFP registers/);
        assert.match(attributes('vfp'), /Tag_ABI_VFP_args: VFP registers/);
      }
      if (example.id.endsWith('/objetivos-build-test-clean')) {
        checked('make', ['-s', 'clean'], directory);
        checked('make', ['-s', 'test'], directory);
        checked('make', ['-s', 'clean'], directory);
        assert.ok(!existsSync(join(directory, 'main')) && !existsSync(join(directory, 'main.o')));
      }
    }
  });

  await t.test('make test publica 12 y las mutaciones revelan fallos de ABI, enlace y vector vacío', async t => {
    const example = projectExamples.find(item => item.id.endsWith('/estadisticas-a32'));
    assert.ok(example, 'Falta la biblioteca de estadísticas');
    const library = example.files.find(file => file.filename === 'estadisticas.s');
    // El llamador de C presupone la ABI. Las mutaciones de registros y SP entran por el arnés que los vigila y repara.
    const mainABI = [
      'extern int verificar_abi(const int *v, unsigned n);',
      'int main(void) {',
      '    static const int v[] = {7, 5};',
      '    return verificar_abi(v, 2) ? 2 : 0;',
      '}',
    ].join('\n');
    const cases = [
      ['receta publicada', '', '', 0],
      ['r4 modificado', 'pop {r4, lr}', 'pop {r3, lr}', 2, true],
      ['SP desplazado', 'pop {r4, lr}', 'pop {r4, lr}\n    add sp, sp, #4', 2, true],
      ['símbolo ausente', 'suma_vector', 'suma_desconocida', null],
      ['resultado no nulo con vector vacío', 'cmp r1, #0\n    beq .Lfin_suma', 'cmp r1, #0\n    moveq r4, #1\n    beq .Lfin_suma', 1],
    ];
    for (const [name, from, to, expectedStatus, abiOnly] of cases) await t.test(name, async () => {
      const directory = await mkdtemp(join(parent, 'project-'));
      assert.ok(library.code.includes(from), name);
      for (const file of [example, ...example.files]) {
        const code = file === library && from ? file.code.replaceAll(from, to)
          : abiOnly && file.filename === 'main.c' ? mainABI : file.code;
        await writeFile(join(directory, file.filename), code + '\n');
      }
      const build = await buildProject(directory);
      if (expectedStatus === null) {
        assert.notEqual(build.status, 0);
        assert.match(build.stderr, /undefined (?:symbol|reference)[^\n]*suma_vector/);
        return;
      }
      assert.equal(build.status, 0, build.stderr);
      const elf = await readFile(join(directory, 'vector'));
      assertArmElf(elf, 2);
      assert.ok(elf.readUInt32LE(24), 'dirección de entrada');
      if (!clang && expectedStatus === 0) {
        const stdout = checked('make', ['-s', 'test'], directory);
        assert.equal(stdout, example.expectedLinux.stdout);
        checked('make', ['-s', 'clean'], directory);
        assert.ok(!existsSync(join(directory, 'vector')));
      } else if (!clang) {
        const {status, stdout, stderr} = run('qemu-arm', ['-cpu', 'arm1176', './vector'], directory);
        assert.deepEqual({status, stdout, stderr}, {status: expectedStatus, stdout: '', stderr: ''});
      }
    });
  });
});

test(clang ? 'Clang ensambla B4, LLD enlaza los ELF de syscalls y detecta la dependencia del firmware'
  : 'GNU y QEMU verifican Linux EABI y las referencias al firmware de QtARMSim de B4', async t => {
  const localExamples = groups.filter(group => group.key === 'qtarmsim' || group.key === 'linux-arm')
    .flatMap(group => group.children.flatMap(note => note.body.examples));
  assert.equal(localExamples.length, 16);
  const linker = armLinker();
  const parent = await mkdtemp(join(tmpdir(), 'alldoc-arm-b4-'));
  t.after(() => rm(parent, {recursive: true, force: true}));

  for (const example of localExamples) await t.test(example.id, async () => {
    const directory = await mkdtemp(join(parent, 'recipe-'));
    const profile = profiles.get(example.profile);
    await writeFile(join(directory, example.filename), example.code + '\n');
    checked(clang ? 'clang' : profile.assembler, assemblyArgs(profile, example.filename), directory);
    assertArmElf(await readFile(join(directory, 'example.o')), 1);

    if (example.environment === 'qtarmsim') {
      if (!clang) {
        const disassembly = checked('arm-none-eabi-objdump', ['-dr', 'example.o'], directory);
        assert.match(disassembly, /\bwfi\b/);
        const firmware = example.code.match(/^\s*bl (printInt|printString|sdivide)$/m);
        if (firmware) {
          const symbols = checked('arm-none-eabi-nm', ['-u', 'example.o'], directory, 30_000);
          assert.equal(symbols.trim(), 'U ' + firmware[1]);
        }
      }
      if (example.resultKind === 'error-enlace') {
        const link = run(clang ? linker : 'arm-none-eabi-ld', ['-e', '_start', 'example.o', '-o', 'main'], directory);
        assert.notEqual(link.status, 0);
        assert.match(link.stderr, /undefined (?:symbol|reference)[^\n]*printString/);
      }
      return;
    }

    const libc = example.id.startsWith('asm-arm/linux-arm/libc/');
    if (libc && clang) {
      t.diagnostic('Objeto ARM comprobado. El enlace con libc requiere el sysroot armel de CI.');
      return;
    }
    if (libc) checked(crossGcc, ['-static', '-no-pie', ...cpuFlags, example.filename, '-o', 'main'], directory);
    else checked(linker, ['-e', '_start', 'example.o', '-o', 'main'], directory);
    const elf = await readFile(join(directory, 'main'));
    assertArmElf(elf, 2);
    assert.ok(elf.readUInt32LE(24), 'dirección de entrada');
    if (clang) return;

    const {input = '', stdout: expectedOutput, status: expectedStatus} = example.expectedLinux;
    function execute(stdin, output, code) {
      const {stdout, stderr, status} = run('qemu-arm', ['-cpu', 'arm1176', './main'], directory, stdin);
      assert.deepEqual({stdout, stderr, status}, {stdout: output, stderr: '', status: code});
    }
    execute(input, expectedOutput, expectedStatus);
    if (example.id.startsWith('asm-arm/linux-arm/read/')) {
      execute('', '', 0);
      execute('1234567890', '12345678', 0);
      execute('A\0B', 'A\0B', 0);
    }
  });
});

const extensionExamples = groups.find(group => group.key === 'extensiones')
  ?.children.flatMap(note => note.body.examples) ?? [];

test('VFPv2 en ARM1176: suma exacta y rechazo de NEON por el ensamblador', async t => {
  const recipe = extensionExamples.find(item => item.profile === 'armv6-a32');
  assert.ok(recipe, 'Falta la receta VFPv2 de G23');
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-arm-vfp-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const assembler = clang ? 'clang' : a32.assembler;
  const args = assemblyArgs(a32, recipe.filename);
  const source = join(directory, recipe.filename);
  assert.match(recipe.code, /vadd\.f64 d2, d0, d1/);
  for (const [code, status] of [[recipe.code, 0], [recipe.code.replace('vadd.f64', 'vsub.f64'), 1]]) {
    await writeFile(source, code + '\n');
    checked(assembler, args, directory);
    assertArmElf(await readFile(join(directory, 'example.o')), 1);
    checked(armLinker(), ['-e', '_start', 'example.o', '-o', 'main'], directory);
    if (!clang) {
      const observed = run('qemu-arm', ['-cpu', 'arm1176', './main'], directory);
      assert.deepEqual([observed.status, observed.stdout, observed.stderr], [status, '', '']);
    }
  }
  await writeFile(source, recipe.code.replace('vadd.f64 d2, d0, d1', 'vadd.i32 q0, q1, q2') + '\n');
  const rejected = run(assembler, args, directory);
  assert.notEqual(rejected.status, 0, 'ARM1176 debe rechazar la instrucción NEON');
  assert.match(rejected.stderr, /vadd\.i32/);
});

test(clang ? 'Clang y LLD generan los ELF64 de B5 y B7'
  : 'GNU y QEMU comprueban AArch64, ASM+C y las extensiones de B7', async t => {
  const recipes = groups.filter(group => ['aarch64', 'aapcs64', 'linux-aarch64'].includes(group.key))
    .flatMap(group => group.children.flatMap(note => note.body.examples));
  assert.equal(recipes.length, 29);
  const linker = clang ? armLinker() : 'aarch64-linux-gnu-ld';
  const assembler = clang ? 'clang' : 'aarch64-linux-gnu-as';
  const compiler = clang ? 'clang' : 'aarch64-linux-gnu-gcc';
  const target = clang ? ['--target=aarch64-linux-gnu'] : [];
  const flags = ['-march=armv8-a'];
  const tools = clang ? [assembler, linker] : [assembler, linker, compiler, 'qemu-aarch64'];
  for (const tool of tools) t.diagnostic(checked(tool, ['--version']).split('\n')[0]);
  const parent = await mkdtemp(join(tmpdir(), 'alldoc-arm-a64-'));
  t.after(() => rm(parent, {recursive: true, force: true}));

  function assertElf(bytes, type) {
    assert.equal(bytes.subarray(0, 6).toString('hex'), '7f454c460201', 'ELF64 little-endian');
    assert.equal(bytes.readUInt16LE(16), type);
    assert.equal(bytes.readUInt16LE(18), 183, 'EM_AARCH64');
    if (type === 2) assert.notEqual(bytes.readBigUInt64LE(24), 0n, '_start');
  }

  async function build(recipe, directory) {
    const files = [{...recipe, language: 'asm'}, ...(recipe.files ?? [])];
    for (const file of files) await writeFile(join(directory, file.filename), file.code + '\n');
    if (recipe.archive) {
      const override = clang ? ['ARM_CC=clang --target=aarch64-linux-gnu -fuse-ld=' + linker] : [];
      return {file: 'vector64', result: run('make', ['-s', 'build', ...override], directory)};
    }
    const objects = [];
    for (const file of files) {
      const output = 'unit-' + objects.length + '.o';
      if (file.language === 'c') {
        checked(compiler, [...target, ...flags, '-Os', '-ffreestanding', '-fno-builtin', '-fno-pie',
          '-fno-stack-protector', '-c', file.filename, '-o', output], directory);
      } else {
        checked(assembler, [...target, ...flags, ...(clang ? ['-c'] : []), file.filename, '-o', output], directory);
      }
      assertElf(await readFile(join(directory, output)), 1);
      objects.push(output);
    }
    return {file: 'main', result: run(linker, ['-e', '_start', '-o', 'main', ...objects], directory)};
  }

  function execute(directory, file, {status, stdout, input = ''}) {
    const observed = run('qemu-aarch64', ['-cpu', 'cortex-a53', './' + file], directory, input);
    assert.deepEqual({status: observed.status, stdout: observed.stdout, stderr: observed.stderr}, {status, stdout, stderr: ''});
  }

  await t.test('G23: FP y NEON, monitor exclusivo, barrera, alineación y suma equivalente', async t => {
    const a64Extensions = extensionExamples.filter(item => item.profile === 'armv8a-a64');
    assert.equal(a64Extensions.length, 7);
    for (const recipe of a64Extensions) await t.test(recipe.id, async () => {
      const directory = await mkdtemp(join(parent, 'extension-'));
      const {file, result} = await build(recipe, directory);
      assert.equal(result.status, 0, result.stderr);
      assertElf(await readFile(join(directory, file)), 2);
      if (!clang) execute(directory, file, recipe.expectedLinux);
    });
    await t.test('las ediciones cambian el resultado y A64 sin SIMD rechaza el opcode NEON', async () => {
      for (const [leaf, before, after, status] of [
        ['fp-a64', 'fmul s2, s0, s1', 'fadd s2, s0, s1', 1],
        ['neon', '.word 11, 22, 33, 44', '.word 11, 22, 33, 45', 1],
        ['exclusivos', '    clrex\n', '', 1],
        ['barreras', 'mov w2, #42', 'mov w2, #41', 1],
        ['acceso-eficiente', 'adr x1, par', 'adr x1, par\n    add x1, x1, #1', 1],
        ['rendimiento', 'add w0, w0, w3', 'sub w0, w0, w3', 1],
      ]) {
        const recipe = a64Extensions.find(item => item.id.split('/')[2] === leaf);
        assert.ok(recipe?.code.includes(before), leaf);
        const directory = await mkdtemp(join(parent, 'extension-mutation-'));
        const {file, result} = await build({...recipe, code: recipe.code.replace(before, after)}, directory);
        assert.equal(result.status, 0, result.stderr);
        if (!clang) execute(directory, file, {status, stdout: ''});
      }
      const neon = a64Extensions.find(item => item.id.split('/')[2] === 'neon');
      const directory = await mkdtemp(join(parent, 'extension-nosimd-'));
      await writeFile(join(directory, neon.filename), neon.code.replace('.arch armv8-a', '.arch armv8-a+nosimd') + '\n');
      const result = run(assembler, [...target, ...flags, ...(clang ? ['-c'] : []), neon.filename, '-o', 'no-simd.o'], directory);
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /add\s+v2\.4s/);
    });
    await t.test('dos hilos llaman a la misma rutina exclusiva y conservan los 40000 incrementos',
      {skip: clang && 'Requiere Linux AArch64 con libc y pthread'}, async () => {
        const recipe = a64Extensions.find(item => item.id.split('/')[2] === 'exclusivos');
        const functionFile = recipe.files.find(item => item.filename === 'incrementar.s');
        const directory = await mkdtemp(join(parent, 'extension-threads-'));
        await writeFile(join(directory, functionFile.filename), functionFile.code + '\n');
        const harness = fileURLToPath(new URL('./fixtures/asm-arm-exclusive.c', import.meta.url));
        checked(compiler, ['-march=armv8-a', '-O2', '-static', '-pthread',
          harness, functionFile.filename, '-o', 'incrementos'], directory);
        execute(directory, 'incrementos', {status: 0, stdout: ''});
      });
  });

  for (const recipe of recipes) await t.test(recipe.id, async () => {
    const directory = await mkdtemp(join(parent, 'recipe-'));
    assert.equal(recipe.profile, 'armv8a-a64');
    assert.ok(recipe.expectedLinux);
    const {file, result} = await build(recipe, directory);
    assert.equal(result.status, 0, result.stderr);
    assertElf(await readFile(join(directory, file)), 2);
    if (clang) return;
    execute(directory, file, recipe.expectedLinux);
    if (recipe.id.includes('/adrp/')) {
      const relocations = checked('aarch64-linux-gnu-readelf', ['-rW', 'unit-0.o'], directory);
      assert.match(relocations, /R_AARCH64_ADR_PREL_PG_HI21/);
      assert.match(relocations, /R_AARCH64_ADD_ABS_LO12_NC/);
    }
    if (recipe.id.includes('/read-a64/')) {
      for (const [input, stdout] of [['', ''], ['1234567890', '12345678'], ['A\0B', 'A\0B']]) {
        execute(directory, file, {status: 0, input, stdout});
      }
    }
    if (recipe.id.includes('/qemu-a64/')) {
      const traced = run('qemu-aarch64', ['-cpu', 'cortex-a53', '-strace', './' + file], directory);
      assert.equal(traced.status, 12);
      assert.match(traced.stderr, /\bexit\(12\)/);
    }
    if (recipe.archive) {
      assert.equal(checked('make', ['-s', 'test'], directory), '12\n');
      checked('make', ['-s', 'clean'], directory);
      assert.ok(!existsSync(join(directory, file)) && !existsSync(join(directory, 'main.o')));
    }
  });

  await t.test('las mutaciones detectan ancho W/X, signo, condición, estado del proceso y bytes escritos', async () => {
    for (const [leaf, before, after, status] of [
      ['registros-a64', 'mov w1, #5', 'movk x1, #5', 1],
      ['extension-a64', 'ldrsw x2, [x1]', 'ldr w2, [x1]', 2],
      ['saltos-a64', 'b.eq .Ldatos', 'b.ne .Ldatos', 1],
      ['exit-a64', 'add x0, x0, #5', 'add x0, x0, #9', 16],
      ['write-a64', 'mov w0, #1', 'mov w0, #-1', 1],
      ['pila-a64', 'sub sp, sp, #16', 'sub sp, sp, #8', 2],
    ]) {
      const recipe = recipes.find(item => item.id.split('/')[2] === leaf);
      assert.ok(recipe?.code.includes(before), leaf);
      const directory = await mkdtemp(join(parent, 'mutation-'));
      const {file, result} = await build({...recipe, code: recipe.code.replace(before, after)}, directory);
      assert.equal(result.status, 0, result.stderr);
      assertElf(await readFile(join(directory, file)), 2);
      if (!clang) execute(directory, file, {status, stdout: ''});
    }
  });

  await t.test('el arnés de estadísticas detecta truncamiento de X19, SP alterado y errores de enlace', async () => {
    const project = recipes.find(recipe => recipe.archive === 'estadisticas-a64.zip');
    assert.ok(project);
    const mainABI = [
      'extern int verificar_abi(const int *v, unsigned n);',
      'int main(void) {',
      '    static const int v[] = {7, 5};',
      '    return verificar_abi(v, 2) ? 2 : 0;',
      '}',
    ].join('\n');
    const restore = 'ldp x19, x30, [sp], #16';
    for (const [before, after, status, abiOnly] of [
      [restore, restore + '\n    mov w19, w19', 2, true],
      [restore, restore + '\n    add sp, sp, #8', 2, true],
      ['suma_vector', 'suma_desconocida', null, false],
      ['cbz w1, .Lfin_suma', 'cbnz w1, .Lsumar\n    mov w19, #1\n    b .Lfin_suma', 1, false],
    ]) {
      const library = project.files.find(file => file.filename === 'estadisticas.s');
      assert.ok(library.code.includes(before));
      const files = project.files.map(file => file === library ? {...file, code: file.code.replaceAll(before, after)}
        : abiOnly && file.filename === 'main.c' ? {...file, code: mainABI} : file);
      const directory = await mkdtemp(join(parent, 'abi-'));
      const {file, result} = await build({...project, files}, directory);
      if (status === null) {
        assert.notEqual(result.status, 0);
        assert.match(result.stderr, /undefined (?:reference|symbol)[^\n]*suma_vector/);
      } else {
        assert.equal(result.status, 0, result.stderr);
        assertElf(await readFile(join(directory, file)), 2);
        if (!clang) execute(directory, file, {status, stdout: ''});
      }
    }
  });
});

const qtWheel = process.env.ARM_QTARMSIM_WHEEL;
test('QtARMSim 2.0.4 ejecuta las recetas y reproduce los registros, la RAM y el LCD',
  {skip: !qtWheel && 'Falta ARM_QTARMSIM_WHEEL'}, t => {
    const recipes = groups.find(group => group.key === 'qtarmsim').children.flatMap(note => note.body.examples)
      .filter(recipe => recipe.resultKind !== 'error-enlace');
    const harness = fileURLToPath(new URL('./asm-arm-qtarmsim.native.py', import.meta.url));
    const result = run('python3', [harness, qtWheel], undefined, JSON.stringify(recipes));
    assert.equal(result.status, 0, result.stderr || result.stdout);
    t.diagnostic(result.stdout.trim());
  });
