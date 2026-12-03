import {prepareCSource} from './lib/c-notes.mjs';
import {emitCourse} from './lib/course-notes.mjs';
import {readFile, writeFile} from 'node:fs/promises';

const check = process.argv.includes('--check');
let fixtures;
const count = await emitCourse({tool: 'c', component: 'C', check, async parse(markdown) {
  const course = await prepareCSource(markdown);
  fixtures = course.bootstrap ?? {};
  return course;
}});
const fixtureModule = new URL('../src/content/notes/c/fixtures.ts', import.meta.url);
const content = '// Generado desde specs/c.md por scripts/prepare-c-notes.mjs.\n'
  + 'export const cFixtures: Readonly<Record<string, string | readonly number[]>> = '
  + JSON.stringify(fixtures, null, 2) + ';\n';
if (check) {
  if (await readFile(fixtureModule, 'utf8') !== content) throw new Error('Archivo desactualizado: src/content/notes/c/fixtures.ts');
} else await writeFile(fixtureModule, content);
console.log(`c: ${count} fichas cotejadas con specs/c.md.`);
