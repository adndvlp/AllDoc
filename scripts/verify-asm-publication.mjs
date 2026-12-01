import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {buildFile, filesUnder} from './lib/baseline.ts';
import {parseAsmSource} from './lib/asm-notes.mjs';

const root = path.resolve(process.argv[2] ?? 'build');
const prefix = '/apuntes/lenguajes/asm/';
const {groups} = parseAsmSource(await readFile(new URL('../specs/asm.md', import.meta.url), 'utf8'));
const notes = groups.flatMap(group => group.children.map(({body}) => body));
const published = new Set((await filesUnder(path.join(root, prefix))).filter(file => file.endsWith('.html')));
let links = 0;
let examples = 0;
let practice = 0;

for (const {id, related = [], examples: recipes} of notes) {
  const url = '/apuntes/' + id;
  const file = await buildFile(root, url);
  assert.ok(file && published.delete(file), 'Falta la ficha publicada ' + url);
  const html = (await readFile(file, 'utf8')).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  assert.ok(html.includes(`data-asm-concept="${id}"`), 'Identidad publicada incorrecta en ' + url);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, 'Encabezado principal en ' + url);
  assert.equal([...html.matchAll(/data-asm-example="/g)].length, recipes.length, 'Ejemplos publicados en ' + url);
  examples += recipes.length;
  practice += recipes.filter(recipe => !recipe.external).length;
  const nav = html.match(/<nav\b[^>]*aria-label="Apuntes relacionados"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';
  const found = [...nav.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(found, related.map(target => '/apuntes/' + target), 'Enlaces publicados en ' + url);
  links += found.length;
  for (const {archive} of recipes.filter(recipe => recipe.archive)) {
    const href = '/practice/asm/' + archive;
    assert.ok(html.includes(`href="${href}"`) && await buildFile(root, href), 'Falta el ZIP publicado ' + href);
  }
}

assert.deepEqual([...published], [], 'HTML de ASM fuera del catálogo');
console.log(`ASM: ${groups.length} grupos, ${notes.length} fichas, ${examples} recetas, ${links} enlaces relacionados, ${practice} ejemplos del panel.`);
