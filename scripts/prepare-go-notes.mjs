import {emitCourse} from './lib/course-notes.mjs';
import {prepareGoSource} from './lib/go-notes.mjs';
import {readFile, writeFile} from 'node:fs/promises';

const check = process.argv.includes('--check');
let fixtures;
const count = await emitCourse({tool: 'go', component: 'Go', shortcuts: 'Go',
  check, async parse(markdown) {
    const course = await prepareGoSource(markdown);
    fixtures = Object.fromEntries(Object.entries(course.bootstrap ?? {}).filter(([path]) => path.startsWith('datos/')));
    return course;
  }});
const path = new URL('../src/content/notes/go/fixtures.ts', import.meta.url);
const content = '// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.\n'
  + 'export const goFixtures: Readonly<Record<string, string | readonly number[]>> = '
  + JSON.stringify(fixtures, null, 2) + ';\n';
if (check) {
  if (await readFile(path, 'utf8') !== content) throw new Error('Archivo desactualizado: src/content/notes/go/fixtures.ts');
} else await writeFile(path, content);
console.log(`Go · ${count} fichas cotejadas con specs/go.md.`);
