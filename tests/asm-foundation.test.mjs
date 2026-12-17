import {specialized} from './fixtures/content/reference.ts';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import JSZip from 'jszip';
import {parseAsmSource} from '../scripts/lib/asm-notes.mjs';
import {asmFamilyCases, editAsmSource} from '../scripts/lib/asm-family-cases.ts';
import {filesUnder} from '../scripts/lib/baseline.ts';
import {catalog, getTopics} from '../src/content/catalog.ts';
import {entries} from '../src/content/search-index.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {searchEntries} from '../src/lib/search.ts';
import {createPersonalLibrary} from '../src/lib/personal-library.ts';
import {resolvePracticeContext} from '../src/practice/context.ts';

const asmId = 'lenguajes/asm';
const id = asmId + '/transferencia/mov';
const path = '/apuntes/' + id;
const helloId = asmId + '/herramientas/primer-programa';
const practiceNotes = new Set([helloId, ...asmFamilyCases.map(({note}) => asmId + '/' + note)]);
const compiled = parseAsmSource(await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8'));
const beginnerGroups = [
  ['fundamentos', ['definicion', 'cpu-isa', 'arquitecturas', 'modos', 'bases', 'tamanos', 'enteros', 'little-endian']],
  ['herramientas', ['definicion', 'instalacion', 'nasm', 'ensamblado-enlace', 'primer-programa', 'gdb', 'inspeccion', 'diagnosticos']],
  ['sintaxis', ['definicion', 'operandos', 'etiquetas', 'literales', 'bits-default', 'global-extern', 'secciones']],
];
const registerAndMemoryGroups = [
  ['registros', ['definicion', 'gpr', 'subregistros', 'rex', 'rip-eip', 'rsp-rbp', 'flags', 'carry-overflow', 'flags-estado', 'segmentos']],
  ['memoria', ['definicion', 'secciones-memoria', 'datos-inicializados', 'reserva', 'constantes', 'times', 'alineacion', 'permisos', 'texto']],
  ['transferencia', ['definicion', 'mov', 'movzx', 'movsx-movsxd', 'lea', 'xchg', 'inmediato-registro', 'indirecto', 'base-indice', 'rip-relativo', 'tamano-operando']],
];
const arithmeticAndBitGroups = [
  ['aritmetica', ['definicion', 'add', 'adc', 'sub', 'sbb', 'inc-dec', 'neg', 'mul', 'imul', 'div', 'idiv', 'extension-acumulador', 'extension-dividendo', 'multiprecision']],
  ['bits', ['definicion', 'and', 'or', 'xor', 'not', 'shl-sal', 'shr', 'sar', 'rol-ror', 'rcl-rcr', 'mascaras', 'bt', 'bsf-bsr']],
];
const controlAndStackGroups = [
  ['control', ['definicion', 'cmp', 'test', 'jmp', 'jcc-igualdad', 'jcc-signo', 'jcc-sin-signo', 'jcc-flags', 'setcc', 'cmovcc', 'loop', 'if-else', 'while', 'for', 'switch']],
  ['pila', ['definicion', 'push', 'pop', 'call', 'ret', 'stack-frame', 'enter-leave', 'guardar-registros', 'recursion']],
];
const structureAndStringGroups = [
  ['estructuras', ['definicion', 'punteros', 'arreglos', 'recorrido', 'matrices', 'struc', 'padding', 'busqueda-ordenacion', 'limites']],
  ['cadenas', ['definicion', 'longitud', 'df', 'movs', 'lods', 'stos', 'cmps', 'scas', 'rep', 'solapamiento']],
];
const linuxIoGroup = [
  ['entrada-salida', ['definicion', 'syscall', 'write', 'read', 'exit', 'int-80', 'errores', 'entero-texto', 'texto-entero', 'archivos', 'consola']],
];
const abiGroup = [
  ['abi', ['definicion', 'sysv-amd64', 'registros-abi', 'argumentos', 'stack-abi', 'sysv-i386', 'asm-desde-c', 'c-desde-asm', 'variadicas', 'gcc-s', 'ms-x64', 'cpp']],
];
const modulesGroup = [['modulos', ['definicion', 'define-assign', 'macro', 'condicional-repeticion', 'include',
  'etiquetas-macro', 'objetos', 'relocaciones', 'bibliotecas']]];
const numericalGroups = [
  ['flotante', ['definicion', 'ieee-754', 'redondeo', 'x87', 'fld-fstp', 'aritmetica-x87', 'comparar-x87', 'xmm',
    'aritmetica-sse', 'comparar-sse', 'cvt', 'tolerancia']],
  ['simd', ['definicion', 'escalar-vector', 'cpuid', 'movdqu-movdqa', 'paddd', 'logica-simd', 'avx-avx2', 'xgetbv', 'colas']],
];
const platformGroups = [
  ['dialectos', ['definicion', 'nasm-gas', 'att', 'masm', 'formatos', 'windows', 'linux-i386']],
  ['sistema', ['definicion', 'excepciones', 'int-iret', 'in-out', 'nop-ud2', 'memoria-virtual', 'fallos', 'optimizacion']],
];
const projectGroup = [['ejercicios', ['definicion', 'estadisticas', 'conversor', 'ordenacion', 'comparacion']]];

test('INT e IRET enlaza a la receta de la ABI i386 y el generador rechaza destinos huérfanos', async () => {
  const source = await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8');
  const links = 'lenguajes/asm/entrada-salida/int-80';
  const system = compiled.groups.find(group => group.key === 'sistema');
  const note = system.children.find(({meta}) => meta.id === asmId + '/sistema/int-iret');
  assert.deepEqual(note.body.related, [links]);
  assert.throws(() => parseAsmSource(source.replace('**Ver también** `entrada-salida/int-80`',
    '**Ver también** `entrada-salida/ausente`')), /Enlace ASM sin destino.*entrada-salida\/ausente/);
});

test('el buscador prioriza los mnemónicos exactos sobre prefijos de palabras', () => {
  for (const [query, target] of [
    ['JE', 'control/jcc-igualdad'], ['JZ', 'control/jcc-igualdad'],
    ['JA', 'control/jcc-sin-signo'], ['JG', 'control/jcc-signo'],
    ['MOV', 'transferencia/mov'], ['MOVZX', 'transferencia/movzx'],
  ]) {
    assert.equal(searchEntries(entries, query)[0]?.id, asmId + '/' + target, query);
  }
});

test('el inventario ASM coincide con sus MDX, índice, colecciones y recetas comprobadas', async () => {
  const notes = compiled.groups.flatMap(group => group.children);
  const ids = notes.map(({meta}) => meta.id);
  const indexed = entries.filter(entry => entry.id.startsWith(asmId + '/'));
  assert.equal(compiled.groups.length, 20);
  assert.equal(ids.length, 196);
  assert.deepEqual(indexed.filter(specialized).map(entry => entry.id), ids);
  const docs = await filesUnder('docs/' + asmId);
  const documented = docs.filter(file => file.endsWith('.mdx')).map(file => file.replaceAll('\\', '/').slice(5, -4));
  assert.deepEqual(documented.sort(), indexed.map(entry=>entry.id).sort());

  const allRecipes = notes.flatMap(({body}) => body.examples);
  const expected = ['asm/herramientas/primer-programa/hola-asm-elf64',
    ...asmFamilyCases.map(({note, example}) => `asm/${note}/${example}`)];
  assert.deepEqual(allRecipes.filter(recipe => !recipe.external).map(recipe => recipe.id).sort(), expected.sort());
  for (const {note, example, edits} of asmFamilyCases) {
    const recipe = findExample(`${note}/${example}`);
    assert.notEqual(editAsmSource(recipe.code, edits), recipe.code);
  }

  const stats = asmId + '/ejercicios/estadisticas';
  const entriesByRoute = indexed.map(entry => ({id: entry.id, slug: entry.href}));
  const values = new Map();
  const storage = {getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value)};
  const library = createPersonalLibrary(entriesByRoute);
  library.hydrate(storage);
  library.activateRoute('/apuntes/' + stats);
  library.toggleFavorite(stats);
  library.activateRoute('/apuntes/' + stats + '/');
  const restored = createPersonalLibrary(entriesByRoute);
  restored.hydrate(storage);
  assert.deepEqual(restored.getSnapshot().favorites, [stats]);
  assert.deepEqual(restored.getSnapshot().recents.map(({conceptId}) => conceptId), [stats]);
});

