import {specialized} from './fixtures/content/reference.ts';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile, readdir} from 'node:fs/promises';
import {test} from 'node:test';
import {fence, parseCourse} from '../scripts/lib/course-notes.mjs';
import {parseRustSource} from '../scripts/lib/rust-notes.mjs';
import {rustCurriculum} from '../src/content/rust/curriculum.ts';
import {catalog, getTopics} from '../src/content/catalog.ts';
import {entries} from '../src/content/search-index.ts';
import {resolvePracticeContext} from '../src/practice/context.ts';
import {createSidebars} from '../src/lib/catalog-sidebar.ts';
import {searchEntries} from '../src/lib/search.ts';

const minimal = `# Rust

## Hola Mundo

**Clave** ` + '`hola-mundo`' + `

### Definición

**Clave** ` + '`definicion`' + `

**Definición** Un programa ejecutable comienza en main.
**Búsqueda** primer programa
**Para recordar** En main comienza la ejecución.

#### Mostrar un mensaje

**Resultado esperado** Aparece el saludo.

## Fuentes

- The Rust Programming Language.
`;

const options = {areaId: 'lenguajes', dataRequired: false};
const parseMinimal = (markdown, settings = options, parseData) =>
  parseCourse(markdown, 'rust', (example, id) => ({id}), undefined, parseData, settings);

test('el parser compartido admite Lenguajes sin una semilla obligatoria', () => {
  const {groups, bootstrap} = parseMinimal(minimal);
  assert.equal(bootstrap, undefined);
  assert.equal(groups[0].children[0].meta.id, 'lenguajes/rust/hola-mundo/definicion');

  const withData = minimal.replace('## Hola Mundo', '## Datos compartidos\n\nDatos del ejemplo.\n\n## Hola Mundo');
  const parsed = parseMinimal(withData, options, section => section.split('\n')[2]);
  assert.equal(parsed.bootstrap, 'Datos del ejemplo.');
  assert.equal(parsed.groups[0].key, 'hola-mundo');
});

test('las claves se declaran entre backticks y no se recortan caracteres arbitrarios', () => {
  const malformed = minimal.replace('`hola-mundo`', 'xhola-mundox');
  assert.throws(() => parseMinimal(malformed), /Clave inválida/);
});

test('el área se usa como un segmento de ruta y el comportamiento por defecto conserva los datos obligatorios', () => {
  assert.throws(() => parseMinimal(minimal, {areaId: '../lenguajes', dataRequired: false}), /[Rr]uta|[Áá]rea/);
  assert.throws(() => parseCourse(minimal, 'rust', () => ({})), /datos compartidos/);
});

const expectedGroups = [
  'hola-mundo', 'salida-y-formato', 'comentarios', 'variables', 'tipos', 'expresiones-y-operadores', 'control-de-flujo',
  'funciones', 'ownership', 'referencias-y-prestamos', 'slices-y-texto', 'structs-y-metodos', 'enums-y-patrones',
  'colecciones', 'errores-y-conversiones', 'modulos-crates-y-cargo', 'genericos', 'traits', 'lifetimes', 'closures',
  'iteradores', 'pruebas', 'ejemplo-integrador', 'concurrencia', 'async', 'macros', 'unsafe-y-ffi',
];
const conceptPlans = rustCurriculum.flatMap(group => group.children);
const expectedLine = '**Resultado esperado** Aparece el saludo.';
const block = (language, body) => [fence + language, body, fence].join('\n');
const file = (path, language, body) => ['**Archivo** `' + path + '`', block(language, body)].join('\n\n');
const display = 'fn main() { println!("¡Listo!"); }';
const result = (kind, code = block('rust', display), details = expectedLine) =>
  ['**Tipo de resultado** ' + kind, code, details].join('\n\n');
const course = content => minimal.replace(expectedLine, () => content);
const parseExample = content => parseRustSource(course(content)).groups[0].children[0].body.examples[0];

