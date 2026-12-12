import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';

const specs = new URL('../specs/', import.meta.url);
const root = 'lenguajes/java';

test('el SDD de Java fija 30 grupos y 316 fichas con prerrequisitos anteriores', async () => {
  const sdd = await readFile(new URL('java-sdd.md', specs), 'utf8');
  const outline = sdd.split('### 2.1. Árbol de grupos y fichas')[1].split('### 2.2. Dependencias')[0];
  const planned = new Set();
  const totals = {};
  for (const section of outline.split(/^#### /m).slice(1)) {
    const group = /^.+ \(\x60([a-z0-9-]+)\x60\)\n/.exec(section)?.[1];
    assert.ok(group && !planned.has(group), 'Clave de grupo ausente o repetida');
    const [, block, prerequisites, count] = /\*\*Bloque:\*\* ([A-E])\. \*\*Prerrequisitos:\*\* ([^.]+)\..*\*\*Fichas \((\d+)\):\*\*/.exec(section);
    for (const id of prerequisites.split(', ')) assert.ok(id === 'ninguno' || planned.has(id), group + ' requiere ' + id);
    const entries = section.split('\n').filter(line => line.startsWith('- ')).map(line => {
      const id = /\[\x60([a-z0-9-]+)\x60\]$/.exec(line)?.[1];
      assert.ok(id, 'Falta una clave en ' + group);
      return id;
    });
    assert.equal(entries[0], 'definicion', group);
    assert.equal(new Set(entries).size, entries.length, group);
    assert.equal(entries.length, Number(count), group);
    planned.add(group);
    totals[block] = (totals[block] ?? 0) + entries.length;
  }
  assert.equal(planned.size, 30);
  assert.deepEqual(totals, {A: 97, B: 72, C: 73, D: 66, E: 8});
});

test('la muestra de Java publica Cadenas y la comparación en la ruta canónica', async () => {
  const source = await readFile(new URL('java.md', specs), 'utf8');
  const {parseJavaSource} = await import('../scripts/lib/java-notes.mjs');
  const {groups} = parseJavaSource(source);
  assert.deepEqual(groups.map(({key}) => key), ['cadenas']);
  const children = groups[0].children;
  assert.deepEqual(children.map(({meta}) => meta.id), [root + '/cadenas/definicion', root + '/cadenas/equals']);
  const comparison = children[1];
  assert.ok(comparison.meta.keywords.includes('=='));
  for (const {meta, body} of children) {
    assert.ok(meta.description && body.remember && body.reference);
    const [example] = body.examples;
    assert.equal(example.filename, 'Main.java');
    assert.equal(example.mainClass, 'Main');
    assert.equal(example.minJava, 8);
    assert.equal(example.referenceJava, 21);
    assert.deepEqual(example.dependencies, []);
    assert.equal(example.external, true);
    assert.equal(example.commands, 'javac --release 21 -encoding UTF-8 Main.java\njava Main');
  }
  assert.equal(comparison.body.examples[0].id, 'java/cadenas/equals/identidad-contenido');
  assert.deepEqual(comparison.body.examples[0].expected, {stdout: 'false\ntrue\n', stderr: '', status: 0});
});

test('el parser Java rechaza recetas con perfil, compilación, archivo o clave incompatibles', async () => {
  const source = await readFile(new URL('java.md', specs), 'utf8');
  const {parseJavaSource} = await import('../scripts/lib/java-notes.mjs');
  assert.throws(() => parseJavaSource(source.replace('**Clave** \x60definicion\x60', '**Clave** \x60intro\x60')), /Definición/);
  assert.throws(() => parseJavaSource(source.replace('**Perfil** \x60java-local\x60', '**Perfil** \x60java-web\x60')), /Receta de Java/);
  assert.throws(() => parseJavaSource(source.replace('**Clase principal** \x60Main\x60', '**Clase principal** \x60Otro\x60')), /clase principal/i);
  assert.throws(() => parseJavaSource(source.replace('javac --release 21', 'javac --enable-preview --release 21')), /comando/i);
  assert.throws(() => parseJavaSource(source.replace('Main.java\x60', '../Main.java\x60')), /Receta de Java/);
  assert.throws(() => parseJavaSource(source.replace('**Java mínimo** 8', '**Java mínimo** 25')), /versión/i);
});
