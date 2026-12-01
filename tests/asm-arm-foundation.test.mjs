import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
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

test('B1 publica los cinco grupos y sus 48 fichas en el orden del SDD', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'asm-arm');
  assert.deepEqual(topic.sections.map(section => [section.id,
    section.concepts.map(concept => concept.id.split('/').at(-1)).join(' ')]), basics);
  for (const [query, leaf] of [['A32 T32 A64', 'arquitectura/conjuntos-instrucciones'],
    ['complemento a dos ARM', 'representacion/complemento-a-dos'],
    ['thumb_func', 'sintaxis/estado-directivas'], ['NZCV ARM', 'registros/nzcv'], ['SMULL', 'aritmetica/multiplicacion-larga']]) {
    const route = '/apuntes/lenguajes/asm-arm/' + leaf;
    assert.ok(searchEntries(entries, query).some(item => item.href === route), query);
    assert.equal(resolvePracticeContext(route), null);
  }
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
