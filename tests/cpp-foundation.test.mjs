import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {link, mkdir, mkdtemp, readFile, rm, stat, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import {parseCppSource, prepareCppSource} from '../scripts/lib/cpp-notes.mjs';
import {emitCourse} from '../scripts/lib/course-notes.mjs';
import JSZip from 'jszip';

const source = await readFile(new URL('../specs/cpp.md', import.meta.url), 'utf8');
const {groups: groupsPublished, downloads} = parseCppSource(source);
const recipes = groupsPublished.flatMap(group => group.children.flatMap(({body}) => body.examples));
const flags = ['-std=c++20', '-Wall', '-Wextra', '-Wpedantic', '-pedantic-errors'];
const challengeId = 'cpp/control-flujo/patrones-secuencias/resumen-mediciones';
const inventoryId = 'cpp/colecciones-basicas/definicion/valorar-inventario';
const polymorphicId = 'cpp/polimorfismo/destructor-virtual/equipos-polimorficos';
const genericLibraryId = 'cpp/algoritmos-stl/sort/biblioteca-generica';
const capstoneId = 'cpp/ejercicios/proyecto-cmake/construir-inventario';
const capstone = recipes.find(({id}) => id === capstoneId);
const projectFiles = ['CMakeLists.txt', 'datos/productos.csv', 'include/inventario.hpp', 'src/inventario.cpp',
  'src/inventario_csv.cpp', 'src/main.cpp', 'tests/inventario_test.cpp'];
const modernPrefix = 'cpp/cpp-moderno/';
const modernRecipes = recipes.filter(({id}) => id.startsWith(modernPrefix));
const platformGroups = ['concurrencia', 'interoperabilidad', 'herramientas'];
const platformRecipes = recipes.filter(({id}) => platformGroups.includes(id.split('/')[1]));

test('el árbol del SDD declara 30 grupos y 301 rutas, con Definición al inicio y dependencias previas', async () => {
  const markdown = await readFile(new URL('../specs/cpp-sdd.md', import.meta.url), 'utf8');
  const table = markdown.split('## 2. Temario y dependencias')[1].split('### Retos')[0];
  const rows = [...table.matchAll(/^\| (.+?) \[`([a-z0-9-]+)`\] \| (B[1-5]) \| ([^|]+) \| (.+) \|$/gm)];
  assert.equal(rows.length, 30);
  const groups = new Map();
  const totals = new Map();
  const published = [];
  for (const [, , key, block, requirements, children] of rows) {
    assert.equal(groups.has(key), false, key);
    const dependencies = [...requirements.matchAll(/`([a-z0-9-]+)`/g)].map(match => match[1]);
    assert.ok(dependencies.every(item => groups.has(item)), key);
    const notes = [...children.matchAll(/\[`([a-z0-9-]+)`\]/g)].map(match => match[1]);
    assert.equal(notes[0], 'definicion', key);
    assert.equal(new Set(notes).size, notes.length, key);
    const ids = notes.map(note => `lenguajes/cpp/${key}/${note}`);
    groups.set(key, ids);
    published.push([key, ids]);
    totals.set(block, (totals.get(block) ?? 0) + notes.length);
  }
  assert.deepEqual([...totals.values()], [66, 103, 90, 35, 7]);
  assert.deepEqual(groupsPublished.slice(0, published.length).map(({key, children}) => [key, children.map(({meta}) => meta.id)]), published,
    'Los bloques B1 a B5 deben seguir el orden del SDD');
  for (const {key, children} of groupsPublished) {
    const planned = groups.get(key);
    assert.ok(planned, key);
    const ids = children.map(({meta}) => meta.id);
    assert.deepEqual(planned.filter(id => ids.includes(id)), ids, key);
  }
});

test('el generador coteja las fichas de C++ y conserva clave, archivo, resultado y símbolos', async () => {
  assert.equal(await emitCourse({tool: 'cpp', component: 'Cpp', parse: prepareCppSource, check: true}), 301);
  const group = groupsPublished.find(({key}) => key === 'funciones');
  const {body, meta} = group.children.find(({meta}) => meta.id.endsWith('/referencias'));
  const [recipe] = body.examples;
  assert.equal(group.children[0].meta.label, 'Definición');
  assert.equal(meta.id, 'lenguajes/cpp/funciones/referencias');
  assert.ok(meta.keywords.includes('T&'));
  assert.deepEqual(body.related, ['lenguajes/cpp/funciones/definicion']);
  assert.equal(recipe.id, 'cpp/funciones/referencias/modificar-valor');
  assert.equal(recipe.filename, 'main.cpp');
  assert.equal(recipe.profile, 'cpp20-hosted');
  assert.equal(recipe.external, true);
  assert.deepEqual(recipe.expected, {stdout: '5\n', stderr: '', status: 0});
});

test('B5 integra los retos canónicos y empaqueta el proyecto con el CSV y sus pruebas', async () => {
  const group = groupsPublished.find(({key}) => key === 'ejercicios');
  assert.ok(group, 'Falta el grupo de ejercicios integradores');
  const targets = {
    'resumen-mediciones': challengeId, inventario: inventoryId,
    'equipos-polimorficos': polymorphicId, 'biblioteca-generica': genericLibraryId,
    'inventario-archivos': capstoneId,
  };
  for (const [key, target] of Object.entries(targets)) {
    const {body} = group.children.find(({meta}) => meta.id.endsWith('/' + key));
    const conceptId = 'lenguajes/' + target.slice(0, target.lastIndexOf('/'));
    assert.ok(body.related.includes(conceptId), key);
    assert.equal(body.examples.length, 0, key);
    assert.ok(recipes.some(({id}) => id === target), target);
  }
  assert.equal(capstone.expected.stdout, '35500\n35500\n');
  const seed = downloads['datos/productos.csv'];
  assert.equal(capstone.expectedFiles['copia.csv'], seed.toString());
  const {downloads: archives} = await prepareCppSource(source);
  const zip = await JSZip.loadAsync(archives[capstone.archive]);
  const root = 'construir-inventario/';
  assert.deepEqual(Object.values(zip.files).filter(file => !file.dir).map(({name}) => name.slice(root.length)).sort(), projectFiles);
  assert.deepEqual(await zip.file(root + 'datos/productos.csv').async('nodebuffer'), seed);
  const unlinked = source.replace('**Ver también** `control-flujo/patrones-secuencias`\n\n### Inventario en memoria', '### Inventario en memoria');
  assert.notEqual(unlinked, source);
  assert.throws(() => parseCppSource(unlinked), /Ficha duplicada o incompleta: lenguajes\/cpp\/ejercicios\/resumen-mediciones/);
});

test('B4 nativo fija las salidas de concurrencia, empaqueta C y C++ y publica diagnósticos de dos sanitizadores', async () => {
  const byId = new Map(platformRecipes.map(recipe => [recipe.id, recipe]));
  assert.equal(byId.get('cpp/concurrencia/atomic/contar-operaciones')?.expected.stdout, '2000\n');
  const linkage = byId.get('cpp/interoperabilidad/extern-c/enlazar-objeto-c');
  assert.ok(linkage, 'Falta el proyecto que enlaza C y C++');
  assert.match(linkage.commands, /cc -std=c17[^\n]+medicion\.c/);
  assert.match(linkage.commands, /c\+\+ -std=c\+\+20[^\n]+medicion\.o/);
  const {downloads: archives} = await prepareCppSource(source);
  const zip = await JSZip.loadAsync(archives[linkage.archive]);
  assert.ok(zip.file('enlazar-objeto-c/medicion.c'));
  assert.match(await zip.file('enlazar-objeto-c/medicion.h').async('string'), /extern "C"/);
  const sockets = [...byId.values()].filter(({id}) => id.startsWith('cpp/interoperabilidad/sockets/'));
  assert.deepEqual(sockets.map(({profile}) => profile), ['cpp20-posix', 'cpp20-win32']);
  assert.match(sockets[1].commands, /Ws2_32\.lib/i);
  const sanitizers = [...byId.values()].filter(({id}) => id.startsWith('cpp/herramientas/sanitizers/'));
  assert.deepEqual(sanitizers.map(({resultKind, expected}) => [resultKind, expected.phase, expected.fragment]),
    [['diagnostico', 'ejecucion', 'heap-buffer-overflow'], ['diagnostico', 'ejecucion', 'signed integer overflow']]);
});

test('C++ moderno declara modos distintos, un Concept que rechaza texto y un módulo descargable', async () => {
  const modern = modernRecipes.map(({id, profile}) => [id.slice(modernPrefix.length), profile]);
  assert.deepEqual(modern.filter(([, profile]) => profile === 'cpp23-hosted').map(([id]) => id),
    ['expected/validar-entrada', 'print/formatear-salida']);
  const rejected = modernRecipes.find(({id}) => id.endsWith('/rechazar-texto'));
  assert.equal(rejected?.resultKind, 'diagnostico');
  assert.equal(rejected?.expected.fragment, 'EnteroMedible');
  const module = modernRecipes.find(({id}) => id.endsWith('/importar-mediciones'));
  assert.deepEqual(module?.sourceFiles.map(({path, language}) => [path, language]), [['mediciones.cppm', 'cpp']]);
  const course = await prepareCppSource(source);
  const zip = await JSZip.loadAsync(course.downloads[module.archive]);
  const entry = 'importar-mediciones/mediciones.cppm';
  assert.match(await zip.file(entry).async('string'), /export module mediciones;/);
  assert.throws(() => parseCppSource(source.replace('```cpp mediciones.cppm', '```c mediciones.cppm')), /Archivo de proyecto inválido/);
  const start = source.indexOf('#### Valida una cantidad sin lanzar excepciones');
  const end = source.indexOf('\n### ', start + 1);
  const recipe = source.slice(start, end);
  assert.ok(recipe.includes('-std=c++23'));
  assert.throws(() => parseCppSource(source.replace(recipe, recipe.replace('-std=c++23', '-std=c++20'))), /Estándar de compilación incompatible/);
});

test('el reto de mediciones publica una receta con la semilla y el resultado del SDD', () => {
  const challenge = recipes.find(({id}) => id === challengeId);
  assert.ok(challenge, 'Falta la receta de resumen de mediciones');
  assert.equal(challenge.stdin, '4 12 0 12 4\n');
  assert.deepEqual(challenge.expected, {stdout: 'Cuenta: 4\nSuma: 28\nMáximo: 12\nMedia: 7\n', stderr: '', status: 0});
});

test('el inventario de B2 publica la semilla, el resultado y las dos unidades de traducción', () => {
  const inventory = recipes.find(({id}) => id === inventoryId);
  assert.ok(inventory, 'Falta la receta de inventario de B2');
  assert.equal(inventory.filename, 'main.cpp');
  assert.equal(inventory.stdin, '1 "Sensor" 12500 2\n2 "Cable USB" 3500 3\n3 "Adaptador" 12500 0\n');
  assert.deepEqual(inventory.expected, {stdout: '35500\n', stderr: '', status: 0});
  assert.deepEqual(inventory.sourceFiles.map(({path}) => path), ['inventario.h', 'inventario.cpp']);
  assert.equal(inventory.external, true);
});

test('el reto polimórfico conserva el despacho y el orden de destrucción observables', () => {
  const challenge = recipes.find(({id}) => id === polymorphicId);
  assert.ok(challenge, 'Falta el reto de equipos polimórficos');
  assert.equal(challenge.external, true);
  assert.equal(challenge.filename, 'main.cpp');
  assert.deepEqual(challenge.expected, {
    stdout: 'Sensor: 21 C\nActuador: encendido\nDestruye actuador\nDestruye sensor\n', stderr: '', status: 0,
  });
  const invalid = recipes.find(({id}) => id === 'cpp/polimorfismo/override-final/rechazo-firma-distinta');
  assert.equal(invalid?.resultKind, 'diagnostico');
  assert.equal(invalid?.expected.fragment, 'override');
});

test('B3 ordena inventario por precio e id, acredita la instanciación inválida y enlaza vector y array', () => {
  const challenge = recipes.find(({id}) => id === genericLibraryId);
  assert.ok(challenge, 'Falta el reto de biblioteca genérica');
  assert.equal(challenge.external, true);
  assert.equal(challenge.stdin, '1 "Sensor" 12500 2\n2 "Cable USB" 3500 3\n3 "Adaptador" 12500 0\n');
  assert.deepEqual(challenge.expected, {stdout: '2 Cable USB 3500\n1 Sensor 12500\n99: ausente\n', stderr: '', status: 0});
  const invalid = recipes.find(({id}) => id === 'cpp/plantillas/instanciacion/rechazo-instanciacion');
  assert.equal(invalid?.resultKind, 'diagnostico');
  assert.equal(invalid?.expected.line, 2);
  const notes = groupsPublished.flatMap(group => group.children);
  assert.deepEqual(notes.filter(({meta}) => /\/(vector|std-array)$/.test(meta.id)).map(({meta}) => meta.id),
    ['lenguajes/cpp/tipos-compuestos/std-array', 'lenguajes/cpp/colecciones-basicas/vector']);
  const containers = notes.find(({meta}) => meta.id === 'lenguajes/cpp/contenedores/definicion');
  assert.ok(containers?.body.related.includes('lenguajes/cpp/tipos-compuestos/std-array'));
  assert.ok(containers?.body.related.includes('lenguajes/cpp/colecciones-basicas/vector'));
});

test('el contrato de C++ rechaza fichas, recetas o resultados inválidos', () => {
  const start = source.indexOf('#### Modificar el valor original');
  const recipe = source.slice(start, source.indexOf('\n### ', start) + 1);
  for (const [markdown, pattern] of [
    [source.replace('### Definición', '### Otro tema'), /Falta Definición inicial/],
    [source.replace('**Clave** `definicion`', '**Clave** `otra`'), /Clave de Definición inválida/],
    [source.replace('**Clave** `referencias`', '**Clave** `definicion`'), /Ficha duplicada/],
    [source.replace(recipe, recipe + recipe), /Receta de C\+\+ duplicada/],
    [source.replace('`main.cpp`', '`../main.cpp`'), /Receta de C\+\+ incompleta/],
    [source.replace('`cpp20-hosted`', '`c17-hosted`'), /Receta de C\+\+ incompleta/],
    [source.replace('"status":0', '"status":"0"'), /Resultado esperado inválido/],
  ]) assert.throws(() => parseCppSource(markdown), pattern);
});

const nativeCompilers = [...new Set([process.env.CXX ?? 'c++', 'clang++'])];
const posixOnly = process.platform === 'win32' ? 'Recorrido para GCC y Clang con terminal POSIX' : false;
const channels = ({stdout, stderr, status}) => ({stdout, stderr, status});

async function nativeRunner(t, compiler) {
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-cpp-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const run = (command, args, input, cwd = directory) => spawnSync(command, args, {cwd, input, encoding: 'utf8', timeout: 15_000,
    env: {...process.env, LC_ALL: 'C', ALLDOC_CPP_COMPILER: compiler, CXX: compiler}});
  const version = run(compiler, ['--version']);
  assert.equal(version.status, 0, version.error?.message || version.stderr);
  t.diagnostic(version.stdout.split('\n')[0]);
  async function execute(recipe, code = recipe.code, cwd = directory) {
    await writeFile(join(cwd, recipe.filename), code + '\n');
    for (const {path, code: file} of recipe.sourceFiles ?? []) {
      const target = join(cwd, path);
      await mkdir(dirname(target), {recursive: true});
      await writeFile(target, file + '\n');
    }
    for (const path of recipe.inputFiles ?? []) {
      const target = join(cwd, path);
      await mkdir(dirname(target), {recursive: true});
      await writeFile(target, downloads[path]);
    }
    const commands = recipe.commands.replace(/^(\s*)c\+\+(?= )/gm, '$1"$ALLDOC_CPP_COMPILER"');
    const result = run('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', commands], undefined, cwd);
    assert.equal(result.error, undefined, recipe.id);
    assert.equal(result.signal, null, recipe.id);
    return result;
  }
  return {directory, run, execute};
}

