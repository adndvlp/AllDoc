import {test} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {existsSync} from 'node:fs';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {composeCatalog} from '../src/content/compose.ts';
import {legacy} from '../src/content/legacy/index.ts';
import {readContent} from '../scripts/content/validate.mjs';
import {outputs} from '../scripts/content/generate.mjs';
import {run} from '../scripts/content/cli.mjs';
import {courseFiles} from '../scripts/lib/course-notes.mjs';
import {coursePage, sqlPage} from '../scripts/lib/legacy-pages.mjs';
import {createPracticeContextResolver} from '../src/practice/context.ts';
import {practiceRegistry} from '../src/practice/profiles.ts';

// Capa didáctica de G7: un Markdown con el ID de una ficha especializada aporta las secciones de §4.
// El código, las órdenes y la salida siguen en la fuente del curso y el ejemplo los cita con receta.
const java = 'lenguajes/java/introduccion/definicion';
const sql = 'analisis-de-datos/sql/select';
const caja = (fuera, dentro) => ['```diagrama', 'tipo: contenedor', 'nodos:', `  - {id: fuera, rotulo: ${fuera}}`,
  `  - {id: dentro, rotulo: ${dentro}, dentro: fuera}`, `descripcion: ${fuera} contiene ${dentro}.`, '```'].join('\n');
function capa({cabecera = '', ensena = 'saludo', terminos = '[saludo]', ejemplos, extra = ''}) {
  return ['---', cabecera + 'ensena: ' + ensena, 'terminos: ' + terminos, 'referencia: https://dle.rae.es/saludo', '---', '',
    '## Qué aprenderás', '', 'A mostrar un saludo.', '',
    '## Para qué sirve', '', 'Comprueba que todo funciona.', '',
    '## Idea intuitiva', '', 'Un saludo aparece en la pantalla.', '', caja('Pantalla', 'Saludo'), '',
    '## Definición precisa', '', 'El programa escribe una línea.', '',
    ...ejemplos.flatMap(([clave, cuerpo]) => ['## Ejemplo [' + clave + ']', '', 'Observa el resultado.', '', cuerpo, '',
      '### Resultado', '', 'Aparece el saludo.', '']),
    extra,
    '## Comprueba', '', '¿Qué aparece?', '', '### Respuesta', '', 'El saludo.', '',
    '## Error frecuente', '', 'Olvidar guardar el archivo.', '',
    '## Para recordar', '', 'El saludo confirma que funciona.', '',
    '## Ejercicio', '', 'Cambia el saludo.', '', '### Solución', '', 'Escribe otro texto.', ''].join('\n');
}
const receta = clave => '```receta\nclave: ' + clave + '\n```';

async function tree(t, files) {
  const dir = await mkdtemp(join(tmpdir(), 'alldoc-capa-'));
  t.after(() => rm(dir, {recursive: true, force: true}));
  for (const [path, text] of Object.entries(files)) {
    await mkdir(join(dir, path, '..'), {recursive: true});
    await writeFile(join(dir, path), text);
  }
  return dir;
}

test('una capa con el ID de una ficha Java conserva su título, su lugar y su receta, y su página pasa a ContentNote', async t => {
  const dir = await tree(t, {[java + '.md']: capa({ejemplos: [['ejemplo', receta('ejemplo')]]})});
  const content = await readContent(dir);
  assert.deepEqual(content.errors, []);
  assert.deepEqual(content.catalog.layers, [java]);
  // No es una ficha nueva: el catálogo publicado no cambia.
  assert.equal(content.catalog.notes.length, 0);
  const index = composeCatalog(legacy, content.catalog);
  const original = legacy.concepts.find(c => c.id === java);
  assert.equal(index.byId(java).order, original.order);
  assert.equal(index.byId(java).title, original.title);
  const body = content.bodies.get(java);
  assert.equal(body.titulo, original.title);
  const [example] = body.ejemplos;
  assert.equal(example.id, java + '/ejemplo');
  const cited = example.contenido.find(block => block.tipo === 'receta');
  assert.equal(cited.datos.ejemplo.id, 'java/introduccion/definicion/ejemplo');
  assert.match(cited.datos.ejemplo.code, /System\.out\.println\("Hola, Java"\)/);
  // El resultado empieza con la terminal: las órdenes de la receta y su salida esperada.
  assert.equal(example.resultado[0].tipo, 'terminal');
  assert.deepEqual(example.resultado[0].datos.lineas, [
    {tipo: 'escribe', texto: 'javac --release 21 -encoding UTF-8 Main.java'},
    {tipo: 'escribe', texto: 'java Main'},
    {tipo: 'muestra', texto: 'Hola, Java'},
  ]);
  const files = outputs(content);
  assert.match(files.get('docs/' + java + '.mdx'), /<CourseRecipes><ContentNote note=\{notes\["lenguajes\/java\/introduccion\/definicion"\]\}/);
  // Solo la página de una capa carga los componentes de los cursos; las demás fichas no.
  assert.match(files.get('docs/' + java + '.mdx'), /import \{CourseRecipes\} from '@site\/src\/components\/CourseRecipe';/);
  for (const [path, text] of files) if (path.startsWith('docs/') && path !== 'docs/' + java + '.mdx') assert.doesNotMatch(text, /CourseRecipe/, path);
  assert.match(files.get('src/content/notes/v1/lenguajes/java/introduccion.ts'), /"tipo": "receta"/);
});