test('el cierre editorial publica cinco ejercicios y encuentra las estadísticas del vector', async () => {
  await assertPublishedGroups(projectGroup, 19);
  const route = '/apuntes/lenguajes/asm/ejercicios/estadisticas';
  assert.ok(searchEntries(entries, 'estadísticas de un vector asm').slice(0, 5).some(item => item.href === route));
});

test('las variantes del vector comparten las salidas y el proyecto C conserva sus archivos', async () => {
  const x64 = findExample('ejercicios/estadisticas/informe-elf64');
  const i386 = findExample('ejercicios/comparacion/informe-elf32');
  for (const recipe of [x64, i386]) {
    assert.match(recipe.textOutput, /n=6 sum=19 min=-7 max=12/);
    assert.match(recipe.textOutput, /n=0 sum=0 min=NA max=NA/);
    assert.match(recipe.commands, /-DCASO=1/);
  }
  assert.equal(x64.external, false);
  assert.equal(i386.external, true);
  assert.equal(i386.profile, 'nasm-linux-i386');
  assert.match(i386.code, /cdq\s+add \[resultado \+ 8\], eax\s+adc \[resultado \+ 12\], edx/);
  const harness = findExample('ejercicios/estadisticas/estadisticas-desde-c');
  assert.equal(harness.archive, 'estadisticas-c-asm.zip');
  const files = [harness, ...harness.files];
  assert.deepEqual(files.map(file => file.filename), ['main.asm', 'main.c']);
  assert.match(harness.files[0].code, /verificar\(NULL, 0, 0, 0, 0\)/);
  assert.match(harness.files[0].code, /2147483648/);
  const zip = await JSZip.loadAsync(await readFile(`static/practice/asm/${harness.archive}`));
  assert.deepEqual(Object.keys(zip.files).sort(), files.map(file => `estadisticas-c-asm/${file.filename}`).sort());
  for (const file of files) assert.equal(await zip.file(`estadisticas-c-asm/${file.filename}`).async('string'), file.code + '\n');
});

