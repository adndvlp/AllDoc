import {specialized} from './fixtures/content/reference.ts';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import JSZip from 'jszip';
import {parseAsmArmSource} from '../scripts/lib/asm-arm-notes.mjs';
import {catalog, getTopics} from '../src/content/catalog.ts';
import {entries} from '../src/content/search-index.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {searchEntries} from '../src/lib/search.ts';
import {resolvePracticeContext} from '../src/practice/context.ts';

const group = 'lenguajes/asm-arm/aritmetica';
const add = group + '/add';
const basics = [
  ['arquitectura', 'definicion isa cpu load-store conjuntos-instrucciones perfiles memoria-buses isa-abi-entorno'],
  ['representacion', 'definicion bases tamanos sin-signo complemento-a-dos carry-overflow endianness ascii'],
  ['sintaxis', 'definicion operandos etiquetas inmediatos arquitectura-directivas estado-directivas secciones simbolos constantes primer-programa'],
  ['registros', 'definicion registros-generales sp-lr-pc estado nzcv sufijo-s mov mvn nop'],
  ['aritmetica', 'definicion add adc sub sbc rsb cmp cmn mul mla-mls multiplicacion-larga division multiprecision'],
];
const memoryAndFlow = [
  ['bits', 'definicion and orr eor bic tst teq lsl lsr asr ror-rrx mascaras extension rev'],
  ['direccionamiento', 'definicion punteros alineacion ldr str byte halfword carga-signo offset indexado escalado direcciones-literales literal-pool ldm-stm'],
  ['datos', 'definicion datos-numericos cadenas reserva alinear-datos variables vectores matrices estructuras limites'],
  ['control-flujo', 'definicion b-bx eq-ne condiciones-signo condiciones-sin-signo otras-condiciones predicacion if-else while do-while for recorrido busqueda-lineal'],
];
const callsAndProjects = [
  ['subrutinas', 'definicion bl-blx retorno funcion-hoja llamadas-anidadas parametros recursion'],
  ['pila', 'definicion stack-pointer push-pop guardar-lr marco locales alineacion-pila restauracion'],
  ['aapcs32', 'definicion argumentos preservacion argumentos-pila interfaz-publica desde-c llamar-c agregados abi-float'],
  ['herramientas', 'definicion gnu-as enlazado elf reubicaciones inspeccion gdb paso-a-paso diagnosticos gcc-s'],
  ['proyectos', 'definicion archivos include macros externos makefile ordenacion proyecto-vector'],
];
const localEnvironments = [
  ['qtarmsim', 'definicion instalacion inspeccion firmware lcd-virtual division-firmware compatibilidad'],
  ['linux-arm', 'definicion entrada svc exit write read libc errores qemu'],
];
const aarch64Groups = [
  ['aarch64', 'definicion registros-a64 nzcv-a64 inmediatos-a64 aritmetica-a64 multiplicacion-a64 division-a64 logica-a64 desplazamientos-a64 csel saltos-a64'],
  ['aapcs64', 'definicion cargas-a64 extension-a64 adrp pares llamadas-a64 argumentos-a64 preservacion-a64 pila-a64 c-a64'],
  ['linux-aarch64', 'definicion elf64 svc-a64 exit-a64 write-a64 read-a64 qemu-a64 proyecto-a64'],
];

const m3Lessons = 'definicion arranque linker-script vectores-excepcion mmio polling thumb-2 control-thumb2 movw-movt division-thumb2 excepciones'.split(' ');

