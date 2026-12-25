import test from 'node:test';
import assert from 'node:assert/strict';
import {cp, mkdtemp, rm, symlink, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {readTree, readSource} from '../scripts/content/read.mjs';

const root = 'tests/fixtures/content/v1';
test('el lector descubre el árbol y conserva posiciones incluso con CRLF', async () => {
  const tree = await readTree(root);
  assert.deepEqual(tree.errors, []);
  assert.deepEqual(tree.files.map(f => f.kind), ['area', 'technology', 'group', 'note']);
  const sample = tree.files[3];
  assert.equal(sample.id, 'matematicas/aritmetica/dobles/definicion');
  assert.equal(sample.meta.titulo, 'El doble de una cantidad');
  assert.equal(sample.fields.orden.line, 3);
  assert.deepEqual(readSource('---\r\ntitulo: T\r\n---\r\nTexto', 'a.md').body, 'Texto');
  assert.deepEqual((await readTree('tests/fixtures/content/ausente')).files, []);
});

test('YAML limitado y claves duplicadas señalan el origen exacto', () => {
  assert.throws(() => readSource('---\ntitulo: Uno\ntitulo: Dos\n---', 'a.md'), /a\.md:3:1.*duplicad/i);
  for (const value of ['test: &ref algo\notro: *ref', 'test: !función x','<<: {otro: 4}', 'a: .nan','a: {__proto__: falso}']) {
    assert.throws(() => readSource('---\n' + value + '\n---', 'a.md'), /a\.md:/);
  }
});

test('YAML con « #» sin comillas se rechaza: el comentario cortaría el valor', () => {
  const read = value => readSource('---\n' + value + '\n---', 'a.md');
  assert.throws(() => read('orden: 1\ndescripcion: C4 muestra #NAME? y no sigue'), /a\.md:3:\d+ · YAML descarta/);
  for (const value of ['a: [1, 2] # nota', '# antes\na: 1', 'a: 1\n# medio\nb: 2', 'a: 1\n# fin', 'a:\n  # dentro\n  - 1']) {
    assert.throws(() => read(value), /YAML descarta/, value);
  }
  assert.deepEqual(read("a: 'C4 muestra #NAME?'\nb: C#1").meta, {a: 'C4 muestra #NAME?', b: 'C#1'});
});

test('rechaza rutas mal formadas, padres ausentes y enlaces fuera del árbol', async t => {
  const base = await mkdtemp(join(tmpdir(),'alldoc-lectura-'));
  t.after(() => rm(base, {recursive: true, force: true}));
  await cp(root,base,{recursive:true});
  await rm(join(base,'matematicas/_area.md'));
  assert.equal((await readTree(base, {knownAreas:['matematicas']})).errors.length,0);
  assert.match((await readTree(base)).errors.join('\n'), /_area/);
  await writeFile(join(base,'matematicas/INcorrecto.md'),'');
  await symlink(tmpdir(),join(base,'otra'));
  const errors = (await readTree(base)).errors.join('\n');
  assert.match(errors,/INcorrecto/);
  assert.match(errors,/enlace/);
});