test('el árbol de Rust fija el orden de los grupos, una Definición inicial y rutas únicas', () => {
  assert.deepEqual(rustCurriculum.map(group => group.key), expectedGroups);
  assert.deepEqual(rustCurriculum.filter(group => group.delivery === 2).map(group => group.key), expectedGroups.slice(0, 8));
  assert.deepEqual(rustCurriculum.filter(group => group.delivery === 3).map(group => group.key), expectedGroups.slice(8, 15));
  assert.deepEqual(rustCurriculum.filter(group => group.delivery === 4).map(group => group.key), expectedGroups.slice(15, 23));
  assert.deepEqual(rustCurriculum.filter(group => group.delivery === 'ampliacion').map(group => group.key), expectedGroups.slice(23));
  assert.equal(new Set(conceptPlans.map(concept => concept.id)).size, conceptPlans.length);
  assert.equal(new Set(conceptPlans.map(concept => concept.path)).size, conceptPlans.length);
  for (const group of rustCurriculum) {
    assert.equal(group.collapsed, true);
    assert.equal(group.children[0].label, 'Definición');
    assert.equal(group.children[0].key, 'definicion');
    for (const concept of group.children) {
      assert.equal(concept.id, 'lenguajes/rust/' + group.key + '/' + concept.key);
      assert.equal(concept.path, '/apuntes/' + concept.id);
      assert.match(concept.key, /^[a-z]+(?:-[a-z0-9]+)*$/);
      assert.doesNotMatch(concept.label, /^\d+[.-]/);
    }
  }
});

test('las 18 fuentes de Rust conservan su snapshot, decisión y destino incluso sin tmp', async () => {
  const inventory = JSON.parse(await readFile('specs/rust/source-inventory.json', 'utf8'));
  assert.equal(inventory.schemaVersion, 1);
  assert.equal(inventory.inputRoot, 'tmp/Rust');
  assert.equal(inventory.sources.length, 18);
  assert.equal(new Set(inventory.sources.map(source => source.path)).size, 18);
  assert.equal(inventory.reference.content.trim(), 'https://aprenderust.dev/');
  assert.deepEqual(inventory.sources.filter(source => source.empty).map(source => source.path.split('/').at(-1)), ['4.- underflow.md']);
  const ids = new Set(conceptPlans.map(concept => concept.id));
  for (const source of inventory.sources) {
    assert.equal(source.empty, !source.content.trim());
    assert.ok(['conservar', 'separar', 'completar', 'corregir'].includes(source.decision));
    assert.ok(source.reason.trim(), source.path);
    assert.ok(source.targets.length > 0, source.path);
    assert.ok(source.targets.every(id => ids.has(id)), source.path);
  }
  const snapshots = [inventory.reference, ...inventory.sources];
  for (const source of snapshots) {
    assert.equal(createHash('sha256').update(source.content).digest('hex'), source.sha256, source.path);
    assert.equal(Buffer.byteLength(source.content), source.bytes, source.path);
  }
  const originals = await readdir(inventory.inputRoot, {recursive: true}).catch(error => {
    if (error.code === 'ENOENT') return null;
    throw error;
  });
  if (originals) {
    const markdown = originals.filter(path => path.endsWith('.md')).map(path => inventory.inputRoot + '/' + path);
    const byPath = new Map(markdown.map(path => [path.normalize('NFC'), path]));
    assert.deepEqual([...byPath.keys()].sort(), snapshots.map(source => source.path).sort());
    for (const source of snapshots) assert.equal(await readFile(byPath.get(source.path), 'utf8'), source.content, source.path);
  }
});

const publishedConcepts = rustCurriculum.flatMap(group => group.children);