test('GCC y Clang cotejan las recetas publicadas de C++ con sus entradas, archivos y diagnósticos', {skip: posixOnly}, async t => {
  for (const compiler of nativeCompilers) {
    const {directory, run, execute} = await nativeRunner(t, compiler);
    for (const recipe of recipes.filter(recipe => !recipe.id.startsWith(modernPrefix) && !platformRecipes.includes(recipe) && recipe.id !== capstoneId)) {
      for (const path of Object.keys(recipe.expectedFiles ?? {})) await rm(join(directory, path), {force: true});
      const result = await execute(recipe);
      if (recipe.resultKind === 'diagnostico') {
        const {line, phase, fragment} = recipe.expected;
        assert.equal(result.status === 0, phase === 'advertencia', recipe.id + '\n' + result.stderr);
        assert.ok(result.stderr.includes(fragment), result.stderr);
        if (line) assert.match(result.stderr, new RegExp(`main\\.cpp:${line}:`));
        if (phase === 'advertencia') assert.match(result.stderr, /warning:/);
        if (phase === 'enlace') assert.match(result.stderr, /undefined|unresolved/i);
      } else {
        assert.deepEqual(channels(result), recipe.expected, recipe.id);
        for (const [path, bytes] of Object.entries(recipe.expectedFiles ?? {})) {
          if (bytes === null) await assert.rejects(readFile(join(directory, path)), {code: 'ENOENT'});
          else assert.deepEqual(await readFile(join(directory, path)), Buffer.from(bytes), recipe.id + ' · ' + path);
        }
        if (recipe.id.endsWith('/argumentos-main/comprobar-argumentos-main')) {
          assert.deepEqual(channels(run('./ejemplo', [])), {stdout: '', stderr: 'Uso: ejemplo NOMBRE\n', status: 1});
        }
      }
      if (recipe.id === challengeId) {
        for (const [input, stderr] of [
          ['', 'Cantidad inválida\n'], ['0\n', 'Cantidad inválida\n'], ['1+4\n', 'Cantidad inválida\n'],
          ['1000001\n', 'Cantidad inválida\n'], ['2 1\n', 'Medición inválida\n'],
          ['1 12x\n', 'Medición inválida\n'], ['1 1000000001\n', 'Medición inválida\n'],
          ['1 999999999999999999999999\n', 'Medición inválida\n'], ['2 4 no-numérico\n', 'Medición inválida\n'],
          ['2 1 2 3\n', 'Sobran datos\n'], ['2 1 2 palabra\n', 'Sobran datos\n'],
        ]) assert.deepEqual(channels(run('./ejemplo', [], input)), {stdout: '', stderr, status: 1}, input);
        assert.deepEqual(channels(run('./ejemplo', [], '2\n-5 -4  \n')),
          {stdout: 'Cuenta: 2\nSuma: -9\nMáximo: -4\nMedia: -4.5\n', stderr: '', status: 0});
        assert.deepEqual(channels(run('./ejemplo', [], '1 -8')),
          {stdout: 'Cuenta: 1\nSuma: -8\nMáximo: -8\nMedia: -8\n', stderr: '', status: 0});
      }
      if (recipe.id === inventoryId) {
        for (const [input, stdout] of [['', '0\n'], ['4 "Una fila" 2 3', '6\n'],
          ['1 "Sensor" 4 0\n2 "Cable" 4 2\n', '8\n']]) {
          assert.deepEqual(channels(run('./ejemplo', [], input)), {stdout, stderr: '', status: 0}, input);
        }
        for (const input of ['1 "Uno" 2 3\n1 "Dos" 2 5\n', '0 "Sin id" 2 5', '1 "" 2 5', '1 "Uno" 2 -5',
          '1 "Uno" -2 5', '1 "Uno" 2', 'letra', '2147483648 "Exceso" 2 3']) {
          assert.deepEqual(channels(run('./ejemplo', [], input)), {stdout: '', stderr: 'Producto inválido\n', status: 1}, input);
        }
        const huge = ' "Máximo" 2147483647 2147483647\n';
        assert.deepEqual(channels(run('./ejemplo', [], '1' + huge + '2' + huge + '3' + huge)),
          {stdout: '', stderr: 'Valor fuera de rango\n', status: 1});
      }
      if (recipe.id === polymorphicId) {
        const extended = recipe.code.replace('int main() {', `class Repetidor final : public Equipo {
public:
    void describir() const override { std::cout << "Repetidor: en línea\\n"; }
    ~Repetidor() override { std::cout << "Destruye repetidor\\n"; }
};

int main() {`).replace('    for (const auto& equipo : equipos)',
          '    equipos.push_back(std::make_unique<Repetidor>());\n    for (const auto& equipo : equipos)');
        assert.deepEqual(channels(await execute(recipe, extended)), {
          stdout: 'Sensor: 21 C\nActuador: encendido\nRepetidor: en línea\nDestruye repetidor\nDestruye actuador\nDestruye sensor\n',
          stderr: '', status: 0,
        });
      }
      if (recipe.id === genericLibraryId) {
        for (const [input, stdout] of [
          ['', '99: ausente\n'],
          ['3 "Agotado" 1 0\n', '99: ausente\n'],
          ['6 "B" 7 1\n3 "A" 7 2\n', '3 A 7\n6 B 7\n99: ausente\n'],
          ['99 "Repuesto" 12 1\n', '99 Repuesto 12\n99: Repuesto\n'],
        ]) assert.deepEqual(channels(run('./ejemplo', [], input)), {stdout, stderr: '', status: 0}, input);
        for (const input of ['2 "Cable" x 3\n', '2 "Cable" 1 1\n2 "Otro" 2 1\n']) {
          assert.deepEqual(channels(run('./ejemplo', [], input)), {stdout: '', stderr: 'Producto inválido\n', status: 1}, input);
        }
      }
    }
    const reference = recipes.find(({id}) => id === 'cpp/funciones/referencias/modificar-valor');
    const edited = await execute(reference, reference.code.replace('cantidad{4}', 'cantidad{9}'));
    assert.deepEqual(channels(edited), {...reference.expected, stdout: '10\n'});
    await writeFile(join(directory, reference.filename), reference.code.replace('incrementar(cantidad);', 'incrementar(4);') + '\n');
    const rejected = run(compiler, [...flags, '-fsyntax-only', reference.filename]);
    assert.equal(rejected.status, 1, rejected.error?.message || rejected.stderr);
    assert.match(rejected.stderr, /incrementar/);
  }
});

