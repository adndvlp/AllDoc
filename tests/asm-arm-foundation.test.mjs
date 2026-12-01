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

test('ASM ARM publica la Definición y ADD/ADDS en Lenguajes con sus propias rutas', async () => {
  const topic = getTopics('lenguajes').find(item => item.id === 'asm-arm');
  assert.ok(topic, 'ASM ARM aparece en Lenguajes');
  assert.equal(topic.label, 'ASM ARM');
  assert.deepEqual(topic.sections.map(section => section.id), ['aritmetica']);
  const [section] = topic.sections;
  assert.equal(section.collapsed, true);
  assert.deepEqual(section.concepts.map(item => item.id), [group + '/definicion', add]);
  const menu = createSidebars(catalog).lenguajes.find(item => item.label === topic.label);
  assert.equal(menu.collapsed, true);
  assert.equal(menu.items[0].collapsed, true);
  assert.deepEqual(menu.items[0].items.map(item => item.id), [group + '/definicion', add]);
  const route = '/apuntes/' + add;
  assert.equal(entries.filter(item => item.href === route).length, 1);
  assert.ok(searchEntries(entries, 'ADDS').some(item => item.href === route));
  assert.equal(resolvePracticeContext(route), null);
  assert.match(await readFile(new URL('../docs/' + add + '.mdx', import.meta.url), 'utf8'), /AsmArmCourseCard/);
});

test('la ficha ADD conserva la identidad y exige un perfil y un entorno compatibles', async () => {
  const source = await readFile(new URL('../specs/asm-arm.md', import.meta.url), 'utf8');
  const find = markdown => parseAsmArmSource(markdown).groups[0].children[1].body.examples[0];
  const example = find(source);
  assert.equal(example.id, 'asm-arm/aritmetica/add/sumar-dos-enteros');
  assert.equal(find(source.replace('#### Sumar dos enteros', '#### Sumar y editar el inmediato')).id, example.id);
  assert.equal(example.profile, 'armv6-a32');
  assert.equal(example.environment, 'linux-eabi');
  assert.equal(example.filename, 'main.s');
  assert.equal(example.external, true);
  assert.match(example.code, /add r0, r0, #5/);
  assert.match(example.textOutput, /estado 12.*estado 16/);
  assert.throws(() => find(source.replaceAll('armv6-a32', 'armv6m-thumb')), /perfil incompatible/);
  assert.throws(() => find(source.replace('`definicion`', '`inicio`')), /Clave de Definición inválida/);
  assert.throws(() => find(source.replaceAll('`main.s`', '`../main.s`')), /Ejemplo ARM incompleto/);
});
