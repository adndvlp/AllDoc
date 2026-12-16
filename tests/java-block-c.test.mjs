import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import JSZip from 'jszip';
import {parseJavaSource} from '../scripts/lib/java-notes.mjs';

const source = await readFile(new URL('../specs/java.md', import.meta.url), 'utf8');
const course = parseJavaSource(source);
const notes = new Map(course.groups.flatMap(({children}) =>
  children.map(({meta, body}) => [meta.id.replace('lenguajes/java/', ''), body.examples])));

function recipes(note) {
  const found = notes.get(note);
  assert.ok(found?.length, 'Faltan recetas de ' + note);
  return found;
}

test('el bloque C fija salidas para pipeline, fechas, reutilización y archivos UTF-8', () => {
  const output = note => recipes(note)[0].expected.stdout;
  assert.equal(output('streams/pipeline'), '[P3, P4, P1, P5]\n');
  assert.equal(output('streams/lazy-evaluation'), 'antes 0\ncuenta 2\ndespués 3\nIllegalStateException\n');
  assert.equal(output('apis/fecha-hora'), '2024-03-01\n10:05\n');
  assert.equal(output('archivos/leer-texto'), 'Lápices\nCafé\n');
  assert.equal(output('archivos/files-lines'), '2\ncerrado\n');
  assert.deepEqual(recipes('archivos/escribir-texto')[0].expectedFiles, {'registro.txt': 'Inicio\nLlegó café\n'});
  assert.deepEqual(recipes('archivos/csv')[0].inputFiles, ['datos/productos.csv', 'datos/movimientos.csv']);
  assert.equal(output('archivos/csv'), '14000\n10750\n');
});

test('la semilla compartida contiene los productos y movimientos válidos del SDD', () => {
  const rows = path => {
    assert.ok(course.downloads[path], path);
    return course.downloads[path].toString('utf8').trimEnd().split('\n').slice(1).map(line => line.split(','));
  };
  assert.deepEqual(rows('datos/productos.csv'), [
    ['P1', 'papeleria', '1250', '4'], ['P2', 'papeleria', '500', '0'], ['P3', 'tecnologia', '3000', '2'],
    ['P4', 'tecnologia', '3000', '1'], ['P5', 'hogar', '0', '3'],
  ]);
  assert.deepEqual(rows('datos/movimientos.csv'), [
    ['M1', 'P1', '-1', '2025-01-01'], ['M2', 'P2', '3', '2025-01-02'],
    ['M3', 'P3', '-2', '2025-01-03'], ['M4', 'P1', '2', '2025-01-04'],
  ]);
});

test('los proyectos de Java ofrecen sus fuentes y separan acceso modular y JUnit', () => {
  const [multi] = recipes('paquetes-modulos/multifichero');
  assert.equal(multi.mainClass, 'demo.app.Main');
  assert.ok(multi.sourceFiles.some(file => file.path === 'src/demo/datos/Caja.java'));
  assert.match(multi.commands, /java -cp out demo\.app\.Main/);
  assert.match(recipes('paquetes-modulos/jar')[0].commands, /java -jar ejemplo\.jar/);
  const [module, rejected] = recipes('paquetes-modulos/directivas');
  assert.match(module.commands, /java --module-path out -m demo\.app\/demo\.app\.Main/);
  assert.equal(rejected.resultKind, 'diagnostico');
  assert.match(rejected.expected.fragment, /compiler\.err\.package\.not\.visible/);
  for (const [id, count] of [['junit', 2], ['parametrizadas', 3]]) {
    const [junit] = recipes('pruebas/' + id);
    assert.equal(junit.testCount, count);
    assert.ok(junit.sourceFiles.some(file => file.path === 'pom.xml'));
    assert.ok(junit.sourceFiles.some(file => /^src\/test\/java\/.+Test\.java$/.test(file.path)));
    assert.match(junit.commands, /^mvn -B test\njava -cp target\/classes demo\.app\.Main$/);
  }
  assert.throws(() => parseJavaSource(source.replace('src/demo/datos/Caja.java', 'src/../Caja.java')), /Archivo de proyecto inválido/);
  assert.throws(() => parseJavaSource(source.replace('java -cp out demo.app.Main', 'java -cp otro demo.app.Main')), /Comando de Java/);
});

test('los ZIP publicados conservan las fuentes, los descriptores y las pruebas', async () => {
  const projects = [...notes.values()].flat().filter(example => example.archive);
  assert.equal(projects.length, 10);
  for (const example of projects) {
    const file = await readFile(new URL('../static/practice/java/' + example.archive, import.meta.url));
    const zip = await JSZip.loadAsync(file);
    const root = example.id.split('/').at(-1);
    const sources = [{path: example.filename, code: example.code}, ...example.sourceFiles];
    assert.equal(Object.values(zip.files).filter(file => !file.dir).length, sources.length, example.id);
    for (const {path, code} of sources) {
      assert.equal(await zip.file(root + '/' + path)?.async('string'), code + '\n', path);
    }
  }
});
