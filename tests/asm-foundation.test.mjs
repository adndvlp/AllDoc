import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {parseAsmSource} from '../scripts/lib/asm-notes.mjs';
import {catalog, getTopics} from '../src/content/catalog.ts';
import {entries} from '../src/content/search-index.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {searchEntries} from '../src/lib/search.ts';
import {resolvePracticeContext} from '../src/practice/context.ts';

const id = 'lenguajes/asm/transferencia/mov';
const path = '/apuntes/' + id;

test('ASM x86 publica Definición y MOV en el catálogo, el sidebar y el índice real', async () => {
  const asm = getTopics('lenguajes').find(topic => topic.id === 'asm');
  assert.ok(asm, 'ASM x86 aparece en Lenguajes');
  assert.equal(asm.label, 'ASM x86/x64');
  assert.deepEqual(asm.sections.map(group => [group.id, group.collapsed]), [['transferencia', true]]);
  assert.deepEqual(asm.sections[0].concepts.map(concept => concept.label), ['Definición', 'MOV']);
  assert.deepEqual(asm.concepts.map(concept => concept.id), ['lenguajes/asm/transferencia/definicion', id]);
  assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === asm.label);
  assert.equal(sidebar.collapsed, true);
  assert.equal(sidebar.items[0].collapsed, true);
  assert.equal(sidebar.items[0].items[1].id, id);
  assert.equal(searchEntries(entries, 'mov')[0]?.href, path);
  assert.equal(resolvePracticeContext(path), null);
  assert.match(await readFile(`docs/${id}.mdx`, 'utf8'), /AsmCourseCard/);
});

test('la fuente ASM usa claves estables, perfiles locales y distingue estados de diagnósticos', async () => {
  const source = await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8');
  const parsed = parseAsmSource(source);
  assert.equal(parsed.bootstrap, undefined);
  const {examples: [example]} = parsed.groups[0].children[1].body;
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
  const diagnostic = parseAsmSource(invalidMove).groups[0].children[1].body.examples[0];
  assert.equal(diagnostic.id, example.id);
  assert.equal(diagnostic.resultLabel, 'Ver diagnóstico de ensamblado esperado');
  assert.throws(() => parseAsmSource(source.replace('`nasm-linux-x64`', '`arm-linux`')), /Ejemplo ASM incompleto/);
  assert.throws(() => parseAsmSource(source.replace('`definicion`', '`otra-clave`')), /Clave de Definición inválida/);
  const [start, sources] = source.split('\n## Fuentes');
  const duplicate = start.slice(start.indexOf('#### Escritura de EAX'));
  assert.throws(() => parseAsmSource(start + duplicate + '\n## Fuentes' + sources), /Ejemplo ASM duplicado/);
});