test('G23 publica ocho fichas con perfiles explícitos y resultados comprobables en el entorno local', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const {groups} = parseAsmArmSource(source);
  const group = groups.at(-1);
  assert.equal(group.key, 'extensiones');
  assert.equal(groups.at(-2).key, 'arduino-due');
  const keys = ['definicion', 'vfp', 'fp-a64', 'neon', 'exclusivos', 'barreras', 'acceso-eficiente', 'rendimiento'];
  assert.deepEqual(group.children.map(({meta}) => meta.id.split('/').at(-1)), keys);
  assert.deepEqual(getTopics('lenguajes').find(topic => topic.id === 'asm-arm').sections.at(-1).concepts
    .map(concept => concept.id.split('/').at(-1)), keys);
  for (const {meta, body} of group.children) {
    const route = '/apuntes/' + meta.id;
    assert.ok(entries.some(entry => entry.href === route), route);
    assert.equal(resolvePracticeContext(route), null);
    assert.ok(body.related?.length >= 2, route);
    if (meta.id.endsWith('/neon')) assert.ok(body.related.includes('lenguajes/asm-arm/extensiones/rendimiento'));
    assert.equal(body.examples.length, 1, route);
    const [example] = body.examples;
    const isVfp = meta.id.endsWith('/vfp');
    assert.equal(example.profile, isVfp ? 'armv6-a32' : 'armv8a-a64');
    assert.equal(example.environment, isVfp ? 'linux-eabi' : 'linux-aarch64');
    assert.equal(example.external, true);
    assert.deepEqual(example.expectedLinux, {status: 0, stdout: ''});
  }
  for (const [query, key] of [['vfpv2', 'vfp'], ['simd neon carriles', 'neon'], ['ldaxr stlxr', 'exclusivos'],
    ['ciclos simulador qemu', 'rendimiento']]) {
    const route = '/apuntes/lenguajes/asm-arm/extensiones/' + key;
    assert.ok(searchEntries(entries, query).some(entry => entry.href === route), query);
  }
  assert.throws(() => parseAsmArmSource(source.replace(
    '.cpu arm1176jzf-s\n.fpu vfpv2', '.cpu cortex-m0\n.fpu vfpv2')), /directivas.*perfil/i);
  assert.throws(() => parseAsmArmSource(source.replace(
    /\.arch armv8-a\n(?=\.text\n\.global _start\n_start:\n    fmov s0)/,
    '.arch armv8-a+nofp\n')), /directivas.*perfil/i);
});

test('G19 publica diez fichas de Arduino Due con Cortex-M3 y práctica local', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const {groups} = parseAsmArmSource(source);
  const index = groups.findIndex(group => group.key === 'arduino-due');
  assert.ok(index > 0, 'Falta el grupo Arduino Due');
  assert.equal(groups[index - 1].key, 'raspberry-pi');
  assert.deepEqual(groups[index].children.map(({meta}) => meta.id.split('/').at(-1)),
    'definicion entorno pio systick nvic contexto-m handler temporizadores dma proyecto-due'.split(' '));
  for (const {meta, body} of groups[index].children) {
    const path = '/apuntes/' + meta.id;
    assert.ok(entries.some(entry => entry.href === path), path);
    assert.equal(resolvePracticeContext(path), null);
    assert.equal(body.examples.length, 1);
    const [example] = body.examples;
    assert.equal(example.profile, 'armv7m-thumb');
    assert.equal(example.environment, 'arduino-due');
    assert.equal(example.external, true);
    assert.equal(example.expectedLinux, undefined);
  }
  assert.ok(searchEntries(entries, 'atsam3x8e pulsador pc23')
    .some(entry => entry.href === '/apuntes/lenguajes/asm-arm/arduino-due/proyecto-due'));
});

test('el proyecto Arduino Due conserva el mapa, los vectores y los seis archivos del ZIP', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const example = parseAsmArmSource(source).groups.find(group => group.key === 'arduino-due')
    ?.children.find(({meta}) => meta.id.endsWith('/proyecto-due'))?.body.examples[0];
  assert.equal(example?.archive, 'arduino-due.zip');
  const files = [example, ...example.files];
  const archive = await JSZip.loadAsync(await readFile(new URL('../static/practice/asm-arm/' + example.archive, import.meta.url)));
  assert.deepEqual(files.map(file => file.filename).sort(), ['Makefile', 'README.md', 'memory.ld', 'pio.s', 'start.s', 'systick.s']);
  assert.deepEqual(Object.keys(archive.files).sort(), files.map(file => 'arduino-due/' + file.filename).sort());
  for (const file of files) assert.equal(await archive.file('arduino-due/' + file.filename).async('string'), file.code + '\n');
  const readme = files.find(file => file.filename === 'README.md').code;
  assert.match(readme, /ATSAM3X8E/);
  assert.match(readme, /D13[^\n]*PB27/);
  assert.match(readme, /D7[^\n]*PC23/);
  assert.match(readme, /1200/);
  assert.match(readme, /bossac.*-U false -e -w -v -b due\.bin -R/);
  assert.match(files.find(file => file.filename === 'memory.ld').code, /0x00080000/);
  const divider = source.indexOf('## Arduino Due ATSAM3X8E');
  const project = source.slice(divider);
  assert.throws(() => parseAsmArmSource(source.slice(0, divider) + project.replace(/\n```ld memory\.ld\n[\s\S]*?\n```\n/, '\n')), /memory\.ld/);
  assert.throws(() => parseAsmArmSource(source.slice(0, divider) + project.replace('.cpu cortex-m3', '.cpu cortex-m0')), /directivas.*perfil/i);
});