test('dialectos y sistema publica 15 fichas locales y añade dos fichas de ABI', async () => {
  await assertPublishedGroups(abiGroup, 13);
  await assertPublishedGroups(platformGroups, 17);
  assert.ok(searchEntries(entries, 'MASM ml64').slice(0, 5).some(entry => entry.id === asmId + '/dialectos/masm'));
});

test('los perfiles distinguen GAS, MASM, i386 y las recetas de inspección', async () => {
  const gas = findExample('dialectos/att/cotejar-fuente-destino');
  assert.equal(gas.profile, 'gas-linux-x64');
  assert.equal(gas.filename, 'main.s');
  assert.match(gas.code, /movl \$7, %edi/);
  const masm = findExample('abi/ms-x64/usar-argumentos-win64');
  assert.equal(masm.profile, 'masm-windows-x64');
  assert.equal(masm.commandsLanguage, 'batch');
  assert.match(masm.code, /\[rsp \+ 40\]/);
  assert.match(masm.cSource.code, /sumar_cinco\(1, 2, 3, 4, 5\)/);
  assert.equal(masm.external, true);
  const cpp = findExample('abi/cpp/enlazar-con-cpp');
  assert.deepEqual(cpp.files.map(({filename, language}) => [filename, language]), [['main.cpp', 'cpp']]);
  const rejected = findExample('dialectos/linux-i386/rechazar-r8d');
  assert.equal(rejected.profile, 'nasm-linux-i386');
  assert.equal(rejected.resultKind, 'error-ensamblado');
  const ports = findExample('sistema/in-out/inspeccionar-puertos');
  assert.equal(ports.resultKind, 'inspeccion');
  assert.match(ports.commands, /objdump/);
  assert.doesNotMatch(ports.commands, /\.\/main|\bld -/);
  const source = await readFile('specs/asm.md', 'utf8');
  assert.throws(() => parseAsmSource(source.replace('`gas-linux-x64`', '`nasm-linux-x64`')), /Ejemplo ASM incompleto/);
  assert.throws(() => parseAsmSource(source.replace('```batch\nml64', '```bash\nml64')), /Ejemplo ASM incompleto/);
});

test('punto flotante y SIMD publica 21 fichas locales y permite encontrar XGETBV', async () => {
  await assertPublishedGroups(numericalGroups, 15);
  const target = '/apuntes/lenguajes/asm/simd/xgetbv';
  assert.ok(searchEntries(entries, 'XGETBV').slice(0, 5).some(entry => entry.href === target));
});

test('las recetas distinguen NaN del cero, observan TOP y condicionan el acceso a YMM', () => {
  const zeros = findExample('flotante/ieee-754/ceros-con-signo');
  assert.match(zeros.code, /0x8000000000000000/);
  assert.match(zeros.textOutput, /iguales/);
  const nan = findExample('flotante/comparar-sse/nan-desordenado');
  assert.match(nan.code, /0x7ff8000000000000/);
  assert.match(nan.code, /ucomisd[^\n]*\n\s+jnp/);
  const stack = findExample('flotante/x87/comprobar-pila-equilibrada');
  assert.match(stack.code, /fnstsw ax\s+test ax, 0x3841/);
  const avx2 = findExample('simd/avx-avx2/despachar-avx2-o-sse2');
  assert.match(avx2.code, /cmp ecx, AVX_REQUISITOS\s+jne \.alternativa\s+xor ecx, ecx\s+xgetbv\s+and eax, 6\s+cmp eax, 6\s+jne \.alternativa/);
  assert.match(avx2.code, /cmp r8d, 7\s+jb \.alternativa[\s\S]*bt ebx, 5\s+jnc \.alternativa[\s\S]*vpaddd ymm0/);
  assert.match(avx2.textOutput, /estado 77/);
});

test('preprocesador y módulos publica nueve fichas locales y encuentra relocaciones PIE', async () => {
  await assertPublishedGroups(modulesGroup, 14);
  const route = '/apuntes/lenguajes/asm/modulos/relocaciones';
  assert.ok(searchEntries(entries, 'relocaciones PIE').slice(0, 5).some(entry => entry.href === route));
});

