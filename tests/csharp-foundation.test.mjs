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
  for (const {key, children} of parseCsharpSource(markdown).groups) {
    const published = children.map(({meta}) => meta.id.split('/').at(-1));
    assert.deepEqual(planned.get(key)?.filter(leaf => published.includes(leaf)), published, key);
  }
});

test('las recetas C# conservan los IDs, el diagnóstico y todos los archivos del proyecto descargable', async () => {
  const {groups, downloads} = await prepareCsharpSource(markdown);
  const examples = groups.flatMap(group => group.children.flatMap(({body}) => body.examples));
  assert.deepEqual(examples.map(example => example.id), [
    'csharp/tipos-y-variables/definicion/sumar-enteros', 'csharp/tipos-y-variables/nullable-referencia/valor-alternativo',
    'csharp/tipos-y-variables/nullable-referencia/advertencia-cs8602',
  ]);
  assert.deepEqual(examples[1].expected, {stdout: '0\n3\n', stderr: '', status: 0});
  assert.deepEqual(examples[2].expected, {id: 'CS8602', severity: 'advertencia', line: 9});
  assert.match(examples[2].code.split('\n')[8], /nombre\.Length/);
  assert.deepEqual(examples.map(example => example.minimumLanguageVersion), ['3.0', '8.0', '8.0']);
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
    [markdown.replace('<Nullable>enable</Nullable>', '<Nullable>disable</Nullable>'), /Proyecto .NET incompatible/],
    [markdown.replace('"severity":"advertencia"', '"severity":"error"'), /Resultado esperado inválido/],
    [markdown.replace('**Ver también** `tipos-y-variables/nullable-referencia`', '**Ver también** `tipos-y-variables/ausente`'), /sin destino/],
  ]) assert.throws(() => parseCsharpSource(changed), error);
});
