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

test('Java publica las 242 fichas de los bloques A, B y C en orden y conserva la muestra', async () => {
  const source = await readFile(new URL('java.md', specs), 'utf8');
  const {parseJavaSource} = await import('../scripts/lib/java-notes.mjs');
  const {groups} = parseJavaSource(source);
  const sdd = await readFile(new URL('java-sdd.md', specs), 'utf8');
  const outline = sdd.split('### 2.1. Árbol de grupos y fichas')[1].split('### 2.2. Dependencias')[0];
  const planned = outline.split(/^#### /m).filter(section => /\*\*Bloque:\*\* [ABC]\./.test(section)).map(section => {
    const group = /^.+ \(`([a-z0-9-]+)`\)/.exec(section)[1];
    return [group, [...section.matchAll(/^- .+ \[`([a-z0-9-]+)`\]$/gm)].map(match => root + '/' + group + '/' + match[1])];
  });
  const published = groups.map(({key, children}) => [key, children.map(({meta}) => meta.id)]);
  assert.equal(published.flatMap(([, ids]) => ids).length, 242);
  assert.deepEqual(published, planned);
  const byId = new Map(groups.flatMap(({children}) => children.map(note => [note.meta.id, note])));
  const children = ['/cadenas/definicion', '/cadenas/equals'].map(id => byId.get(root + id));
  const comparison = children[1];
  for (const note of byId.values()) {
    assert.ok(note.meta.description && note.body.remember && note.body.reference);
    assert.ok(note.body.examples.length > 0, note.meta.id);
    assert.ok(note.body.examples.every(example => example.profile === 'java-local' && example.external));
  }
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

test('las recetas del bloque A fijan divisiones, límites, entrada y diagnósticos por separado', async () => {
  const {parseJavaSource} = await import('../scripts/lib/java-notes.mjs');
  const source = await readFile(new URL('java.md', specs), 'utf8');
  const notes = new Map(parseJavaSource(source).groups.flatMap(({children}) =>
    children.map(({meta, body}) => [meta.id.slice(root.length + 1), body.examples])));
  const recipes = id => {
    assert.ok(notes.has(id), id);
    return notes.get(id);
  };
  const firstOutput = id => recipes(id)[0].expected.stdout;
  assert.equal(firstOutput('operadores/aritmeticos'), '1\n1.5\n-1\n');
  assert.equal(firstOutput('operadores/logicos'), 'false\ntrue\n');
  assert.match(firstOutput('operadores/overflow-precision'), /^-2147483648\n/);
  assert.match(firstOutput('arrays/limites'), /ArrayIndexOutOfBoundsException/);
  assert.equal(firstOutput('metodos/paso-por-valor'), '[8]\n');
  assert.equal(recipes('consola/scanner')[0].stdin, '3\nAna Ruiz\n');
  assert.deepEqual(recipes('consola/argumentos')[0].args, ['Ana', '3']);
  const bad = recipes('tipos-variables/inicializacion').find(example => example.resultKind === 'diagnostico');
  assert.ok(bad, 'Falta una receta separada para el error de compilación');
  assert.match(bad.commands, /^javac .* -XDrawDiagnostics ErrorLocal.java$/);
  assert.match(bad.expected.fragment, /^compiler.err.var.might.not.have.been.initialized/);
  assert.throws(() => parseJavaSource(source.replace('\njava Main Ana 3\n', '\njava Main Ana 4\n')), /Comando de Java/);
  assert.throws(() => parseJavaSource(source.replace('-XDrawDiagnostics ErrorLocal.java', 'ErrorLocal.java\njava ErrorLocal')), /Comando de Java/);
});

test('las recetas del bloque B fijan despacho, contratos de colecciones y cierre ante fallos', async () => {
  const {parseJavaSource} = await import('../scripts/lib/java-notes.mjs');
  const source = await readFile(new URL('java.md', specs), 'utf8');
  const notes = new Map(parseJavaSource(source).groups.flatMap(({children}) =>
    children.map(({meta, body}) => [meta.id.slice(root.length + 1), body.examples])));
  const recipes = id => {
    assert.ok(notes.has(id), id);
    return notes.get(id);
  };
  const firstOutput = id => recipes(id)[0].expected.stdout;
  const diagnostic = id => {
    const example = recipes(id).find(example => example.resultKind === 'diagnostico');
    assert.ok(example, id);
    return example.expected.fragment;
  };
  assert.equal(firstOutput('herencia-interfaces/override'), 'sobrecarga base\nexpress\n');
  assert.equal(firstOutput('igualdad-orden/equals-hashcode'), 'true\ntrue\n1\n');
  assert.equal(firstOutput('colecciones/list-arraylist'), '[A, B, A]\nB\n');
  assert.equal(firstOutput('colecciones/factorias'), '[1, 2]\nUnsupportedOperationException\ntrue\n2\n');
  assert.equal(firstOutput('excepciones/try-with-resources'),
    'abrir\nprocesar\ncerrar\nprincipal: lectura\nsuprimida: cierre\n');
  assert.match(diagnostic('genericos/invarianza-pecs'), /compiler\.err\.prob\.found\.req/);
  assert.match(diagnostic('herencia-interfaces/switch-patterns'), /compiler\.err\.not\.exhaustive/);
  assert.match(diagnostic('excepciones/checked-unchecked'), /compiler\.err\.unreported\.exception\.need\.to\.catch\.or\.throw/);
  assert.equal(recipes('clases-objetos/record')[0].minJava, 16);
  assert.equal(recipes('herencia-interfaces/record-patterns')[0].minJava, 21);
  assert.equal(recipes('colecciones/sequenced-collections')[0].minJava, 21);
});