test('G18 publica las diez fichas de Raspberry Pi Zero como práctica local BCM2835', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const {groups} = parseAsmArmSource(source);
  const index = groups.findIndex(group => group.key === 'raspberry-pi');
  assert.ok(index > 0, 'Falta el grupo Raspberry Pi BCM2835');
  assert.equal(groups[index - 1].key, 'bare-metal');
  assert.deepEqual(groups[index].children.map(({meta}) => meta.id.split('/').at(-1)),
    'definicion placa imagen gpio led-pulsador timer irq-fiq contexto vector-retorno proyecto-led'.split(' '));
  for (const {meta, body} of groups[index].children) {
    const path = '/apuntes/' + meta.id;
    assert.ok(entries.some(entry => entry.href === path), path);
    assert.equal(resolvePracticeContext(path), null);
    assert.equal(body.examples.length, 1);
    const [example] = body.examples;
    assert.equal(example.external, true);
    assert.equal(example.profile, 'armv6-a32');
    assert.equal(example.environment, 'raspi-bcm2835');
    assert.equal(example.expectedLinux, undefined);
  }
  const path = '/apuntes/lenguajes/asm-arm/raspberry-pi/proyecto-led';
  assert.ok(searchEntries(entries, 'gpio17 gpio27 bcm2835').some(entry => entry.href === path));
});

test('el proyecto BCM2835 identifica la placa y sus pines y descarga los siete archivos exactos', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const example = parseAsmArmSource(source).groups.find(group => group.key === 'raspberry-pi')
    ?.children.find(({meta}) => meta.id.endsWith('/proyecto-led'))?.body.examples[0];
  assert.equal(example?.archive, 'raspi-bcm2835.zip');
  const files = [example, ...example.files];
  const archive = await JSZip.loadAsync(await readFile(new URL('../static/practice/asm-arm/' + example.archive, import.meta.url)));
  assert.deepEqual(files.map(file => file.filename).sort(),
    ['Makefile', 'README.md', 'config.txt', 'gpio.s', 'memory.ld', 'start.s', 'timer.s']);
  assert.deepEqual(Object.keys(archive.files).sort(), files.map(file => 'raspi-bcm2835/' + file.filename).sort());
  for (const file of files) assert.equal(await archive.file('raspi-bcm2835/' + file.filename).async('string'), file.code + '\n');
  const readme = files.find(file => file.filename === 'README.md').code;
  assert.match(readme, /Raspberry Pi Zero v1\.3/);
  assert.match(readme, /GPIO17[^\n]*pin 11/);
  assert.match(readme, /GPIO27[^\n]*pin 13/);
  assert.match(readme, /0x20200000[^\n]*0x20003000[^\n]*0x2000B200/);
  assert.match(files.find(file => file.filename === 'config.txt').code, /^kernel_address=0x8000$/m);
  assert.match(files.find(file => file.filename === 'memory.ld').code, /0x00008000/);
  assert.throws(() => parseAsmArmSource(source.replace(/\n```ld memory\.ld\n[\s\S]*?\n```\n/, '\n')), /memory\.ld/);
});

test('G17 publica Cortex-M3 y mantiene la práctica de Stellaris en su entorno', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const {groups} = parseAsmArmSource(source);
  const index = groups.findIndex(group => group.key === 'bare-metal');
  assert.ok(index > 0, 'Falta el grupo de Cortex-M3');
  assert.equal(groups[index - 1].key, 'linux-aarch64');
  const topic = getTopics('lenguajes').find(item => item.id === 'asm-arm');
  const concepts = topic.sections[index].concepts;
  assert.deepEqual(concepts.map(concept => concept.id.split('/').at(-1)), m3Lessons);
  for (const {meta, body} of groups[index].children) {
    const path = '/apuntes/' + meta.id;
    assert.ok(entries.some(entry => entry.href === path), path);
    assert.equal(resolvePracticeContext(path), null);
    assert.equal(body.examples.length, 1);
    const [example] = body.examples;
    assert.equal(example.external, true);
    assert.equal(example.profile, 'armv7m-thumb');
    assert.equal(example.environment, 'stellaris-lm3s6965');
    assert.match(example.code, /^\.cpu cortex-m3\n\.thumb$/m);
    assert.equal(example.expectedLinux, undefined);
  }
  const search = searchEntries(entries, 'cortex-m3 linker script');
  assert.ok(search.some(item => item.href === '/apuntes/lenguajes/asm-arm/bare-metal/linker-script'));
});