test('el proyecto de módulos conserva rutas, fuentes y Makefile en su ZIP', async () => {
  const project = findExample('modulos/bibliotecas/compilar-biblioteca');
  assert.equal(project.archive, 'modulos-x64.zip');
  assert.deepEqual(project.files.map(file => [file.filename, file.language]), [
    ['lib/math.asm', 'nasm'], ['include/constants.inc', 'nasm'], ['Makefile', 'makefile'],
  ]);
  assert.equal(project.filename, 'main.asm');
  assert.match(project.commands, /make test/);
  const zip = await JSZip.loadAsync(await readFile(`static/practice/asm/${project.archive}`));
  const files = [project, ...project.files];
  assert.deepEqual(Object.keys(zip.files).sort(), files.map(file => `modulos-x64/${file.filename}`).sort());
  for (const file of files) assert.equal(await zip.file(`modulos-x64/${file.filename}`).async('string'), file.code + '\n');
  const source = await readFile('specs/asm.md', 'utf8');
  assert.throws(() => parseAsmSource(source.replace('```nasm lib/math.asm', '```nasm ../math.asm')), /archivo auxiliar inválido/i);
  assert.throws(() => parseAsmSource(source.replace('```nasm lib/math.asm', '```nasm main.asm')), /archivo repetido/i);
});

function findExample(relative) {
  const example = compiled.groups.flatMap(group => group.children.flatMap(note => note.body.examples))
    .find(item => item.id === 'asm/' + relative);
  assert.ok(example, relative);
  return example;
}

test('ASM x86 publica Definición y MOV en el catálogo, el sidebar y el índice real', async () => {
  const asm = getTopics('lenguajes').find(topic => topic.id === 'asm');
  assert.ok(asm, 'ASM x86 aparece en Lenguajes');
  assert.equal(asm.label, 'ASM x86/x64');
  const transfer = asm.sections.find(group => group.id === 'transferencia');
  assert.equal(transfer.collapsed, true);
  assert.deepEqual(transfer.concepts.slice(0, 2).map(concept => concept.label), ['Definición', 'MOV']);
  assert.deepEqual(transfer.concepts.slice(0, 2).map(concept => concept.id), [asmId + '/transferencia/definicion', id]);
  assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === asm.label);
  assert.equal(sidebar.collapsed, true);
  const transferMenu = sidebar.items.find(group => group.label === transfer.label);
  assert.equal(transferMenu.collapsed, true);
  assert.equal(transferMenu.items[1].id, id);
  assert.equal(searchEntries(entries, 'mov')[0]?.href, path);
  assert.equal(resolvePracticeContext(path), null);
  assert.match(await readFile(`docs/${id}.mdx`, 'utf8'), /AsmCourseCard/);
});

test('la fuente ASM usa claves estables, perfiles locales y distingue estados de diagnósticos', async () => {
  const source = await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8');
  const parsed = parseAsmSource(source);
  assert.equal(parsed.bootstrap, undefined);
  const findMove = course => course.groups.find(group => group.key === 'transferencia').children
    .find(note => note.meta.id === id).body.examples[0];
  const example = findMove(parsed);
  assert.equal(example.id, 'asm/transferencia/mov/escritura-eax-64');
  assert.equal(example.profile, 'nasm-linux-x64');
  assert.equal(example.filename, 'main.asm');
  assert.equal(example.resultKind, 'estado');
  assert.equal(example.external, true);
  assert.match(example.commands, /nasm -f elf64/);
  assert.match(example.textOutput, /Estado de salida 42/);

  const invalidMove = source.replace('mov rax, -1\n    mov eax, 42', 'mov [rax], [rbx]')
    .replace('**Tipo de resultado** `estado`\n**Resultado esperado** Estado de salida 42.',
      '**Tipo de resultado** `error-ensamblado`\n**Resultado esperado** NASM rechaza dos operandos de memoria.');
  const diagnostic = findMove(parseAsmSource(invalidMove));
  assert.equal(diagnostic.id, example.id);
  assert.match(diagnostic.code, /mov \[rax\], \[rbx\]/);
  assert.equal(diagnostic.resultLabel, 'Ver diagnóstico de ensamblado esperado');
  assert.throws(() => parseAsmSource(source.replace('`nasm-linux-x64`', '`arm-linux`')), /Ejemplo ASM incompleto/);
  assert.throws(() => parseAsmSource(source.replace('`definicion`', '`otra-clave`')), /Clave de Definición inválida/);
  const start = source.indexOf('#### Escritura de EAX');
  const end = source.indexOf('\n#', start + 1);
  const duplicate = source.slice(start, end);
  assert.throws(() => parseAsmSource(source.slice(0, end) + '\n' + duplicate + source.slice(end)), /Ejemplo ASM duplicado/);
});

async function assertPublishedGroups(groups, offset) {
  const asm = getTopics('lenguajes').find(topic => topic.id === 'asm');
  assert.deepEqual(asm.sections.slice(offset, offset + groups.length).map(section => section.id), groups.map(([key]) => key));
  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === asm.label);
  for (const [position, [group, leaves]] of groups.entries()) {
    const index = offset + position;
    const expected = leaves.map(leaf => `${asmId}/${group}/${leaf}`);
    const section = asm.sections[index];
    assert.deepEqual(section.concepts.filter(specialized).map(concept => concept.id), expected);
    assert.equal(section.collapsed, true);
    assert.equal(section.concepts[0].label, 'Definición');
    assert.equal(sidebar.items[index].collapsed, true);
    assert.deepEqual(sidebar.items[index].items.filter(specialized).map(item => item.id), expected);
    for (const conceptId of expected) {
      assert.match(await readFile(`docs/${conceptId}.mdx`, 'utf8'), /AsmCourseCard/);
      assert.equal(entries.find(entry => entry.id === conceptId)?.href, '/apuntes/' + conceptId);
      const practice = resolvePracticeContext('/apuntes/' + conceptId);
      assert.equal(practice?.profile.id ?? null, practiceNotes.has(conceptId) ? 'asm-blink-x64' : null);
    }
  }
}