test('B5 construye el ZIP descargado, conserva el CSV y detecta regresiones con CTest', {skip: posixOnly}, async t => {
  assert.ok(capstone, 'Falta el proyecto integrador');
  const zip = await JSZip.loadAsync(await readFile(new URL('../static/practice/cpp/' + capstone.archive, import.meta.url)));
  const seed = downloads['datos/productos.csv'];
  const header = seed.toString().split('\n')[0];
  for (const compiler of nativeCompilers) {
    const {directory, run} = await nativeRunner(t, compiler);
    for (const path of projectFiles) {
      const destination = join(directory, path);
      await mkdir(dirname(destination), {recursive: true});
      await writeFile(destination, await zip.file('construir-inventario/' + path).async('nodebuffer'));
    }

    const missingLibrary = run(compiler, [...flags, '-Iinclude', 'src/main.cpp', '-o', 'app-sin-biblioteca']);
    assert.notEqual(missingLibrary.status, 0);
    assert.match(missingLibrary.stderr, /undefined|unresolved/i);
    assert.match(missingLibrary.stderr, /valor_total/);
    const recovered = run(compiler, [...flags, '-Iinclude', 'src/main.cpp', 'src/inventario.cpp', 'src/inventario_csv.cpp', '-o', 'app']);
    assert.equal(recovered.status, 0, recovered.stderr);
    assert.deepEqual(channels(run('./app', [])), {stdout: '35500\n', stderr: '', status: 0});

    const built = run('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', capstone.commands]);
    const ctest = await readFile(join(directory, 'pruebas.log'), 'utf8').catch(() => '');
    assert.deepEqual(channels(built), capstone.expected, built.stderr + '\n' + ctest);
    assert.match(ctest, /100% tests passed, 0 tests failed out of 5/);
    const saved = join(directory, 'copia.csv');
    const input = join(directory, 'datos/productos.csv');
    assert.deepEqual(await readFile(saved), seed);
    assert.deepEqual(await readFile(input), seed);

    const copy = (file, output = 'copia.csv') => channels(run('./build/app', [file, output]));
    const failed = stderr => ({stdout: '', stderr: stderr + '\n', status: 1});
    assert.deepEqual(copy('ausente.csv'), failed('No se pudo abrir el CSV de entrada'));
    assert.deepEqual(copy('datos/productos.csv', 'datos/productos.csv'), failed('Usa una ruta distinta para la copia'));
    await link(input, join(directory, 'alias.csv'));
    assert.deepEqual(copy('datos/productos.csv', 'alias.csv'), failed('Usa una ruta distinta para la copia'));
    for (const [csv, error] of [
      ['id,nombre\n1,Sensor\n', 'Cabecera CSV inválida'],
      [seed + '4,Incompleto,7\n', 'Fila CSV inválida en línea 5'],
      [header + '\n1,"Cable",3,2\n', 'Fila CSV inválida en línea 2'],
      [header + '\n1,Cable,3x,2\n', 'Fila CSV inválida en línea 2'],
      [header + '\n1,Cable,3,2,campo extra\n', 'Fila CSV inválida en línea 2'],
      [header + '\n1,Cable,9999999999999999,2\n', 'Fila CSV inválida en línea 2'],
      [seed + '2,Duplicado,1,4\n', 'Identificador repetido'],
      [header + '\n1,Cable,3,-2\n', 'Producto inválido'],
      [header + '\n1,A,2147483647,2147483647\n2,B,2147483647,2147483647\n3,C,2147483647,2147483647\n', 'Valor fuera de rango'],
    ]) {
      await writeFile(join(directory, 'invalido.csv'), csv);
      assert.deepEqual(copy('invalido.csv'), failed(error), csv);
      assert.deepEqual(await readFile(saved), seed, 'Una entrada inválida no debe reemplazar la copia');
    }
    assert.deepEqual(await readFile(input), seed);
    await writeFile(join(directory, 'crlf.csv'), seed.toString().replaceAll('\n', '\r\n').trimEnd());
    assert.deepEqual(copy('crlf.csv'), {stdout: '35500\n', stderr: '', status: 0});
    assert.deepEqual(await readFile(saved), seed);
    await writeFile(join(directory, 'vacio.csv'), header + '\n');
    assert.deepEqual(copy('vacio.csv'), {stdout: '0\n', stderr: '', status: 0});
    assert.equal(await readFile(saved, 'utf8'), header + '\n');
    await mkdir(join(directory, 'salida-ocupada'));
    const blocked = copy('datos/productos.csv', 'salida-ocupada');
    assert.equal(blocked.status, 1, blocked.stderr);
    assert.equal(blocked.stdout, '');
    await assert.rejects(stat(join(directory, 'salida-ocupada.temporal')), {code: 'ENOENT'});
    assert.ok((await stat(join(directory, 'salida-ocupada'))).isDirectory());

    const library = join(directory, 'src/inventario.cpp');
    const correct = await readFile(library, 'utf8');
    const mutated = correct.replace('total += importe;', 'total += 1;');
    assert.notEqual(mutated, correct);
    await writeFile(library, mutated);
    for (const args of [['-S', '.', '-B', 'build-regresion', '-DCMAKE_BUILD_TYPE=Release'], ['--build', 'build-regresion']]) {
      const result = run('cmake', args);
      assert.equal(result.status, 0, result.stderr);
    }
    const regression = run('ctest', ['--test-dir', 'build-regresion', '--output-on-failure']);
    assert.notEqual(regression.status, 0);
    assert.match(regression.stdout, /valor_total[^\n]*Failed/);
  }
});