test('el parser detecta Cortex-M3 rotulado con A32 y exige el mapa del proyecto de arranque', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const mislabeled = source.replace('**Perfil** `armv6-a32`', '**Perfil** `armv7m-thumb`')
    .replace('**Entorno** `linux-eabi`', '**Entorno** `cpu`').replace('**Estado Linux** 7\n', '');
  assert.throws(() => parseAsmArmSource(mislabeled), /directivas.*perfil/i);

  const start = source.indexOf('## Bare metal y Cortex-M3');
  assert.ok(start > 0, 'Falta el proyecto de arranque');
  const map = /\n```ld memoria\.ld\n[\s\S]*?\n```\n/;
  assert.match(source.slice(start), map);
  assert.throws(() => parseAsmArmSource(source.slice(0, start) + source.slice(start).replace(map, '\n')), /memoria\.ld/);
  assert.throws(() => parseAsmArmSource(source.slice(0, start) + source.slice(start).replace('stellaris-lm3s6965', 'raspi-bcm2835')),
    /perfil incompatible/i);
});

test('el ZIP de Cortex-M3 contiene los mismos cuatro archivos que la ficha de arranque', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const startup = parseAsmArmSource(source).groups.find(group => group.key === 'bare-metal')
    ?.children.find(note => note.meta.id.endsWith('/arranque'))?.body.examples[0];
  assert.equal(startup?.archive, 'arranque-cortex-m3.zip');
  const files = [startup, ...startup.files];
  assert.deepEqual(files.map(file => file.filename).sort(), ['Makefile', 'ejercicio.s', 'memoria.ld', 'reset.s']);
  const zip = await JSZip.loadAsync(await readFile(new URL('../static/practice/asm-arm/' + startup.archive, import.meta.url)));
  assert.deepEqual(Object.keys(zip.files).sort(), files.map(file => 'arranque-cortex-m3/' + file.filename).sort());
  for (const file of files) assert.equal(await zip.file('arranque-cortex-m3/' + file.filename).async('string'), file.code + '\n');
});

test('B5 publica las 29 fichas AArch64 en orden, con búsqueda y recetas locales', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'asm-arm');
  const offset = basics.length + memoryAndFlow.length + callsAndProjects.length + localEnvironments.length;
  const sections = topic.sections.slice(offset, offset + aarch64Groups.length);
  assert.deepEqual(sections.map(section => [section.id,
    section.concepts.filter(specialized).map(concept => concept.id.split('/').at(-1)).join(' ')]), aarch64Groups);
  assert.ok(sections.every(section => section.collapsed));
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const {groups} = parseAsmArmSource(source);
  for (const group of groups.filter(group => aarch64Groups.some(([key]) => key === group.key))) {
    for (const {meta, body} of group.children) {
      const path = '/apuntes/' + meta.id;
      assert.ok(entries.some(entry => entry.href === path), path);
      assert.equal(resolvePracticeContext(path), null);
      assert.ok(body.examples.length);
      for (const example of body.examples) {
        assert.equal(example.external, true);
        assert.equal(example.profile, 'armv8a-a64');
        assert.equal(example.environment, 'linux-aarch64');
        assert.match(example.code, /^\.arch armv8-a$/m);
        assert.doesNotMatch(example.code, /^\s*\.(?:thumb|arm)\b|\br7\b/m);
        assert.ok(Number.isInteger(example.expectedLinux.status), example.id);
      }
    }
  }
  for (const [query, leaf] of [['arm64', 'aarch64/definicion'], ['b.eq', 'aarch64/saltos-a64']]) {
    assert.ok(searchEntries(entries, query).some(item => item.href === '/apuntes/lenguajes/asm-arm/' + leaf), query);
  }
});

