import {alteryxCurriculum} from '../src/content/alteryx-curriculum.ts';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import JSZip from 'jszip';
import {catalog,getTopics} from '../src/content/catalog.ts';
import {entries} from '../src/content/search-index.ts';
import {searchEntries} from '../src/lib/search.ts';
import {resolvePracticeContext} from '../src/practice/context.ts';

test('Alteryx reúne 235 fichas de Designer en 37 grupos y permite buscar sus operaciones', async () => {
  const transformation = catalog.find(area => area.id === 'analisis-de-datos')!.items.find(item => item.kind === 'group' && item.id === 'transformacion-de-datos');
  assert.ok(transformation?.kind === 'group');
  const tool = transformation.items.find(item => item.id === 'alteryx');
  assert.ok(tool?.sections && tool.sections.length >= 37);
  assert.ok(tool.concepts.length >= 235);
  for (const section of tool.sections) {
    assert.equal(section.collapsed, true);
    assert.equal(section.concepts[0].label, 'Definición');
    const originalGroup=alteryxCurriculum.find(item=>item.key===section.id);
    if (!originalGroup) continue;
    const {notes} = await import(`../src/content/notes/alteryx/${section.id}.ts`) as {notes: {id: string; examples: {
      external: boolean; code: string; steps: string[]; textOutput: string;
    }[]}[]};
    assert.deepEqual(notes.map(note => note.id), originalGroup.children.map(concept => concept.id));
    for (const note of notes) {
      assert.equal(resolvePracticeContext('/apuntes/' + note.id), null);
      assert.equal(note.examples.length, 1);
      const [example] = note.examples;
      assert.equal(example.external, true);
      assert.equal(example.code, '');
      assert.ok(example.steps.length > 0);
      assert.ok(example.textOutput);
    }
  }
  assert.equal(searchEntries(entries, 'Alteryx último pedido por cliente')[0]?.id,
    'analisis-de-datos/alteryx/unique-y-duplicados/conservar-el-mas-reciente');
});

test('los ocho CSV de Alteryx se copian del temario y la guía conserva la preparación', async () => {
  const source = await readFile('specs/alteryx.md', 'utf8');
  const data = source.split('## Datos compartidos\n')[1].split(/\n## /)[0];
  const names = ['ab_prueba', 'clientes', 'items', 'leads', 'modelo_lineal', 'pedidos', 'productos', 'tiendas_geo'];
  const csvBlocks = [...data.matchAll(/^\*\*(\w+)\*\*[^\n]*\n\n\x60{3}csv\n([\s\S]+?)\n\x60{3}$/gm)];
  assert.deepEqual(csvBlocks.map(match => match[1]).sort(), names);
  const zip = await JSZip.loadAsync(await readFile('static/practice/alteryx/alteryx-laboratorio.zip'), {checkCRC32: true});
  const prefix = 'alteryx-laboratorio/';
  assert.deepEqual(Object.keys(zip.files).sort(), [...names.map(name => name + '.csv'), 'preparar-datos.md'].sort().map(name => prefix + name));
  for (const [, name, contents] of csvBlocks) {
    assert.equal(await zip.file(prefix + name + '.csv')!.async('string'), contents + '\n');
  }
  const guide = await zip.file(prefix + 'preparar-datos.md')!.async('string');
  assert.match(guide, /__NULL__.*Null\(\)/);
  assert.match(guide, /modelo_clases.*Generate Rows/);
  assert.match(guide, /serie_mensual.*Generate Rows/);
  assert.match(guide, /conserva los espacios extremos/);
  assert.match(execFileSync(process.execPath, ['scripts/prepare-alteryx-notes.mjs', '--check'], {encoding: 'utf8'}), new RegExp('\\b' + getTopics('analisis-de-datos').find(node=>node.id==='alteryx')!.concepts.length + ' fichas'));
});