test('B4 nativo verifica concurrencia determinista, enlace mixto, POSIX y herramientas', {skip: posixOnly}, async t => {
  const local = platformRecipes.filter(({profile, resultKind}) => profile !== 'cpp20-win32' && resultKind === 'salida');
  assert.equal(local.length, 22);
  for (const compiler of nativeCompilers) {
    const {directory, run, execute} = await nativeRunner(t, compiler);
    for (const recipe of local) {
      const cwd = await mkdtemp(join(directory, 'receta-'));
      if (recipe.id.endsWith('/enlazar-objeto-c')) {
        const sourceFiles = recipe.sourceFiles.map(file => file.path === 'medicion.h'
          ? {...file, code: 'unsigned contar_canales(unsigned mascara);'} : file);
        const rejected = await execute({...recipe, sourceFiles}, recipe.code, cwd);
        assert.notEqual(rejected.status, 0);
        assert.match(rejected.stderr, /undefined|unresolved/i);
        assert.match(rejected.stderr, /contar_canales/);
        assert.equal(rejected.stdout, '');
      }
      const result = await execute(recipe, recipe.code, cwd);
      assert.deepEqual(channels(result), recipe.expected, recipe.id + '\n' + result.stderr);
      if (recipe.id.startsWith('cpp/concurrencia/')) {
        for (let rep = 0; rep < 5; rep++) {
          assert.deepEqual(channels(run('./ejemplo', [], undefined, cwd)), recipe.expected, recipe.id);
        }
      }
      if (recipe.id.endsWith('/comprobar-con-ctest')) {
        assert.match(await readFile(join(cwd, 'pruebas.log'), 'utf8'), /cantidad_valida[\s\S]*cantidad_invalida/);
        const brokenCwd = await mkdtemp(join(directory, 'ctest-regresion-'));
        const broken = await execute(recipe, recipe.code.replace('decenas * 10', 'decenas * 9'), brokenCwd);
        assert.notEqual(broken.status, 0, recipe.id);
        assert.match(await readFile(join(brokenCwd, 'pruebas.log'), 'utf8'), /cantidad_valida[^\n]*Failed/);
      }
    }
  }
});