test('el parser rechaza una receta A32 rotulada Linux AArch64', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const mislabeled = source.replace('**Perfil** `armv6-a32`', '**Perfil** `armv8a-a64`')
    .replace('**Entorno** `linux-eabi`', '**Entorno** `linux-aarch64`');
  assert.throws(() => parseAsmArmSource(mislabeled), /directivas.*perfil/i);
});

test('AArch64 conserva el resultado entero completo y comparte el main de estadísticas con A32', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const examples = parseAsmArmSource(source).groups.flatMap(group => group.children.flatMap(note => note.body.examples));
  const a32 = examples.find(example => example.archive === 'estadisticas-a32.zip');
  const a64 = examples.find(example => example.archive === 'estadisticas-a64.zip');
  const width = examples.find(example => example.id.startsWith('asm-arm/aapcs64/c-a64/'));
  assert.deepEqual(width?.expectedLinux, {status: 0, stdout: '9007199254741005\n'});
  const observed = width.expectedLinux.stdout.trim();
  assert.notEqual(String(Number(observed)), observed, 'La salida debe detectar una conversión con pérdida a Number');
  assert.equal(a64?.files.find(file => file.filename === 'main.c')?.code, a32.files.find(file => file.filename === 'main.c').code);
  assert.deepEqual(a64?.expectedLinux, {status: 0, stdout: '12\n'});
  const zip = await JSZip.loadAsync(await readFile(new URL('../static/practice/asm-arm/estadisticas-a64.zip', import.meta.url)));
  const prefix = 'estadisticas-a64/';
  const files = [a64, ...a64.files];
  assert.deepEqual(Object.keys(zip.files).sort(), files.map(file => prefix + file.filename).sort());
  for (const file of files) assert.equal(await zip.file(prefix + file.filename).async('string'), file.code + '\n');
});

test('B3 publica 42 fichas y lleva al proyecto ASM+C desde la búsqueda', () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'asm-arm');
  const offset = basics.length + memoryAndFlow.length;
  const sections = topic.sections.slice(offset, offset + callsAndProjects.length);
  assert.deepEqual(sections.map(section => [section.id,
    section.concepts.filter(specialized).map(concept => concept.id.split('/').at(-1)).join(' ')]), callsAndProjects);
  assert.ok(sections.every(section => section.collapsed));
  const route = '/apuntes/lenguajes/asm-arm/proyectos/proyecto-vector';
  assert.ok(searchEntries(entries, 'biblioteca de estadísticas').some(item => item.href === route));
  assert.equal(resolvePracticeContext(route), null);
});

test('B4 publica las 16 fichas de QtARMSim y Linux EABI con sus dos entornos locales', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const groups = parseAsmArmSource(source).groups.filter(group => localEnvironments.some(([key]) => group.key === key));
  const topic = getTopics('lenguajes').find(item => item.id === 'asm-arm');
  const offset = basics.length + memoryAndFlow.length + callsAndProjects.length;
  assert.deepEqual(topic.sections.slice(offset, offset + localEnvironments.length).map(section => [section.id,
    section.concepts.filter(specialized).map(concept => concept.id.split('/').at(-1)).join(' ')]), localEnvironments);
  assert.equal(groups.length, 2);
  for (const group of groups) {
    const qt = group.key === 'qtarmsim';
    for (const {meta, body} of group.children) {
      const path = '/apuntes/' + meta.id;
      assert.ok(entries.some(entry => entry.href === path));
      assert.equal(resolvePracticeContext(path), null);
      for (const example of body.examples) {
        assert.equal(example.external, true);
        assert.equal(example.profile, qt ? 'armv6m-thumb' : 'armv6-a32');
        assert.equal(example.environment, qt ? 'qtarmsim' : 'linux-eabi');
        if (qt) {
          assert.equal(example.expectedLinux, undefined);
          assert.doesNotMatch(example.code, /^\s*svc\b/m);
        } else {
          assert.ok(Number.isInteger(example.expectedLinux.status), example.id);
          assert.doesNotMatch(example.code, /\b(?:wfi|sdivide|printString)\b/);
        }
      }
    }
  }
  for (const [query, leaf] of [['lcd virtual qtarmsim', 'qtarmsim/lcd-virtual'], ['linux arm read eof', 'linux-arm/read']]) {
    assert.ok(searchEntries(entries, query).some(item => item.href === '/apuntes/lenguajes/asm-arm/' + leaf), query);
  }
});