test('Rust publica sus fichas con identidad canónica en catálogo, sidebar y búsqueda', async () => {
  const rust = getTopics('lenguajes').find(topic => topic.id === 'rust');
  assert.ok(rust, 'Rust aparece en Lenguajes');
  assert.ok(!getTopics('analisis-de-datos').some(topic => topic.id === 'rust'));
  assert.deepEqual(rust.sections.filter(section=>section.concepts.some(specialized)).map(({id, label, collapsed, concepts}) => ({id, label, collapsed, ids: concepts.filter(specialized).map(concept => concept.id)})),
    rustCurriculum.map(({key, label, collapsed, children}) => ({id: key, label, collapsed, ids: children.map(concept => concept.id)})));
  const sidebar = createSidebars(catalog).lenguajes.find(item => item.label === 'Rust');
  assert.equal(sidebar.collapsed, true);
  assert.deepEqual(sidebar.items.map(item => item.label), rust.sections.map(group => group.label));
  const indexed = entries.filter(entry => entry.id.startsWith('lenguajes/rust/'));
  assert.deepEqual(indexed.filter(specialized).map(({id, href, context}) => ({id, href, context})),
    publishedConcepts.map(({id, path}) => ({id, href: path, context: 'Lenguajes / Rust'})));
  const scope = indexed.find(entry => entry.id.endsWith('/ambito-de-bloque'));
  assert.ok(scope.keywords.includes('E0425'));
  assert.equal(searchEntries(entries, 'Rust E0425')[0]?.id, scope.id);
  for (const {id, path} of publishedConcepts) {
    const doc = await readFile('docs/' + id + '.mdx', 'utf8');
    assert.ok(doc.includes(JSON.stringify(id)), id);
    assert.equal(resolvePracticeContext(path)?.profile.id, 'rust-wasip1', path);
  }
});

test('Concurrencia ofrece WASI para los ejemplos compatibles y comandos locales para los que crean hilos', async () => {
  const {groups} = parseRustSource(await readFile('specs/rust.md', 'utf8'));
  const section = groups.find(group => group.key === 'concurrencia');
  assert.ok(section, 'Falta publicar Concurrencia');
  assert.deepEqual(section.children.map(({meta}) => meta.id.split('/').at(-1)), [
    'definicion', 'hilos-y-join', 'hilos-con-alcance', 'canales', 'arc-y-mutex', 'send-y-sync', 'atomicos', 'interbloqueos',
  ]);
  const examples = section.children.flatMap(({body}) => body.examples);
  const threads = examples.filter(({id}) => [
    '/definicion/1', '/hilos-y-join/1', '/hilos-con-alcance/1', '/canales/2', '/arc-y-mutex/1', '/atomicos/2', '/interbloqueos/1',
  ].some(suffix => id.endsWith(suffix)));
  assert.equal(threads.length, 7);
  assert.ok(threads.every(example => example.external));
  const browser = examples.filter(example => !example.external);
  assert.deepEqual(browser.map(({id}) => id.replace('rust/concurrencia/', '')), [
    'hilos-y-join/2', 'canales/1', 'send-y-sync/1', 'send-y-sync/2', 'atomicos/1',
  ]);
  assert.deepEqual(browser.filter(example => example.diagnosticCode).map(example => example.diagnosticCode), ['E0373', 'E0277']);
  assert.equal(searchEntries(entries, 'Rust E0277 Send')[0]?.id, 'lenguajes/rust/concurrencia/send-y-sync');
});

test('Async distingue los futuros verificados en WASI del ejecutor que despierta un hilo nativo', async () => {
  const {groups} = parseRustSource(await readFile('specs/rust.md', 'utf8'));
  const section = groups.find(group => group.key === 'async');
  assert.ok(section, 'Falta publicar Async');
  assert.deepEqual(section.children.map(({meta}) => meta.id.split('/').at(-1)), [
    'definicion', 'async-y-await', 'async-move', 'poll-y-waker', 'pin-y-unpin', 'ejecutores', 'concurrencia-cooperativa', 'cancelacion',
  ]);
  const examples = section.children.flatMap(({body}) => body.examples);
  assert.equal(examples.length, 9);
  assert.deepEqual(examples.filter(example => example.external).map(example => example.id), ['rust/async/ejecutores/1']);
  const invalid = examples.find(example => example.diagnosticCode === 'E0728');
  assert.equal(invalid?.external, false);
  assert.equal(searchEntries(entries, 'Rust E0728 await')[0]?.id, 'lenguajes/rust/async/async-y-await');
});

