import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {parseAsmSource} from '../scripts/lib/asm-notes.mjs';
import {catalog, getTopics} from '../src/content/catalog.ts';
import {entries} from '../src/content/search-index.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {searchEntries} from '../src/lib/search.ts';
import {resolvePracticeContext} from '../src/practice/context.ts';

const asmId = 'lenguajes/asm';
const id = asmId + '/transferencia/mov';
const path = '/apuntes/' + id;
const helloId = asmId + '/herramientas/primer-programa';
const compiled = parseAsmSource(await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8'));
const beginnerGroups = [
  ['fundamentos', ['definicion', 'cpu-isa', 'arquitecturas', 'modos', 'bases', 'tamanos', 'enteros', 'little-endian']],
  ['herramientas', ['definicion', 'instalacion', 'nasm', 'ensamblado-enlace', 'primer-programa', 'gdb', 'inspeccion', 'diagnosticos']],
  ['sintaxis', ['definicion', 'operandos', 'etiquetas', 'literales', 'bits-default', 'global-extern', 'secciones']],
];

test('ASM x86 publica Definición y MOV en el catálogo, el sidebar y el índice real', async () => {
  const asm = getTopics('lenguajes').find(topic => topic.id === 'asm');
  assert.ok(asm, 'ASM x86 aparece en Lenguajes');
  assert.equal(asm.label, 'ASM x86/x64');
  const transfer = asm.sections.find(group => group.id === 'transferencia');
  assert.equal(transfer.collapsed, true);
  assert.deepEqual(transfer.concepts.map(concept => concept.label), ['Definición', 'MOV']);
  assert.deepEqual(transfer.concepts.map(concept => concept.id), [asmId + '/transferencia/definicion', id]);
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

  const invalidMove = source.replace('mov eax, 42', 'mov [rax], [rbx]')
    .replace('**Tipo de resultado** `estado`\n**Resultado esperado** Estado de salida 42.',
      '**Tipo de resultado** `error-ensamblado`\n**Resultado esperado** NASM rechaza dos operandos de memoria.');
  const diagnostic = findMove(parseAsmSource(invalidMove));
  assert.equal(diagnostic.id, example.id);
  assert.equal(diagnostic.resultLabel, 'Ver diagnóstico de ensamblado esperado');
  assert.throws(() => parseAsmSource(source.replace('`nasm-linux-x64`', '`arm-linux`')), /Ejemplo ASM incompleto/);
  assert.throws(() => parseAsmSource(source.replace('`definicion`', '`otra-clave`')), /Clave de Definición inválida/);
  const [start, sources] = source.split('\n## Fuentes');
  const duplicate = start.slice(start.indexOf('#### Escritura de EAX'));
  assert.throws(() => parseAsmSource(start + duplicate + '\n## Fuentes' + sources), /Ejemplo ASM duplicado/);
});

test('ASM publica las 23 fichas de iniciación en su orden canónico', async () => {
  const asm = getTopics('lenguajes').find(topic => topic.id === 'asm');
  assert.deepEqual(asm.sections.slice(0, 3).map(section => section.id), beginnerGroups.map(([key]) => key));
  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === asm.label);
  for (const [index, [group, leaves]] of beginnerGroups.entries()) {
    const expected = leaves.map(leaf => `${asmId}/${group}/${leaf}`);
    const section = asm.sections[index];
    assert.deepEqual(section.concepts.map(concept => concept.id), expected);
    assert.equal(section.collapsed, true);
    assert.equal(section.concepts[0].label, 'Definición');
    assert.equal(sidebar.items[index].collapsed, true);
    assert.deepEqual(sidebar.items[index].items.map(item => item.id), expected);
    for (const conceptId of expected) {
      assert.match(await readFile(`docs/${conceptId}.mdx`, 'utf8'), /AsmCourseCard/);
      assert.equal(entries.find(entry => entry.id === conceptId)?.href, '/apuntes/' + conceptId);
      assert.equal(resolvePracticeContext('/apuntes/' + conceptId), null);
    }
  }
  for (const [query, conceptId] of [['hola mundo asm', helloId], ['endianness', asmId + '/fundamentos/little-endian'],
    ['default rel', asmId + '/sintaxis/bits-default'], ['readelf', asmId + '/herramientas/inspeccion']]) {
    assert.ok(searchEntries(entries, query).slice(0, 5).some(entry => entry.id === conceptId), query);
  }
});

test('el primer programa de ASM incluye una receta ELF64 reproducible y las herramientas declaradas', () => {
  const tools = compiled.groups.find(group => group.key === 'herramientas');
  assert.ok(tools, 'Herramientas está en la fuente de ASM');
  const [{code, filename, profile, commands, textOutput, resultKind, external}] = tools.children
    .find(note => note.meta.id === helloId).body.examples;
  assert.equal(filename, 'main.asm');
  assert.equal(profile, 'nasm-linux-x64');
  assert.equal(resultKind, 'salida');
  assert.equal(external, true);
  assert.match(code, /global _start[\s\S]*db 'Hola, ASM',\s*10[\s\S]*_start:[\s\S]*syscall[\s\S]*mov eax, 60/);
  assert.match(commands, /nasm -f elf64 main\.asm -o main\.o\s*&&\s*ld -m elf_x86_64 -o main main\.o\s*&&\s*\.\/main/);
  assert.match(textOutput, /Hola, ASM.*estado de salida 0/i);
  const [{commands: setup}] = tools.children.find(note => note.meta.id.endsWith('/instalacion')).body.examples;
  assert.match(setup, /apt install nasm binutils gdb/);
  assert.match(setup, /nasm -v[\s\S]*ld --version/);
});
