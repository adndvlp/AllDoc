import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {parseCsharpSource, prepareCsharpSource} from '../scripts/lib/csharp-notes.mjs';
import JSZip from 'jszip';

const read = name => readFile(new URL('../specs/' + name, import.meta.url), 'utf8');
const markdown = await read('csharp.md');

test('el SDD de C# prevé 28 grupos y 305 fichas, con claves y dependencias válidas', async () => {
  const sdd = await read('csharp-sdd.md');
  const outline = sdd.split('## 2. Temario y dependencias')[1].split('### Ejercicio integrador')[0];
  const planned = new Map();
  const counts = {};
  for (const section of outline.split(/^### /m).slice(1)) {
    const key = /^.* — `([a-z0-9-]+)`\n/.exec(section)?.[1];
    assert.ok(key && !planned.has(key), 'Grupo sin clave única: ' + key);
    const [, block, dependencies] = /\*\*Bloque:\*\* ([A-F])\. \*\*Prerrequisitos:\*\* ([^.]+)\./.exec(section);
    for (const dependency of dependencies.split(', ')) {
      assert.ok(dependency === 'Ninguno' || planned.has(dependency), `Prerrequisito ${dependency} de ${key}`);
    }
    const leaves = [...section.matchAll(/^- .+ — `([a-z0-9-]+)`$/gm)].map(match => match[1]);
    assert.equal(leaves[0], 'definicion', key);
    assert.equal(new Set(leaves).size, leaves.length, key);
    planned.set(key, leaves);
    counts[block] = (counts[block] ?? 0) + leaves.length;
  }
  assert.equal(planned.size, 28);
  assert.deepEqual(counts, {A: 85, B: 63, C: 67, D: 36, E: 46, F: 8});
  const {groups} = parseCsharpSource(markdown);
  const blockA = ['fundamentos', 'tipos-y-variables', 'operadores', 'cadenas', 'control-de-flujo', 'metodos', 'arrays-y-tuplas'];
  const blockB = ['clases-y-objetos', 'herencia-e-interfaces', 'tipos-definidos', 'genericos', 'colecciones', 'algoritmos'];
  const blockC = ['patrones', 'delegados-y-eventos', 'linq', 'excepciones-y-recursos', 'biblioteca-estandar', 'asincronia-y-concurrencia'];
  const blockD = ['proyectos-y-paquetes', 'metaprogramacion', 'memoria-e-interoperabilidad', 'pruebas'];
  const required = [...blockA, ...blockB, ...blockC, ...blockD];
  const publishedPrefix = [...required, 'aspnet-core', 'acceso-a-datos', 'windows-forms', 'arquitectura-y-despliegue', 'versiones'];
  assert.deepEqual(groups.slice(0, publishedPrefix.length).map(({key}) => key), publishedPrefix);
  for (const {key, children} of groups) {
    const published = children.map(({meta}) => meta.id.split('/').at(-1));
    const expected = publishedPrefix.includes(key) ? planned.get(key) : planned.get(key)?.filter(leaf => published.includes(leaf));
    assert.deepEqual(published, expected, key);
  }
});

test('C# 15 descarga ejemplos con SDK 11 fijado y conserva la base C# 14', async () => {
  const {groups, downloads} = await prepareCsharpSource(markdown);
  const version = groups.find(group => group.key === 'versiones');
  assert.equal(version?.children.length, 8);
  const tagged = version.children.flatMap(({body}) => body.examples).filter(recipe => recipe.minimumLanguageVersion === '15.0');
  assert.equal(tagged.length, 6);
  for (const recipe of tagged) {
    assert.equal(recipe.targetFramework, 'net11.0');
    assert.equal(recipe.external, true);
    const archive = recipe.projectArchive ?? recipe.archive;
    const zip = await JSZip.loadAsync(downloads[archive]);
    const folder = archive.split('/').at(-1).slice(0, -4);
    const {sdk} = JSON.parse(await zip.file(folder + '/global.json').async('string'));
    assert.deepEqual(sdk, {version: '11.0.101', rollForward: 'disable', allowPrerelease: false});
    const project = zip.file(folder + '/Ejemplo.csproj') ?? zip.file(folder + '/App/App.csproj');
    const config = await project.async('string');
    assert.match(config, /<TargetFramework>net11\.0<\/TargetFramework>/);
    assert.match(config, /<LangVersion>15\.0<\/LangVersion>/);
    if (recipe.projectArchive) {
      const library = await zip.file(folder + '/Medidas/Medidas.csproj').async('string');
      assert.match(library, /<TargetFramework>netstandard2\.0<\/TargetFramework>/);
      assert.ok(zip.file(folder + '/Medidas/packages.lock.json'));
    }
  }
  const baseline = version.children[0].body.examples[0];
  assert.equal(baseline.targetFramework, 'net10.0');
  assert.equal(JSON.parse(baseline.sourceFiles.find(file => file.path === 'global.json').code).sdk.version, '10.0.405');
});

test('Windows Forms y despliegue publican ZIP locales reproducibles con la misma aplicación web', async () => {
  const {groups, downloads} = await prepareCsharpSource(markdown);
  for (const [section, count] of [['windows-forms', 8], ['arquitectura-y-despliegue', 11]]) {
    const concepts = groups.find(group => group.key === section)?.children;
    assert.equal(concepts?.length, count);
    for (const {body} of concepts) {
      assert.ok(body.examples.length > 0);
      assert.ok(body.examples.every(example => example.external));
    }
  }
  const forms = await JSZip.loadAsync(downloads['proyectos/windows-forms.zip']);
  for (const path of ['WinForms/WinForms.csproj', 'WinForms/MainForm.Designer.cs', 'WinForms.Checks/Program.cs']) {
    assert.ok(forms.file('windows-forms/' + path), path);
  }
  const docker = await JSZip.loadAsync(downloads['proyectos/todo-deploy.zip']);
  const web = await JSZip.loadAsync(downloads['proyectos/todo-web.zip']);
  for (const file of Object.values(web.files).filter(file => !file.dir)) {
    assert.deepEqual(await docker.file('todo-deploy/' + file.name).async('nodebuffer'), await file.async('nodebuffer'), file.name);
  }
  for (const path of ['Dockerfile', '.dockerignore', 'compose.yaml', 'README.md']) {
    assert.ok(docker.file('todo-deploy/' + path), path);
  }
});

test('seguridad web incorpora las tres fichas de Identity y sus pruebas en el ZIP local', async () => {
  const {groups, downloads} = await prepareCsharpSource(markdown);
  const section = groups.find(group => group.key === 'aspnet-core');
  for (const id of ['identity', 'autorizacion', 'seguridad']) {
    const note = section.children.find(({meta}) => meta.id.endsWith('/' + id));
    assert.equal(note?.body.examples[0]?.projectArchive, 'proyectos/todo-web.zip', id);
    assert.equal(note?.body.examples[0]?.external, true, id);
  }
  const zip = await JSZip.loadAsync(downloads['proyectos/todo-web.zip']);
  for (const file of ['Todo.Web/Controllers/AccountController.cs', 'Todo.Web/Views/Account/SignIn.cshtml',
    'Todo.Web/Services/TodoAccounts.cs', 'Todo.Web/Services/TodoAccess.cs', 'Todo.Web.Tests/TodoSecurityTests.cs']) {
    assert.ok(zip.file('todo-web/' + file), file);
  }
  assert.ok(Object.keys(zip.files).some(path => path.endsWith('_AddIdentity.cs')));
  const config = JSON.parse(await zip.file('todo-web/Todo.Web/appsettings.json').async('string'));
  assert.equal(config.Todo.DemoUserId, undefined);
  assert.equal(config.Todo.Passwords, undefined);
});

test('E2 publica las 12 fichas con proyectos reproducibles de SQLite y SQL Server', async () => {
  const {groups, downloads} = await prepareCsharpSource(markdown);
  const recipes = groups.find(group => group.key === 'acceso-a-datos')?.children.flatMap(({body}) => body.examples);
  assert.equal(recipes?.length, 12);
  for (const recipe of recipes) {
    assert.ok(['proyectos/todo-web.zip', 'proyectos/ado-sqlserver.zip'].includes(recipe.projectArchive), recipe.id);
    assert.equal(recipe.external, true);
  }
  for (const [folder, paths] of [
    ['todo-web', ['.config/dotnet-tools.json', 'Todo.Web/Data/TodoDbContext.cs',
      'Todo.Web/Data/Migrations/TodoDbContextModelSnapshot.cs', 'Todo.Web.Tests/TodoDataTests.cs']],
    ['ado-sqlserver', ['Program.cs', 'AdoSqlServer.csproj', 'README.md', 'global.json', 'schema.sql', 'seed.sql', 'packages.lock.json']],
  ]) {
    const archive = `proyectos/${folder}.zip`;
    const zip = await JSZip.loadAsync(downloads[archive]);
    for (const path of paths) assert.ok(zip.file(`${folder}/${path}`), path);
    if (folder === 'todo-web') assert.ok(Object.keys(zip.files).some(path => path.endsWith('_InitialCreate.cs')));
    assert.deepEqual(downloads[archive], await readFile(new URL('../static/practice/csharp/' + archive, import.meta.url)));
  }
});

test('E1 descarga todo-web con MVC, contrato HTTP, dependencias fijadas y el dominio canónico', async () => {
  const {groups, downloads} = await prepareCsharpSource(markdown);
  const recipes = groups.find(group => group.key === 'aspnet-core')?.children.flatMap(({body}) => body.examples);
  assert.equal(recipes?.length, 15);
  const path = 'proyectos/todo-web.zip';
  const zip = await JSZip.loadAsync(downloads[path]);
  const scope = 'todo-web/';
  for (const name of [
    'Todo.Web.slnx', 'global.json', 'README.md', 'Directory.Build.props', 'Todo.Web/Program.cs',
    'Todo.Web/Controllers/TodoController.cs', 'Todo.Web/Views/Todo/Index.cshtml', 'Todo.Web/Views/Todo/_AddItem.cshtml',
    'Todo.Web/Models/CreateTodoDto.cs', 'Todo.Web/appsettings.json', 'Todo.Web.Tests/TodoRoutesTests.cs',
    'Todo.Web/packages.lock.json', 'Todo.Web.Tests/packages.lock.json', 'Todo.Core/Todo.Core.csproj',
  ]) assert.ok(zip.file(scope + name), name);
  for (const file of Object.keys(zip.files).filter(name => name.startsWith(scope + 'Todo.Core/'))) {
    const from = file.slice(scope.length);
    const source = await readFile(new URL('../examples/csharp/todo-console/' + from, import.meta.url), 'utf8');
    assert.equal(await zip.file(file).async('string'), source.replaceAll('\r\n', '\n'), from);
  }
  for (const recipe of recipes) {
    assert.equal(recipe.projectArchive, path);
    assert.equal(recipe.external, true);
  }
  assert.deepEqual(downloads[path], await readFile(new URL('../static/practice/csharp/' + path, import.meta.url)));
});

test('D2 coteja salidas, scoped, unsafe local y los proyectos completos de Roslyn, interop y AOT', async () => {
  const {groups, downloads} = await prepareCsharpSource(markdown);
  const recipes = groups.filter(group => ['metaprogramacion', 'memoria-e-interoperabilidad'].includes(group.key))
    .flatMap(group => group.children.flatMap(({body}) => body.examples));
  const find = id => recipes.find(item => item.id === 'csharp/' + id);
  for (const [id, stdout] of [
    ['metaprogramacion/reflexion/inspeccionar-y-crear', 'Tipo: Tarea\nPropiedad: Titulo\nValor: Revisar\n'],
    ['memoria-e-interoperabilidad/span/editar-una-porcion', '10,25,30\nPorción: 25,30\n'],
    ['memoria-e-interoperabilidad/memory/conservar-una-porcion-al-esperar', 'Total: 50\n'],
    ['memoria-e-interoperabilidad/unsafe/modificar-un-entero-local', '5\n'],
  ]) assert.deepEqual(find(id)?.expected, {stdout, stderr: '', status: 0}, id);
  const escape = find('memoria-e-interoperabilidad/ref-struct/rechazar-escape-scoped');
  assert.deepEqual(escape?.expected, {id: 'CS8352', severity: 'error', line: 3});
  for (const example of recipes) {
    assert.equal(example.external, true);
    if (!example.archive) continue;
    const project = example.sourceFiles.find(file => file.path === 'Ejemplo.csproj').code;
    assert.ok(project.includes(example.id.endsWith('/modificar-un-entero-local')
      ? '<AllowUnsafeBlocks>true</AllowUnsafeBlocks>' : '<AllowUnsafeBlocks>false</AllowUnsafeBlocks>'));
  }
  for (const [name, files] of [
    ['roslyn-lab', ['Program.cs', 'RoslynLab.csproj', 'Generador/Generador.csproj', 'Generador/GeneradorEtiqueta.cs']],
    ['native-interop', ['Program.cs', 'NativeInterop.csproj', 'native/sum.c']],
    ['native-aot', ['Program.cs', 'NativeAot.csproj']],
  ]) {
    const path = 'proyectos/' + name + '.zip';
    const zip = await JSZip.loadAsync(downloads[path]);
    for (const file of [...files, 'global.json', 'README.md']) assert.ok(zip.file(`${name}/${file}`), file);
    assert.deepEqual(downloads[path], await readFile(new URL('../static/practice/csharp/' + path, import.meta.url)));
  }
});

test('D1 enlaza las 19 fichas con una solución ZIP reproducible y pruebas de dominio', async () => {
  const {groups, downloads} = await prepareCsharpSource(markdown);
  const examples = groups.filter(group => ['proyectos-y-paquetes', 'pruebas'].includes(group.key))
    .flatMap(group => group.children.flatMap(({body}) => body.examples));
  assert.equal(examples.length, 19);
  const archive = 'proyectos/todo-console.zip';
  const source = async name => (await readFile(new URL('../examples/csharp/todo-console/' + name, import.meta.url), 'utf8'))
    .replaceAll('\r\n', '\n');
  const zip = await JSZip.loadAsync(downloads[archive]);
  for (const name of ['Todo.slnx', 'global.json', 'README.md', 'Todo.Core/Todo.Core.csproj',
    'Todo.Console/Todo.Console.csproj', 'Todo.Tests/Todo.Tests.csproj', 'Todo.Tests/TodoServiceTests.cs',
    ...['Core', 'Console', 'Tests'].map(name => `Todo.${name}/packages.lock.json`)]) {
    assert.equal(await zip.file('todo-console/' + name).async('string'), await source(name), name);
  }
  assert.equal(await zip.file('todo-console/global.json').async('string'), (await read('csharp/global.json')).replaceAll('\r\n', '\n'));
  for (const example of examples) {
    assert.equal(example.projectArchive, archive);
    assert.equal(example.external, true);
    assert.ok(example.expected.description);
    if (example.language === 'bash') continue;
    const contents = await source(example.filename);
    assert.ok(contents.includes(example.code) || contents.replace(/^    /gm, '').includes(example.code), example.id);
  }
  assert.ok(Object.keys(zip.files).every(name => !/\/(?:obj|bin)\//.test(name)));
  assert.deepEqual(downloads[archive], await readFile(new URL('../static/practice/csharp/' + archive, import.meta.url)));
});

test('C conserva los oráculos de consulta diferida, semilla, validación, cancelación y recursos', () => {
  const {groups} = parseCsharpSource(markdown);
  const recipes = new Map(groups.flatMap(group => group.children.flatMap(({body}) => body.examples.map(example => [example.id, example]))));
  const find = id => recipes.get('csharp/' + id);
  for (const [id, stdout] of [
    ['linq/where/filtrar-pendientes', 'Pendientes: 1,3,4,6\nAna: 2\nVencidas: 1\n'],
    ['linq/ejecucion-diferida/repetir-consulta', 'Primera: 2\nSegunda: 2,4\nCopia: 2\n'],
    ['linq/join/conservar-usuarios-sin-tareas', 'Join: Ana,Luis\nAna: 1,2,3\nLuis: 4,5,6\nEva: ninguna\n'],
    ['excepciones-y-recursos/await-using/liberar-recurso-asincrono', 'En uso\nLiberado\nFuera\n'],
    ['asincronia-y-concurrencia/cancelacion/cancelar-espera', 'Preparada\nCancelada\n'],
    ['asincronia-y-concurrencia/cancelacion/informe-cancelable-de-tareas', 'Usuarios: 3\nTareas: 6\nPendientes: 1,3,4,6\n'
      + 'Ana: 2 pendientes\nEva: 0 pendientes\nVencidas: 1\nHoras pendientes: 9.5\nPrioridad High: 3\n'
      + 'Por vencimiento: 1,3,6,4\nPendientes en JSON: [1,3,4,6]\n'
      + 'Sin tareas: 0\nTítulo vacío: rechazado\nPropietario inexistente: rechazado\nID repetido: rechazado\n'
      + 'Cambio ajeno: rechazado\nTareas tras los rechazos: 6\nInforme cancelado\n'],
  ]) assert.deepEqual(find(id)?.expected, {stdout, stderr: '', status: 0}, id);
  assert.equal(find('delegados-y-eventos/extension-blocks/agregar-propiedad-de-extension')?.minimumLanguageVersion, '14.0');
  const exercise = find('asincronia-y-concurrencia/cancelacion/informe-cancelable-de-tareas');
  for (const marker of ['CancellationToken', 'Timeout.Infinite', 'DateTimeOffset', 'record TodoItem', 'Where(', 'InvariantCulture']) {
    assert.ok(exercise.code.includes(marker), marker);
  }
});

test('B conserva los oráculos de despacho, copia, igualdad, restricciones y árboles', () => {
  const {groups} = parseCsharpSource(markdown);
  const recipes = new Map(groups.flatMap(group => group.children.flatMap(({body}) => body.examples.map(example => [example.id, example]))));
  const find = id => recipes.get('csharp/' + id);
  for (const [id, stdout] of [
    ['herencia-e-interfaces/virtual-override/resolver-virtual', 'Personal\n'],
    ['tipos-definidos/struct/copiar-valor', '2\n9\n'],
    ['tipos-definidos/record-class/equivalencia-sin-identidad', 'True\nFalse\n'],
    ['tipos-definidos/with/compartir-referencia', 'Original: 2\nCopia: 2\nTrue\n'],
    ['algoritmos/recorrido-arbol/recorrer-en-orden', '2,4,6,8,12\n8,4,2,6,12\n'],
  ]) assert.deepEqual(find(id)?.expected, {stdout, stderr: '', status: 0}, id);
  assert.deepEqual(find('genericos/restricciones/rechazar-tipo-valor')?.expected, {id: 'CS0452', severity: 'error', line: 3});
  assert.equal(find('clases-y-objetos/field/validar-field').minimumLanguageVersion, '14.0');
});

test('el gestor en memoria usa la semilla completa y protege los invariantes de la colección', () => {
  const {groups} = parseCsharpSource(markdown);
  const recipe = groups.find(group => group.key === 'herencia-e-interfaces')?.children
    .find(({meta}) => meta.id.endsWith('/composicion'))?.body.examples.find(item => item.id.endsWith('/gestionar-tareas-en-memoria'));
  assert.equal(recipe?.expected.stdout, [
    'Usuarios: 3', 'Tareas: 6', 'Pendientes: 1,3,4,6', 'Pendientes de Ana: 2', 'Pendientes vencidas: 1',
    'Horas pendientes: 9.5', 'Pendientes con prioridad High: 3', 'Eva: 0 tareas', 'Tarea 99: ausente',
    'Título repetido: Leer', 'Fecha ausente: 4', 'Fecha empatada: 3,6', 'ID repetido: rechazado',
    'Propietario inexistente: rechazado', 'Título vacío: rechazado', 'Colección vacía: 0', 'Tareas tras los rechazos: 6', '',
  ].join('\n'));
  for (const marker of ['record TodoItem', 'record User', 'enum Priority', 'interface ITodoService', 'SortedDictionary<int, TodoItem>']) {
    assert.ok(recipe.code.includes(marker), marker);
  }
});

test('A1 distingue el error CS0029, la advertencia CS8602 y los resultados de conversión y división', () => {
  const {groups} = parseCsharpSource(markdown);
  const recipes = new Map(groups.flatMap(group => group.children.flatMap(({body}) => body.examples.map(example => [example.id, example]))));
  const example = id => recipes.get('csharp/' + id);
  assert.deepEqual(example('fundamentos/errores/error-cs0029')?.expected, {id: 'CS0029', severity: 'error', line: 3});
  assert.deepEqual(example('tipos-y-variables/nullable-referencia/advertencia-cs8602')?.expected,
    {id: 'CS8602', severity: 'advertencia', line: 9});
  assert.equal(example('tipos-y-variables/conversiones/convertir-numeros')?.expected.stdout, '42\n-3\n');
  assert.equal(example('operadores/division-y-resto/comparar-cocientes')?.expected.stdout, '2\n1\n-2\n-1\n2.5\n');
  const input = example('fundamentos/entrada-consola/leer-nombre');
  assert.equal(input?.stdin, 'Ana\n');
  assert.deepEqual(input?.args, ['aula norte']);
  assert.equal(input?.expected.stdout, 'aula norte: Ana\n');
});

test('A2 fija oráculos para cadenas, entrada con EOF, ref/out/in, arrays, recursividad y el conteo de tareas', () => {
  const {groups} = parseCsharpSource(markdown);
  const recipes = new Map(groups.flatMap(group => group.children.flatMap(({body}) => body.examples.map(example => [example.id, example]))));
  const find = id => recipes.get('csharp/' + id);
  for (const [id, stdout] of [
    ['cadenas/substring/extraer-segmentos', 'DOC\n24\nTrue\n'],
    ['control-de-flujo/while/sumar-hasta-fin', '3\n'],
    ['metodos/parametros-referencia/mover-valores', '8\nTrue\n15\n8\nFalse\n0\n'],
    ['metodos/recursividad/sumar-hasta-cero', '0\n1\n15\nFuera de dominio\n'],
    ['arrays-y-tuplas/collection-expressions/combinar-elementos', '1,2,3\n0\n'],
    ['arrays-y-tuplas/recorrido/contar-tareas', 'Semilla: 2 completadas, 4 pendientes\nVacío: 0 completadas, 0 pendientes\n'
      + 'Todas completadas: 2 completadas, 0 pendientes\nTodas pendientes: 0 completadas, 2 pendientes\n'],
  ]) assert.deepEqual(find(id)?.expected, {stdout, stderr: '', status: 0}, id);
  assert.equal(find('control-de-flujo/while/sumar-hasta-fin').stdin, '5\n?\n-2\n');
  assert.equal(find('cadenas/literales-multilinea/escribir-raw').minimumLanguageVersion, '11.0');
  assert.equal(find('arrays-y-tuplas/collection-expressions/combinar-elementos').minimumLanguageVersion, '12.0');
});

test('las recetas C# conservan los IDs, el diagnóstico y todos los archivos del proyecto descargable', async () => {
  const {groups, downloads} = await prepareCsharpSource(markdown);
  const examples = groups.flatMap(group => group.children.flatMap(({body}) => body.examples));
  const nullable = examples.filter(example => [
    'csharp/tipos-y-variables/definicion/sumar-enteros', 'csharp/tipos-y-variables/nullable-referencia/valor-alternativo',
    'csharp/tipos-y-variables/nullable-referencia/advertencia-cs8602',
  ].includes(example.id));
  assert.equal(nullable.length, 3);
  assert.deepEqual(nullable[1].expected, {stdout: '0\n3\n', stderr: '', status: 0});
  assert.deepEqual(nullable[2].expected, {id: 'CS8602', severity: 'advertencia', line: 9});
  assert.match(nullable[2].code.split('\n')[8], /nombre\.Length/);
  assert.deepEqual(nullable.map(example => example.minimumLanguageVersion), ['3.0', '8.0', '8.0']);
  for (const example of examples.filter(example => !example.projectArchive)) {
    const isCsharp15 = example.minimumLanguageVersion === '15.0';
    assert.deepEqual([example.filename, example.profile, example.languageVersion, example.targetFramework, example.external],
      ['Program.cs', 'csharp', isCsharp15 ? '15.0' : '14.0', isCsharp15 ? 'net11.0' : 'net10.0', true]);
    const zip = await JSZip.loadAsync(downloads[example.archive]);
    const folder = example.id.split('/').at(-1);
    const files = [{path: example.filename, code: example.code}, ...example.sourceFiles];
    assert.deepEqual(Object.keys(zip.files).sort(), files.map(({path}) => `${folder}/${path}`).sort());
    for (const {path, code} of files) assert.equal(await zip.file(`${folder}/${path}`).async('string'), code + '\n');
  }
});

test('el parser descarta variantes duplicadas, proyectos incompatibles y ejecución en navegador', () => {
  for (const [changed, error] of [
    [markdown.replace('### Definición', '### Introducción'), /Falta Definición inicial/],
    [markdown.replace('**Clave** `definicion`', '**Clave** `otra`'), /Clave de Definición/],
    [markdown.replace('**Clave** `nullable-referencia`', '**Clave** `definicion`'), /duplicada o incompleta/],
    [markdown.replace('`advertencia-cs8602`', '`valor-alternativo`'), /Receta de C# duplicada/],
    [markdown.replace('**Modo** `local`', '**Modo** `browser`'), /Receta de C# incompleta/],
    [markdown.replace(/\*\*C# mínimo\*\* `[0-9.]+`/, '**C# mínimo** `15.0`'), /C# 15 requiere una ficha de Versiones/],
    [markdown.replace('**Proyecto** `Ejemplo.csproj`', '**Proyecto** `otro.csproj`'), /Receta de C# incompleta/],
    [markdown.replace('<Nullable>enable</Nullable>', '<Nullable>disable</Nullable>'), /Proyecto .NET incompatible/],
    [markdown.replace('"severity":"advertencia"', '"severity":"información"'), /Resultado esperado inválido/],
    [markdown.replace('"id":"CS0029"', '"id":["CS0029"]'), /Resultado esperado inválido/],
    [markdown.replace('**Argumentos** ["aula norte"]', '**Argumentos** [false]'), /Argumentos inválidos/],
    [markdown.replace('**Entrada** "Ana\\n"', '**Entrada** ["Ana"]'), /Entrada inválida/],
    [markdown.replace('**Ver también** `tipos-y-variables/nullable-referencia`', '**Ver también** `tipos-y-variables/ausente`'), /sin destino/],
    [markdown.replace('**Archivo** `Todo.Core/Models/TodoItem.cs`', '**Archivo** `../csharp-sdd.md`'), /Archivo desconocido/],
    [markdown.replace('**Método** `RejectsBlankTitlesWithoutChangingTasks`', '**Método** `NombreAusente`'), /Método de todo-console ausente/],
  ]) assert.throws(() => parseCsharpSource(changed), error);
});