test('Macros separa las expansiones verificadas en WASI del proyecto procedural de Cargo', async () => {
  const {groups} = parseRustSource(await readFile('specs/rust.md', 'utf8'));
  const section = groups.find(group => group.key === 'macros');
  assert.ok(section, 'Falta publicar Macros');
  assert.deepEqual(section.children.map(({meta}) => meta.id.split('/').at(-1)), [
    'definicion', 'macro-rules', 'fragmentos', 'repeticion', 'higiene', 'visibilidad-y-crate', 'procedimentales', 'expansion-y-diagnosticos',
  ]);
  const examples = section.children.flatMap(({body}) => body.examples);
  assert.equal(examples.length, 9);
  const local = examples.filter(example => example.external);
  assert.deepEqual(local.map(example => example.id), ['rust/macros/procedimentales/1']);
  assert.deepEqual(local[0].files.map(file => file.path), ['Cargo.toml', 'etiquetas/Cargo.toml', 'etiquetas/src/lib.rs', 'src/main.rs']);
  assert.equal(local[0].commands, 'cargo run --quiet --offline');
  assert.deepEqual(examples.filter(example => example.diagnosticCode).map(example => example.diagnosticCode), ['E0425', 'E0308']);
  assert.equal(searchEntries(entries, 'Rust E0308 expansión macro')[0]?.id, 'lenguajes/rust/macros/expansion-y-diagnosticos');
});

test('Unsafe y FFI verifica los invariantes en WASI y conserva el proyecto nativo con su fuente C', async () => {
  const {groups} = parseRustSource(await readFile('specs/rust.md', 'utf8'));
  const section = groups.find(group => group.key === 'unsafe-y-ffi');
  assert.ok(section, 'Falta publicar Unsafe y FFI');
  assert.deepEqual(section.children.map(({meta}) => meta.id.split('/').at(-1)), [
    'definicion', 'punteros-crudos', 'funciones-unsafe', 'envolturas-seguras', 'abi-y-extern', 'repr-c', 'cstr-y-cstring', 'proyecto-con-c',
  ]);
  const examples = section.children.flatMap(({body}) => body.examples);
  assert.equal(examples.length, 9);
  const local = examples.filter(example => example.external);
  assert.deepEqual(local.map(example => example.id), ['rust/unsafe-y-ffi/proyecto-con-c/1']);
  assert.deepEqual(local[0].files.map(({path, language}) => [path, language]), [
    ['Cargo.toml', 'toml'], ['build.rs', 'rust'], ['c/inventario.c', 'c'], ['src/main.rs', 'rust'],
  ]);
  assert.equal(local[0].commands, 'cargo run --quiet --offline');
  assert.equal(examples.find(example => example.diagnosticCode === 'E0133')?.external, false);
  assert.equal(searchEntries(entries, 'Rust E0133 unsafe')[0]?.id, 'lenguajes/rust/unsafe-y-ffi/funciones-unsafe');
});

test('Rust publica diagnósticos con su corrección y verifica las dos variantes de Option y Result', async () => {
  const {groups} = parseRustSource(await readFile('specs/rust.md', 'utf8'));
  const notes = new Map(groups.flatMap(group => group.children.map(({meta, body}) => [meta.id, body.examples])));
  for (const [path, codes] of [
    ['ownership/move', ['E0382']],
    ['referencias-y-prestamos/conflictos', ['E0499', 'E0502']],
  ]) {
    const examples = notes.get('lenguajes/rust/' + path);
    assert.ok(examples, path);
    assert.deepEqual(examples.filter(example => example.resultKind === 'error-compilacion')
      .map(example => example.diagnosticCode), codes);
    assert.ok(examples.some(example => example.resultKind === 'salida' && example.expected), path);
    for (const code of codes) {
      assert.equal(searchEntries(entries, 'Rust ' + code)[0]?.id, 'lenguajes/rust/' + path);
    }
  }
  for (const [path, variants] of [
    ['enums-y-patrones/option', ['Some', 'None']],
    ['errores-y-conversiones/result', ['Ok', 'Err']],
  ]) {
    const expected = notes.get('lenguajes/rust/' + path)?.map(example => example.expected).join('\n');
    assert.ok(expected, path);
    for (const variant of variants) assert.match(expected, new RegExp('\\b' + variant + '\\b'));
  }
});