test('read declara sus bytes de entrada y el generador exige estado de Linux', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const parseRead = markdown => parseAsmArmSource(markdown).groups.find(group => group.key === 'linux-arm')
    ?.children.find(note => note.meta.id.endsWith('/read'))?.body.examples[0];
  assert.deepEqual(parseRead(source)?.expectedLinux, {status: 0, stdout: 'ARM\n', input: 'ARM\n'});
  assert.throws(() => parseRead(source.replace('**Entrada Linux** "ARM\\n"', '**Entrada Linux** 17')), /Entrada Linux inválida/);
  assert.throws(() => parseRead(source.replace('**Estado Linux** 0\n**Entrada Linux** "ARM\\n"', '**Entrada Linux** "ARM\\n"')),
    /Estado Linux inválido o ausente.*linux-arm\/read/);
});

test('el proyecto ASM+C publica sus archivos juntos, con salida 12 y una receta de prueba', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const parseProject = markdown => parseAsmArmSource(markdown).groups.find(item => item.key === 'proyectos')
    ?.children.find(item => item.meta.id.endsWith('/proyecto-vector'))?.body.examples[0];
  const example = parseProject(source);
  assert.ok(example, 'Falta el proyecto de estadísticas');
  assert.equal(example.filename, 'arranque.s');
  assert.deepEqual(example.files.map(file => [file.filename, file.language]), [
    ['main.c', 'c'], ['estadisticas.s', 'asm'], ['verificar-abi.s', 'asm'], ['Makefile', 'makefile'],
  ]);
  assert.deepEqual(example.expectedLinux, {status: 0, stdout: '12\n'});
  assert.equal(example.archive, 'estadisticas-a32.zip');
  assert.match(example.commands, /make test/);
  assert.equal(example.external, true);
  const zip = await JSZip.loadAsync(await readFile(new URL(`../static/practice/asm-arm/${example.archive}`, import.meta.url)));
  const folder = example.archive.slice(0, -4);
  const files = [example, ...example.files];
  assert.deepEqual(Object.keys(zip.files).sort(), files.map(file => `${folder}/${file.filename}`).sort());
  for (const file of files) assert.equal(await zip.file(`${folder}/${file.filename}`).async('string'), file.code + '\n');
  assert.throws(() => parseProject(source.replace('```c main.c', '```c ../main.c')), /archivo auxiliar inválido/i);
  assert.throws(() => parseProject(source.replace('```asm verificar-abi.s', '```asm estadisticas.s')), /archivo repetido/i);
});

test('B1 publica los cinco grupos y sus 48 fichas en el orden del SDD', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'asm-arm');
  assert.deepEqual(topic.sections.slice(0, basics.length).map(section => [section.id,
    section.concepts.filter(specialized).map(concept => concept.id.split('/').at(-1)).join(' ')]), basics);
  for (const [query, leaf] of [['A32 T32 A64', 'arquitectura/conjuntos-instrucciones'],
    ['complemento a dos ARM', 'representacion/complemento-a-dos'],
    ['thumb_func', 'sintaxis/estado-directivas'], ['NZCV ARM', 'registros/nzcv'], ['SMULL', 'aritmetica/multiplicacion-larga']]) {
    const route = '/apuntes/lenguajes/asm-arm/' + leaf;
    assert.ok(searchEntries(entries, query).some(item => item.href === route), query);
    assert.equal(resolvePracticeContext(route), null);
  }
});

test('B2 publica las 51 fichas en orden y la búsqueda de ldr = lleva a la pseudoinstrucción', () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'asm-arm');
  for (const [index, [key, leaves]] of memoryAndFlow.entries()) {
    const section = topic.sections[basics.length + index];
    assert.equal(section?.id, key);
    assert.deepEqual(section.concepts.filter(specialized).map(concept => concept.id), leaves.split(' ').map(leaf => `lenguajes/asm-arm/${key}/${leaf}`));
    assert.ok(section.collapsed);
  }
  const route = '/apuntes/lenguajes/asm-arm/direccionamiento/direcciones-literales';
  assert.ok(searchEntries(entries, 'ldr =').slice(0, 5).some(item => item.href === route));
  assert.equal(resolvePracticeContext(route), null);
});

