import {parseAsmSource} from './lib/asm-notes.mjs';
import {createCourseArchive, emitCourse} from './lib/course-notes.mjs';

async function prepareAsmSource(markdown) {
  const course = parseAsmSource(markdown);
  const downloads = {};
  for (const group of course.groups) for (const {body} of group.children) for (const example of body.examples) {
    if (!example.archive) continue;
    if (Object.hasOwn(downloads, example.archive)) throw new Error('Paquete repetido: ' + example.archive);
    const files = Object.fromEntries([example, ...example.files].map(file => [file.filename, file.code]));
    downloads[example.archive] = await createCourseArchive(example.archive.slice(0, -4), files);
  }
  return {...course, downloads};
}

const count = await emitCourse({tool: 'asm', component: 'Asm', parse: prepareAsmSource, check: process.argv.includes('--check')});
console.log(`asm: ${count} fichas cotejadas con specs/asm.md.`);
