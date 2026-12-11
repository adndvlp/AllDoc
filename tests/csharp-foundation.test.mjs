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
  const a1 = ['fundamentos', 'tipos-y-variables', 'operadores'];
  assert.deepEqual(groups.slice(0, a1.length).map(({key}) => key), a1);
  for (const {key, children} of groups) {
    const published = children.map(({meta}) => meta.id.split('/').at(-1));
    assert.deepEqual(a1.includes(key) ? planned.get(key) : planned.get(key)?.filter(leaf => published.includes(leaf)), published, key);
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
  for (const example of examples) {
    assert.deepEqual([example.filename, example.profile, example.languageVersion, example.targetFramework, example.external],
      ['Program.cs', 'csharp', '14.0', 'net10.0', true]);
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
    [markdown.replace('**Proyecto** `Ejemplo.csproj`', '**Proyecto** `otro.csproj`'), /Receta de C# incompleta/],
    [markdown.replace('<Nullable>enable</Nullable>', '<Nullable>disable</Nullable>'), /Proyecto .NET incompatible/],
    [markdown.replace('"severity":"advertencia"', '"severity":"información"'), /Resultado esperado inválido/],
    [markdown.replace('"id":"CS0029"', '"id":["CS0029"]'), /Resultado esperado inválido/],
    [markdown.replace('**Argumentos** ["aula norte"]', '**Argumentos** [false]'), /Argumentos inválidos/],
    [markdown.replace('**Entrada** "Ana\\n"', '**Entrada** ["Ana"]'), /Entrada inválida/],
    [markdown.replace('**Ver también** `tipos-y-variables/nullable-referencia`', '**Ver también** `tipos-y-variables/ausente`'), /sin destino/],
  ]) assert.throws(() => parseCsharpSource(changed), error);
});