test('las fichas de signo, endian y vector declaran datos y resultados comprobables', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const examples = new Map(parseAsmArmSource(source).groups
    .flatMap(section => section.children.flatMap(note => note.body.examples)).map(example => [example.id, example]));
  for (const [id, input] of [
    ['direccionamiento/carga-signo/comparar-los-tres-bytes', '.byte 0x80, 0xff, 0x7f'],
    ['datos/datos-numericos/verificar-orden-de-bytes', '.word 0x12345678'],
    ['control-flujo/recorrido/analizar-vector', '.word -3, 7, 0, -1, 7, 2'],
  ]) {
    const example = examples.get('asm-arm/' + id);
    assert.ok(example, id);
    assert.ok(example.code.includes(input), id);
    assert.equal(example.expectedLinux.status, id.endsWith('analizar-vector') ? 12 : 0);
  }
  const vector = examples.get('asm-arm/control-flujo/recorrido/analizar-vector');
  assert.match(vector.code, /cmp r2, #0\s+beq observar[\s\S]*?ldr r0, \[r1\]/);
  assert.match(vector.textOutput, /r3.*12.*r4.*−3.*r5.*3.*r6.*1/);
});

test('ASM ARM publica la Definición y ADD/ADDS en Lenguajes con sus propias rutas', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'asm-arm');
  assert.ok(topic, 'ASM ARM aparece en Lenguajes');
  assert.equal(topic.label, 'ASM ARM');
  const section = topic.sections.find(item => item.id === 'aritmetica');
  assert.equal(section.collapsed, true);
  assert.deepEqual(section.concepts.slice(0, 2).map(item => item.id), [group + '/definicion', add]);
  const menu = createSidebars(catalog).lenguajes.find(item => item.label === topic.label);
  assert.equal(menu.collapsed, true);
  const menuGroup = menu.items.find(item => item.label === 'Aritmética entera');
  assert.equal(menuGroup.collapsed, true);
  assert.deepEqual(menuGroup.items.slice(0, 2).map(item => item.id), [group + '/definicion', add]);
  const route = '/apuntes/' + add;
  assert.equal(entries.filter(item => item.href === route).length, 1);
  assert.ok(searchEntries(entries, 'ADDS').some(item => item.href === route));
  assert.equal(resolvePracticeContext(route), null);
  assert.match(await readFile(new URL('../docs/' + add + '.mdx', import.meta.url), 'utf8'), /AsmArmCourseCard/);
});

test('la ficha ADD conserva la identidad y exige un perfil y un entorno compatibles', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const find = markdown => parseAsmArmSource(markdown).groups.find(item => item.key === 'aritmetica')
    .children.find(item => item.meta.id === add).body.examples[0];
  const example = find(source);
  assert.equal(example.id, 'asm-arm/aritmetica/add/sumar-dos-enteros');
  assert.equal(find(source.replace('#### Sumar dos enteros', '#### Sumar y editar el inmediato')).id, example.id);
  assert.equal(example.profile, 'armv6-a32');
  assert.equal(example.environment, 'linux-eabi');
  assert.equal(example.filename, 'main.s');
  assert.equal(example.external, true);
  assert.match(example.code, /add r0, r0, #5/);
  assert.match(example.textOutput, /estado 12.*estado 16/);
  assert.deepEqual(example.expectedLinux, {status: 12, stdout: ''});
  assert.throws(() => find(source.replace('**Estado Linux** 12\n**Evidencia** La ficha muestra estados esperados.',
    '**Evidencia** La ficha muestra estados esperados.')), /Estado Linux inválido o ausente/);
  assert.throws(() => find(source.replaceAll('armv6-a32', 'armv6m-thumb')), /perfil incompatible/);
  assert.throws(() => find(source.replace('`definicion`', '`inicio`')), /Clave de Definición inválida/);
  assert.throws(() => find(source.replaceAll('`main.s`', '`../main.s`')), /Ejemplo ARM incompleto/);
});

test('el parser rechaza fuente A32 rotulada Cortex-M0 incluso con un entorno CPU válido', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const mislabeled = source.replace('**Perfil** `armv6-a32`', '**Perfil** `armv6m-thumb`')
    .replace('**Entorno** `linux-eabi`', '**Entorno** `cpu`');
  assert.throws(() => parseAsmArmSource(mislabeled), /directivas.*perfil/i);
});