test('ASM publica las 23 fichas de iniciación en su orden canónico', async () => {
  await assertPublishedGroups(beginnerGroups, 0);
  for (const [query, conceptId] of [['hola mundo asm', helloId], ['endianness', asmId + '/fundamentos/little-endian'],
    ['default rel', asmId + '/sintaxis/bits-default'], ['readelf', asmId + '/herramientas/inspeccion']]) {
    assert.ok(searchEntries(entries, query).slice(0, 5).some(entry => entry.id === conceptId), query);
  }
});

test('ASM publica registros, memoria y transferencia con Definición primero y sus rutas en orden', async () => {
  await assertPublishedGroups(registerAndMemoryGroups, 3);
  for (const [query, relative] of [
    ['subregistros asm', 'registros/subregistros'], ['lea', 'transferencia/lea'],
    ['rip relativo', 'transferencia/rip-relativo'], ['resb', 'memoria/reserva'],
  ]) {
    assert.ok(searchEntries(entries, query).slice(0, 5).some(entry => entry.id === asmId + '/' + relative), query);
  }
});

test('el bloque ASM contrasta registros completos, direcciones, bytes y diagnósticos de operandos', () => {
  const widths = findExample('registros/subregistros/escribir-subregistros');
  assert.match(widths.code, /mov ax,[\s\S]+mov al,[\s\S]+mov ah,[\s\S]+mov eax, 42/);
  assert.match(widths.commands, /gdb[\s\S]+p\/x \$rax/);
  assert.match(widths.textOutput, /112233445566bbcc.*11223344556699aa.*000000000000002a/i);
  const zero = findExample('transferencia/movzx/byte-sin-signo');
  assert.match(zero.textOutput, /0x0000000000000080/i);
  const signed = findExample('transferencia/movsx-movsxd/byte-y-dword-con-signo');
  assert.match(signed.textOutput, /0xffffffffffffff80.*0xffffffff80000000.*0x00000000ffffff80/i);
  const lea = findExample('transferencia/lea/direccion-y-lectura');
  assert.match(lea.code, /lea rax, \[rbx \+ 4\][\s\S]+mov ecx, \[rax\]/);
  assert.match(lea.commands, /\$rax - \$rbx/);
  assert.match(lea.textOutput, /07 00 00 00 2a 00 00 00/);
  const rip = findExample('transferencia/rip-relativo/relocacion-rip');
  assert.match(rip.code, /\[rel dato\]/);
  assert.match(rip.commands, /objdump[\s\S]+readelf -r/);
  const invalid = findExample('transferencia/mov/dos-operandos-en-memoria');
  assert.match(invalid.code, /mov dword \[rax\], \[rbx\]/);
  assert.equal(invalid.resultKind, 'error-ensamblado');
  assert.match(findExample('transferencia/mov/copia-con-registro').code, /mov ecx, \[rbx\][\s\S]+mov \[rax\], ecx/);
});

test('ASM publica las 27 fichas de aritmética y bits en el catálogo y el buscador', async () => {
  await assertPublishedGroups(arithmeticAndBitGroups, 6);
  for (const [query, relative] of [
    ['idiv', 'aritmetica/idiv'], ['multiprecisión asm', 'aritmetica/multiprecision'],
    ['rcl', 'bits/rcl-rcr'], ['máscara de bits', 'bits/mascaras'],
  ]) {
    assert.ok(searchEntries(entries, query).slice(0, 5).some(entry => entry.id === asmId + '/' + relative), query);
  }
});