test('Rust distingue salida, diagnóstico, fallo en ejecución, prueba y procedimiento', () => {
  const parsed = parseRustSource(course(result('salida')));
  assert.equal(parsed.edition, '2024');
  const note = parsed.groups[0].children[0];
  assert.equal(note.meta.id, 'lenguajes/rust/hola-mundo/definicion');
  assert.deepEqual(note.body.examples[0].files, [{path: 'main.rs', language: 'rust', code: display}]);
  const cases = [
    result('salida'),
    result('error-compilacion', block('rust', 'fn main() { println!("{secreto}"); }'),
      '**Código de error** `E0425`\n\n**Resultado esperado** El identificador está fuera de alcance.'),
    result('error-ejecucion', block('rust', 'fn main() { panic!("fallo de ejemplo"); }')),
    result('prueba', block('rust', '#[test]\nfn suma() { assert_eq!(2 + 2, 4); }'), '**Pruebas esperadas** 1\n' + expectedLine),
    result('procedimiento', block('bash', 'cargo new hola')),
  ];
  assert.deepEqual(cases.map(example => parseExample(example).resultKind),
    ['salida', 'error-compilacion', 'error-ejecucion', 'prueba', 'procedimiento']);
  assert.equal(parseExample(cases[1]).diagnosticCode, 'E0425');
  assert.equal(parseExample(cases[4]).commands, 'cargo new hola');
  assert.ok(cases.every(example => parseExample(example).external));
});

test('Rust valida el recuento de pruebas y permite verificar un proyecto antes de ejecutar su binario', () => {
  const unit = block('rust', '#[test]\nfn suma() { assert_eq!(2 + 2, 4); }');
  const trials = count => `**Pruebas esperadas** ${count}\n` + expectedLine;
  const parsed = parseExample(result('prueba', unit, trials(1)));
  assert.equal(parsed.testCount, 1);
  assert.equal(parsed.resultLabel, 'Ver pruebas esperadas');
  assert.throws(() => parseExample(result('prueba', unit)), /Pruebas esperadas/);
  for (const count of [0, -1, 1.5, 'dos', '1e2']) {
    assert.throws(() => parseExample(result('prueba', unit, trials(count))), /Pruebas esperadas/);
  }
  assert.throws(() => parseExample(result('salida', unit, trials(1))), /Pruebas esperadas/);
  const contents = [
    file('Cargo.toml', 'toml', '[package]\nname = "hola"\nversion = "0.1.0"\nedition = "2024"'),
    file('src/main.rs', 'rust', display + '\n' + '#[test]\nfn suma() { assert_eq!(2 + 2, 4); }'),
    block('bash', 'cargo test --quiet --offline\ncargo run --quiet --offline'),
  ].join('\n\n');
  assert.equal(parseExample(result('salida', contents, trials(1))).testCount, 1);
  assert.throws(() => parseExample(result('salida', contents, trials(1)).replace('cargo test --quiet --offline\n', '')), /Pruebas esperadas/);
});

test('el inventario final incluye el binario, la biblioteca y pruebas que se reproducen con Cargo', async () => {
  const {groups} = parseRustSource(await readFile('specs/rust.md', 'utf8'));
  const find = key => groups.flatMap(group => group.children).find(({meta}) => meta.id.endsWith('/' + key))?.body.examples[0];
  for (const key of ['unitarias', 'integracion', 'documentacion']) {
    const example = find('pruebas/' + key);
    assert.equal(example?.resultKind, 'prueba', key);
    assert.ok(example.testCount > 0, key);
  }
  const project = find('ejemplo-integrador/inventario');
  assert.ok(project);
  assert.deepEqual(project.files.map(file => file.path), ['Cargo.toml', 'src/lib.rs', 'src/main.rs', 'tests/inventario.rs']);
  assert.equal(project.commands, 'cargo test --quiet --offline\ncargo run --quiet --offline');
  assert.equal(project.testCount, 4);
  assert.match(project.expected, /Reposición: L-12, M-4/);
  const match = searchEntries(entries, 'Rust utilidad de inventario')[0];
  assert.equal(match?.id, 'lenguajes/rust/ejemplo-integrador/inventario');
});