test('B4 nativo observa errores de ASan y UBSan y verifica sus correcciones', {skip: posixOnly}, async t => {
  const {directory, execute} = await nativeRunner(t, 'clang++');
  const sanitizers = platformRecipes.filter(({id}) => id.startsWith('cpp/herramientas/sanitizers/'));
  assert.equal(sanitizers.length, 2);
  for (const recipe of sanitizers) {
    const cwd = await mkdtemp(join(directory, 'sanitizador-'));
    const result = await execute(recipe, recipe.code, cwd);
    assert.ok(result.status > 0, recipe.id);
    assert.equal(result.stdout, '');
    assert.ok(result.stderr.includes(recipe.expected.fragment), result.stderr);
    const corrected = recipe.code.replace('indice = 3', 'indice = 2').replace('incremento = 1', 'incremento = 0');
    assert.deepEqual(channels(await execute(recipe, corrected, cwd)), {stdout: '', stderr: '', status: 0});
  }
});

test('B4 nativo prueba Winsock con MSVC', {skip: process.platform !== 'win32' && 'Requiere Windows con MSVC'}, async t => {
  const recipe = platformRecipes.find(({profile}) => profile === 'cpp20-win32');
  assert.ok(recipe);
  const directory = await mkdtemp(join(tmpdir(), 'alldoc-cpp-win-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  await writeFile(join(directory, recipe.filename), recipe.code + '\n');
  const [build, executable] = recipe.commands.split(/\s+&&\s+/);
  const [compiler, ...args] = build.split(/\s+/);
  const options = {cwd: directory, encoding: 'utf8', timeout: 15_000};
  const compiled = spawnSync(compiler, args, options);
  assert.equal(compiled.status, 0, compiled.error?.message || compiled.stdout + compiled.stderr);
  const result = spawnSync(join(directory, executable), [], options);
  assert.equal(result.error, undefined);
  assert.deepEqual(channels({...result, stdout: result.stdout.replace(/\r\n/g, '\n')}), recipe.expected);
});

test('C++ moderno compila por característica, comprueba el flujo y requiere la biblioteca de C++23', {skip: posixOnly}, async t => {
  const cpp23Compiler = process.env.CPP23_CXX;
  for (const compiler of new Set([...nativeCompilers, ...(cpp23Compiler ? [cpp23Compiler] : [])])) {
    const {run, execute} = await nativeRunner(t, compiler);
    const selected = modernRecipes.filter(({profile}) => profile === 'cpp23-hosted' && cpp23Compiler
      ? compiler === cpp23Compiler : nativeCompilers.includes(compiler));
    for (const recipe of selected) {
      const result = await execute(recipe);
      if (recipe.resultKind === 'diagnostico') {
        assert.equal(result.status, 1, result.stderr);
        assert.ok(result.stderr.includes(recipe.expected.fragment), result.stderr);
        assert.match(result.stderr, new RegExp(`main\\.cpp:${recipe.expected.line}:`));
        assert.deepEqual(channels(await execute(recipe, recipe.code.replace('tomar("21")', 'tomar(21)'))),
          {stdout: '', stderr: '', status: 0});
        continue;
      }
      assert.deepEqual(channels(result), recipe.expected, recipe.id + '\n' + result.stderr);
      if (recipe.id.endsWith('/importar-mediciones')) {
        const wrongImport = await execute(recipe, recipe.code.replace('import mediciones;', 'import mediciones_ausentes;'));
        assert.notEqual(wrongImport.status, 0, recipe.id);
        assert.equal(wrongImport.stdout, '');
        assert.match(wrongImport.stderr, /mediciones_ausentes/);
      }
      if (recipe.profile === 'cpp23-hosted') {
        const feature = recipe.id.endsWith('/validar-entrada') ? 'expected' : 'print';
        const macros = run(compiler, ['-std=c++23', '-dM', '-E', '-x', 'c++', '-'], '#include <version>\n');
        assert.equal(macros.status, 0, macros.error?.message || macros.stderr);
        const macro = macros.stdout.match(new RegExp(`^#define __cpp_lib_${feature} (\\d+)L?$`, 'm'));
        assert.ok(Number(macro?.[1]) >= (feature === 'expected' ? 202202 : 202207), compiler + ' · ' + feature);
        t.diagnostic(compiler + ' · ' + macro[0]);
        const older = run(compiler, [...flags, '-fsyntax-only', recipe.filename]);
        assert.notEqual(older.status, 0, recipe.id + ' requiere C++23');
        assert.match(older.stderr, new RegExp(feature));
      }
    }
  }
});