test('la fuente ASM distingue resultados aritméticos, flags y los dos motivos de #DE', () => {
  const add = findExample('aritmetica/add/sumar-en-ocho-bits');
  assert.match(add.code, /mov eax, 0x7f[\s\S]+add al, 1[\s\S]+mov eax, 0xff[\s\S]+add al, 1/);
  assert.match(add.commands, /\$r8 & 0x801[\s\S]+\$r9 & 0x801/);
  assert.match(add.textOutput, /CF=0, OF=1.*CF=1, OF=0/);
  const signed = findExample('aritmetica/idiv/dividir-menos-diecisiete');
  assert.match(signed.code, /mov eax, -17\n    cdq\n    mov ecx, 5\n    idiv ecx/);
  assert.match(signed.textOutput, /cociente -3.*resto -2/i);
  for (const [key, setup] of [['divisor-cero', /xor ecx, ecx/], ['cociente-fuera-de-rango', /mov eax, 0x80000000[\s\S]+mov ecx, -1/]]) {
    const fault = findExample('aritmetica/idiv/' + key);
    assert.equal(fault.resultKind, 'error-ejecucion');
    assert.match(fault.code, setup);
    assert.match(fault.commands, /gdb[\s\S]+SIGFPE[\s\S]+x\/i \$pc/);
    assert.match(fault.textOutput, /#DE.*SIGFPE/);
  }
  assert.match(findExample('aritmetica/multiprecision/suma-de-128-bits').code, /add rax, rbx\n    adc rdx, rcx/);
  assert.match(findExample('bits/sar/desplazar-negativo').textOutput, /-5.*-3/);
  assert.match(findExample('bits/rcl-rcr/girar-con-acarreo').code, /clc[\s\S]+rcl al, 1[\s\S]+rcr al, 1/);
  assert.match(findExample('bits/mascaras/limpiar-activar-alternar').code, /and al,[\s\S]+or al,[\s\S]+xor al,/);
});

test('ASM publica 24 fichas de control de flujo y pila con rutas en orden', async () => {
  await assertPublishedGroups(controlAndStackGroups, 8);
  for (const [query, relative] of [
    ['jcc con signo', 'control/jcc-signo'], ['tabla de saltos asm', 'control/switch'],
    ['stack frame asm', 'pila/stack-frame'], ['factorial asm', 'pila/recursion'],
  ]) {
    assert.ok(searchEntries(entries, query).slice(0, 5).some(entry => entry.id === asmId + '/' + relative), query);
  }
});

test('control y pila comprueban ramas, límites, retorno y preservación de estado', () => {
  const equal = findExample('control/jcc-igualdad/comparar-igual-y-distinto');
  assert.match(equal.code, /cmp eax, 42\n    jne [\s\S]*cmp eax, 41\n    je /);
  const limits = findExample('control/jcc-signo/mismos-bits-dos-ordenes');
  assert.match(limits.code, /mov eax, 0x80000000\n    mov edx, 0x7fffffff[\s\S]*cmp eax, edx\n    jl [\s\S]*\bja /);
  assert.match(limits.textOutput, /menor con signo.*mayor sin signo/i);
  const loop = findExample('control/loop/contar-sin-rebasar-cero');
  assert.match(loop.code, /jrcxz [\s\S]*mov ecx, 3[\s\S]*loop [\s\S]*jecxz /);
  assert.match(findExample('control/while/limite-cero').textOutput, /cero.*una vez/i);
  assert.match(findExample('control/for/sumar-indices').textOutput, /\b6\b/);
  for (const key of ['caso-en-rango', 'indice-negativo']) {
    const branch = findExample('control/switch/' + key);
    assert.match(branch.code, /cmp edi, 2\n    ja por_defecto[\s\S]*movsxd rax, dword \[rbx \+ rdi\*4\][\s\S]*jmp rax/);
  }
  const nested = findExample('pila/call/llamadas-anidadas');
  assert.match(nested.code, /call exterior[\s\S]*sub rsp, 8\n    call interior\n    add rsp, 8[\s\S]*ret/);
  assert.match(nested.commands, /\$rsp - \$r12/);
  const pushed = findExample('pila/push/medir-y-leer-cima');
  assert.match(pushed.commands, /\(unsigned long long\)\$r12 - \(unsigned long long\)\$rsp/);
  const returned = findExample('pila/ret/volver-al-sitio-de-llamada');
  assert.match(returned.code, /mov r10, \[rsp\][\s\S]*ret/);
  assert.match(returned.commands, /\(unsigned long long\)\$r10 - \(unsigned long long\)\$rip/);
  const preserved = findExample('pila/guardar-registros/conservar-rbx');
  assert.match(preserved.code, /push rbx[\s\S]*pop rbx\n    ret/);
  const factorial = findExample('pila/recursion/factorial-acotado');
  assert.match(factorial.code, /xor edi, edi\n    call factorial[\s\S]*mov edi, 5\n    call factorial[\s\S]*cmp edi, 1\n    jbe \.base[\s\S]*dec edi\n    call factorial[\s\S]*\.base:\n    mov eax, 1\n    ret/);
  assert.match(factorial.textOutput, /0! = 1.*5! = 120/);
});

test('ASM publica las 19 fichas de arreglos, estructuras y cadenas con búsqueda y rutas propias', async () => {
  await assertPublishedGroups(structureAndStringGroups, 10);
  for (const [query, relative] of [
    ['matriz asm', 'estructuras/matrices'], ['struc asm', 'estructuras/struc'],
    ['direction flag', 'cadenas/df'], ['copia con solapamiento', 'cadenas/solapamiento'],
  ]) {
    assert.ok(searchEntries(entries, query).slice(0, 5).some(entry => entry.id === asmId + '/' + relative), query);
  }
});

test('arreglos y cadenas documentan límites, desplazamientos y dirección con ejemplos reproducibles', () => {
  for (const [key, sum] of [['vector-base', /suma 19.*mínimo -7.*máximo 12/], ['vector-vacio', /suma 0.*mínimo y máximo ausentes/],
    ['vector-extremos', /suma 2147483646.*mínimo -2147483648.*máximo 2147483647/], ['suma-de-64-bits', /suma 2147483648/]]) {
    const example = findExample('estructuras/recorrido/' + key);
    assert.match(example.code, /test ecx, ecx\n    jz observar[\s\S]+mov r8d, \[rsi\][\s\S]+movsxd rdx, dword \[rsi\]/);
    assert.match(example.textOutput, sum);
  }
  const matrix = findExample('estructuras/matrices/fila-uno-columna-dos');
  assert.match(matrix.textOutput, /20 bytes.*\[1\]\[2\] = 6/);
  assert.match(matrix.code, /imul eax, 3[\s\S]+mov edx, \[rsi \+ rax\]/);
  assert.match(findExample('estructuras/padding/dos-registros-con-relleno').textOutput, /0, 4 y 8/);
  assert.match(findExample('estructuras/limites/validar-antes-de-leer').code, /cmp edi, 6\n    jae \.fuera\n    mov eax, \[rsi \+ rdi\*4\]/);
  assert.match(findExample('cadenas/longitud/contar-bytes-utf8').textOutput, /2 bytes.*1 punto de código/);
  for (const [key, bytes] of [['destino-posterior', /41 41 42 43 44/], ['destino-anterior', /42 43 44 45 45/],
    ['copia-vacia', /41 42 43 44 45/]]) {
    const example = findExample('cadenas/solapamiento/' + key);
    assert.match(example.code, /test rcx, rcx\n    jz observar[\s\S]+std\n    rep movsb\n    cld/);
    assert.match(example.textOutput, bytes);
    assert.match(example.textOutput, /DF = 0/);
  }
});

test('ASM publica Entrada/salida Linux con rutas y alias para las dos ABI', async () => {
  await assertPublishedGroups(linuxIoGroup, 12);
  for (const [query, key] of [
    ['syscall linux x64', 'syscall'], ['int 0x80 elf32', 'int-80'], ['read eof asm', 'read'],
    ['itoa asm', 'entero-texto'], ['atoi asm', 'texto-entero'], ['openat asm', 'archivos'],
  ]) {
    assert.ok(searchEntries(entries, query).slice(0, 5).some(entry => entry.id === asmId + '/entrada-salida/' + key), query);
  }
});

test('entrada/salida separa ELF64 de ELF32 y comprueba cantidades, EOF, errores y decimales', () => {
  const hello64 = findExample('entrada-salida/syscall/hola-elf64');
  const hello32 = findExample('entrada-salida/int-80/hola-elf32');
  assert.equal(hello64.profile, 'nasm-linux-x64');
  assert.match(hello64.code, /^bits 64[\s\S]*mov eax, 1[\s\S]*mov edi, 1[\s\S]*lea rsi, \[rel mensaje\][\s\S]*syscall/);
  assert.match(hello64.commands, /nasm -f elf64[\s\S]*ld -m elf_x86_64/);
  assert.equal(hello32.profile, 'nasm-linux-i386');
  assert.match(hello32.code, /^bits 32[\s\S]*mov eax, 4[\s\S]*mov ebx, 1[\s\S]*mov ecx, mensaje[\s\S]*int 0x80/);
  assert.doesNotMatch(hello32.code, /\bsyscall\b/);
  assert.match(hello32.commands, /nasm -f elf32[\s\S]*ld -m elf_i386[\s\S]*readelf -h/);
  assert.equal(hello64.textOutput, hello32.textOutput);

  const write = findExample('entrada-salida/write/limitar-longitud');
  assert.match(write.code, /mov edx, 4\n    syscall\n    cmp rax, 4/);
  assert.match(write.textOutput, /ABCD.*4 bytes/);
  const read = findExample('entrada-salida/read/leer-datos-y-eof');
  assert.match(read.code, /test rax, rax\n    js \.error\n    jz \.eof\n    mov edx, eax/);
  assert.match(read.commands, /printf 'ABC' \| \.\/main[\s\S]*\.\/main < \/dev\/null/);
  const exit = findExample('entrada-salida/exit/estado-de-42');
  assert.equal(exit.resultKind, 'estado');
  assert.match(exit.textOutput, /estado de salida 42/i);
  assert.match(findExample('entrada-salida/errores/descriptor-invalido').textOutput, /-9.*EBADF/);
  assert.match(findExample('entrada-salida/errores/escribir-todo').code,
    /cmp rax, -4\n    je \.escribir[\s\S]*jle \.error[\s\S]*add rsi, rax\n    sub rdx, rax\n    jnz \.escribir/);
  assert.match(findExample('entrada-salida/entero-texto/formatear-entero-con-signo').textOutput, /-9223372036854775808/);
  const parse = findExample('entrada-salida/texto-entero/parsear-con-limites');
  assert.match(parse.code, /cmp rax, r9[\s\S]*ja \.desborde[\s\S]*imul rax, rax, 10/);
  assert.match(parse.textOutput, /-9223372036854775808.*9223372036854775807.*inválid.*desbordamiento/i);
  const file = findExample('entrada-salida/archivos/abrir-leer-cerrar');
  assert.match(file.code, /mov eax, 257[\s\S]*mov ebx, eax[\s\S]*mov eax, 3\n    mov edi, ebx\n    syscall/);
  assert.match(findExample('entrada-salida/consola/mostrar-color-y-restaurar').commands, /od -An -tx1 -v/);
});

test('ASM publica las diez fichas de ABI y sus alias en el orden del SDD', async () => {
  await assertPublishedGroups(abiGroup, 13);
  for (const [query, key] of [
    ['system v amd64', 'sysv-amd64'], ['cdecl asm', 'sysv-i386'], ['red zone asm', 'stack-abi'],
    ['funciones asm desde c', 'asm-desde-c'], ['printf asm', 'variadicas'], ['gcc -s asm', 'gcc-s'],
  ]) {
    assert.ok(searchEntries(entries, query).slice(0, 5).some(entry => entry.id === asmId + '/abi/' + key), query);
  }
});

test('ABI publica ambos archivos y distingue extremos, registros, pila, cdecl y variádicas', async () => {
  const sum = findExample('abi/asm-desde-c/sumar-vector-desde-c');
  assert.equal(sum.filename, 'sum.asm');
  assert.equal(sum.cSource.filename, 'main.c');
  assert.match(sum.cSource.code, /sum_i32\(NULL, 0\)[\s\S]*INT32_MIN[\s\S]*2147483648/);
  assert.match(sum.code, /test rsi, rsi\n    jz \.fin[\s\S]*movsxd rdx, dword \[rdi\]/);
  assert.match(sum.commands, /gcc .*main\.c sum\.o -o main/);
  assert.match(sum.requirements, /GCC/);
  assert.equal(sum.external, true);

  const args = findExample('abi/argumentos/ocho-enteros');
  assert.match(args.code, /push 8\n    push 7\n    call sumar_ocho\n    add rsp, 16/);
  assert.match(args.code, /mov r10, \[rsp \+ 8\]\n    mov r11, \[rsp \+ 16\]/);
  const stack = findExample('abi/stack-abi/alinear-y-usar-red-zone');
  assert.match(stack.code, /sub rsp, 8[\s\S]*call hoja\n    add rsp, 8[\s\S]*mov dword \[rsp - 8\], 42/);
  assert.match(stack.textOutput, /0 antes de CALL.*8 al entrar/);
  const saved = findExample('abi/registros-abi/preservar-callee-saved');
  assert.match(saved.code, /push rbx\n    push r12[\s\S]*pop r12\n    pop rbx/);
  const i386 = findExample('abi/sysv-i386/restar-cdecl');
  assert.equal(i386.profile, 'nasm-linux-i386');
  assert.match(i386.code, /mov eax, \[esp \+ 4\]\n    sub eax, \[esp \+ 8\]\n    ret/);
  assert.match(i386.commands, /nasm -f elf32[\s\S]*gcc -m32/);
  const printf = findExample('abi/variadicas/printf-entero-y-double');
  assert.match(printf.code, /xor eax, eax\nllamada_entera:\n    call printf wrt \.\.plt/);
  assert.match(printf.code, /movsd xmm0, \[rel valor\]\n    mov eax, 1\nllamada_mixta:\n    call printf wrt \.\.plt/);
  assert.match(findExample('abi/gcc-s/inspeccionar-llamada').commands, /gcc -S -O0 -masm=intel/);

  const markdown = await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8');
  const cFile = '**Archivo C** ' + String.fromCharCode(96) + 'main.c' + String.fromCharCode(96);
  assert.throws(() => parseAsmSource(markdown.replace(cFile, '')), /Ejemplo ASM incompleto/);
  assert.throws(() => parseAsmSource(markdown.replace(cFile, cFile.replace('main.c', '../main.c'))), /Ejemplo ASM incompleto/);
});

test('el primer programa de ASM incluye una receta ELF64 reproducible y las herramientas declaradas', () => {
  const tools = compiled.groups.find(group => group.key === 'herramientas');
  assert.ok(tools, 'Herramientas está en la fuente de ASM');
  const [{code, filename, profile, commands, textOutput, resultKind, external}] = tools.children
    .find(note => note.meta.id === helloId).body.examples;
  assert.equal(filename, 'main.asm');
  assert.equal(profile, 'nasm-linux-x64');
  assert.equal(resultKind, 'salida');
  assert.equal(external, false);
  assert.match(code, /global _start[\s\S]*db 'Hola, ASM',\s*10[\s\S]*_start:[\s\S]*syscall[\s\S]*mov eax, 60/);
  assert.match(commands, /nasm -f elf64 main\.asm -o main\.o\s*&&\s*ld -m elf_x86_64 -o main main\.o\s*&&\s*\.\/main/);
  assert.match(textOutput, /Hola, ASM.*estado de salida 0/i);
  const [{commands: setup}] = tools.children.find(note => note.meta.id.endsWith('/instalacion')).body.examples;
  assert.match(setup, /apt install nasm binutils gdb/);
  assert.match(setup, /nasm -v[\s\S]*ld --version/);
});