test('Rust diferencia los canales de salida y conserva los saltos de línea del resultado comprobable', () => {
  const output = parseExample(result('salida', block('rust', display), '**Resultado esperado** "¡Listo!\\n"'));
  assert.equal(output.expected, '¡Listo!\n');
  assert.equal(output.textOutput, output.expected);
  assert.equal(output.channel, 'stdout');
  const stderr = parseExample(result('salida', block('rust', display), '**Canal** stderr\n**Resultado esperado** "Aviso\\n"'));
  assert.equal(stderr.channel, 'stderr');
  assert.match(stderr.resultLabel, /stderr/);
  assert.throws(() => parseExample(result('salida', block('rust', display), '**Canal** otro\n**Resultado esperado** "Aviso"')), /Canal/);
  assert.throws(() => parseExample(result('salida', block('rust', display), '**Resultado esperado** "sin cerrar')), /Resultado esperado/);
});

test('Rust conserva los archivos de un proyecto y los comandos para reproducirlo', () => {
  const contents = [
    file('Cargo.toml', 'toml', '[package]\nname = "hola"\nedition = "2024"'),
    file('src/main.rs', 'rust', display),
    block('bash', 'cargo run'),
  ].join('\n\n');
  const example = parseExample(result('salida', contents));
  assert.deepEqual(example.files.map(file => file.path), ['Cargo.toml', 'src/main.rs']);
  assert.equal(example.commands, 'cargo run');
  assert.equal(example.textOutput, 'Aparece el saludo.');

  assert.throws(() => parseExample(result('salida', contents.replace('src/main.rs', '../main.rs'))), /Archivo inválido/);
  assert.throws(() => parseExample(result('salida', contents.replace('Cargo.toml', 'src/main.rs'))), /Archivo repetido/);
  assert.throws(() => parseExample(result('salida', contents.replace(block('bash', 'cargo run'), ''))), /comando/);
});

test('Rust rechaza resultados ausentes, ambiguos o incompatibles con el ejemplo', () => {
  assert.throws(() => parseExample(result('supuesto')), /Tipo de resultado/);
  assert.throws(() => parseExample(result('salida').replace('**Tipo de resultado** salida', '')), /Tipo de resultado/);
  assert.throws(() => parseExample(result('salida').replace(expectedLine, '')), /Resultado esperado/);
  assert.throws(() => parseExample(result('salida') + '\n' + expectedLine), /Resultado esperado/);
  assert.throws(() => parseExample(result('salida', block('bash', 'cargo new hola'))), /Rust/);
  assert.throws(() => parseExample(result('salida') + '\n**Código de error** `E0425`'), /Código de error/);
  assert.throws(() => parseExample(result('error-compilacion') + '\n**Código de error** `no-es-rust`'), /Código de error/);
  assert.throws(() => parseExample(result('salida', '')), /código|bloque/);
  assert.throws(() => parseExample(result('salida', block('rust', '  '))), /código|bloque/);
});

test('Rust valida el árbol editorial y detecta omisiones y claves repetidas de fichas', () => {
  const hello = course(result('salida'));
  const group = hello.slice(hello.indexOf('## Hola Mundo'), hello.indexOf('## Fuentes'));
  const variable = group.replace('Hola Mundo', 'Variables').replace('`hola-mundo`', '`variables`');
  assert.throws(() => parseRustSource('# Rust\n\n' + variable + group + '## Fuentes\n\n- Referencia.\n'), /Orden/);
  assert.throws(() => parseRustSource(hello.replace('`hola-mundo`', '`otro-grupo`')), /fuera del árbol/);
  assert.throws(() => parseRustSource(hello.replace('`definicion`', '`otro-concepto`')), /fuera del árbol/);
  assert.throws(() => parseRustSource(hello.replace('**Búsqueda** primer programa', '')), /Ficha duplicada o incompleta/);
  assert.throws(() => parseRustSource(hello.replace('### Definición', '### Otra ficha')), /Definición inicial/);
  assert.throws(() => parseRustSource(hello.replace('## Fuentes', group + '## Fuentes')), /Grupo repetido/);
  const note = group.slice(group.indexOf('### Definición'));
  assert.throws(() => parseRustSource(hello.replace('## Fuentes', note + '## Fuentes')), /Ficha duplicada/);
});

test('los encabezados en un bloque de código Rust se conservan como código', () => {
  const code = 'fn main() {\n    println!("{}", r#"\n## Encabezado\n### Ficha\n#### Ejemplo\n"#);\n}';
  assert.equal(parseExample(result('salida', block('rust', code))).code, code);
});