test('la capa rechaza lo que conserva la fuente, probar y las recetas mal citadas', async t => {
  const cases = [
    [capa({cabecera: 'titulo: Otro\norden: 10\nbusqueda: [hola]\n', ejemplos: [['ejemplo', receta('ejemplo')]]}),
      /conserva «titulo».*\n.*conserva «orden».*\n.*conserva «busqueda»/],
    [capa({ejemplos: [['ejemplo', '```java probar\nclass Main {}\n```\n\n' + receta('ejemplo')]]}), /no usa probar/],
    [capa({ejemplos: [['ejemplo', receta('otra')]]}), /Escribe en clave una receta de specs\/java\.md: ejemplo\./],
    [capa({ejemplos: [['uno', receta('ejemplo')]]}), /La receta «ejemplo» va en ## Ejemplo \[ejemplo\]\. Este ejemplo es \[uno\]\./],
    [capa({ejemplos: [['uno', caja('Pantalla', 'Hola')]]}), /Cita cada ejemplo de specs\/java\.md con un bloque receta\. Falta ## Ejemplo \[ejemplo\]\./],
  ];
  for (const [text, message] of cases) {
    const dir = await tree(t, {[java + '.md']: text});
    assert.match((await readContent(dir)).errors.join('\n'), message);
  }
  // Fuera de una capa, una receta no tiene fuente.
  const dir = await tree(t, {
    'lenguajes/java/otro/_group.md': '---\ntitulo: Otro\norden: 90\n---\n',
    'lenguajes/java/otro/definicion.md': capa({cabecera: 'titulo: Otro\norden: 10\n', ejemplos: [['ejemplo', receta('ejemplo')]]}),
  });
  assert.match((await readContent(dir)).errors.join('\n'), /Usa receta solo en la capa didáctica de una ficha especializada/);
});

test('una capa SQL conserva los seis dialectos, la práctica y sus dos ubicaciones', async t => {
  const dir = await tree(t, {[sql + '/definicion.md']: capa({ensena: 'consulta', terminos: '[SELECT, FROM]',
    ejemplos: [['todas-las-columnas', receta('todas-las-columnas')], ['columnas-concretas', receta('columnas-concretas')]]})});
  const content = await readContent(dir);
  assert.deepEqual(content.errors, []);
  assert.deepEqual(content.catalog.layers, [sql]);
  const body = content.bodies.get(sql + '/definicion');
  const [first] = body.ejemplos;
  const cited = first.contenido.find(block => block.tipo === 'receta').datos;
  // La vista resuelve cada dialecto con el concepto completo de la fuente SQL.
  assert.equal(cited.fuente, 'sql');
  assert.equal(cited.ejemplo, 'sql/select/todas-las-columnas');
  assert.equal(cited.concepto.key, 'select/definicion');
  assert.equal(first.resultado[0].tipo, 'datos');
  assert.equal(first.resultado[0].datos.tablas[0].nombre, 'Resultado en SQLite');
  assert.equal(first.resultado[0].datos.tablas[0].filas.length, 18);
  const files = outputs(content);
  const pages = ['docs/' + sql + '.mdx', 'docs/lenguajes/sql/select/definicion.mdx'];
  for (const page of pages) assert.match(files.get(page), /<CourseRecipes><ContentNote note=\{notes\["analisis-de-datos\/sql\/select\/definicion"\]\}/);
  // Las dos ubicaciones comparten la práctica de SQLite.
  const index = composeCatalog(legacy, content.catalog);
  const resolve = createPracticeContextResolver({entries: index.concepts, registry: practiceRegistry});
  assert.equal(resolve('/apuntes/' + sql).profile.languageId, 'sql');
  assert.equal(resolve('/apuntes/lenguajes/sql/select').workspaceKey, resolve('/apuntes/' + sql).workspaceKey);
});

test('en un grupo publicado, las fichas Markdown y los montajes se colocan entre las publicadas por su orden', async t => {
  const group = 'lenguajes/java/introduccion';
  const published = legacy.groups.get('lenguajes/java')[0].ids;
  const [first, second] = published;
  const extra = (orden, ensena) => capa({cabecera: `titulo: Extra ${orden}\norden: ${orden}\n`, ensena, terminos: '[' + ensena + ']',
    ejemplos: [['1', caja('Pantalla', 'Extra')]]});
  const dir = await tree(t, {[group + '/antes.md']: extra(5, 'antes'), [group + '/entre.md']: extra(15, 'entre'),
    [group + '/final.md']: extra(1000, 'final')});
  const content = await readContent(dir);
  assert.deepEqual(content.errors, []);
  const index = composeCatalog(legacy, content.catalog);
  const previous = id => index.neighbors(index.byDocId(id)).previous?.page.id;
  assert.equal(previous(first), group + '/antes');
  assert.equal(previous(group + '/entre'), first);
  assert.equal(previous(second), group + '/entre');
  assert.equal(previous(group + '/final'), published.at(-1));
  assert.ok(index.byId(group + '/antes').order < index.byId(first).order);
  for (const id of [first, second]) assert.equal(index.byId(id).order, legacy.concepts.find(c => c.id === id).order);
  // El orden 10 es de la primera ficha publicada.
  const taken = await tree(t, {[group + '/repetida.md']: extra(10, 'repetida')});
  assert.match((await readContent(taken)).errors.join('\n'), new RegExp('El orden 10 es de la ficha publicada ' + first));
});

test('los generadores de los cursos omiten la página de una ficha con capa y content:generate la recibe intacta', async t => {
  // Las plantillas compartidas reproducen las páginas que ya están publicadas.
  const sibling = 'lenguajes/java/introduccion/java-jvm-jdk-jre';
  assert.equal(await readFile('docs/' + sibling + '.mdx', 'utf8'), coursePage({component: 'Java', tool: 'java', group: 'introduccion', id: sibling}));
  assert.equal(await readFile('docs/analisis-de-datos/sql/select/alias.mdx', 'utf8'), sqlPage({group: 'select', key: 'select/alias'}));
  const course = {groups: [{key: 'introduccion', label: 'Introducción', children: [java, sibling].map(id => ({meta: {id, label: id, keywords: []}, body: {id}}))}]};
  const options = {tool: 'java', component: 'Java'};
  assert.ok(courseFiles(options, course).has('docs/' + java + '.mdx'));
  const layered = courseFiles(options, course, {layered: id => id === java});
  assert.equal(layered.has('docs/' + java + '.mdx'), false);
  assert.ok(layered.has('docs/' + sibling + '.mdx'));

  // Una copia del sitio con la página histórica: generate la sustituye solo si coincide byte a byte.
  const root = await mkdtemp(join(tmpdir(), 'alldoc-entrega-'));
  t.after(() => rm(root, {recursive: true, force: true}));
  const page = join(root, 'docs', java + '.mdx');
  await mkdir(join(page, '..'), {recursive: true});
  await mkdir(join(root, 'content', java, '..'), {recursive: true});
  await writeFile(join(root, 'content', java + '.md'), capa({ejemplos: [['ejemplo', receta('ejemplo')]]}));
  await writeFile(page, coursePage({component: 'Java', tool: 'java', group: 'introduccion', id: java}) + '// editada\n');
  await assert.rejects(run(['generate', '--root', root]), /Archivo ajeno a la generación: docs\/lenguajes\/java\/introduccion\/definicion\.mdx/);
  await writeFile(page, coursePage({component: 'Java', tool: 'java', group: 'introduccion', id: java}));
  await run(['generate', '--root', root]);
  assert.match(await readFile(page, 'utf8'), /ContentNote/);
  assert.ok(existsSync(join(root, 'src/content/notes/v1/lenguajes/java/introduccion.ts')));
});
