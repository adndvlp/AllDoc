import {parseAsmArmSource} from './lib/asm-arm-notes.mjs';
import {createCourseArchive, emitCourse} from './lib/course-notes.mjs';

async function prepareAsmArmSource(markdown) {
  const course = parseAsmArmSource(markdown);
  const downloads = {};
  for (const group of course.groups) for (const {body} of group.children) for (const example of body.examples) {
    if (!example.archive) continue;
    if (Object.hasOwn(downloads, example.archive)) throw new Error('Paquete repetido: ' + example.archive);
    const files = Object.fromEntries([example, ...example.files].map(file => [file.filename, file.code]));
    downloads[example.archive] = await createCourseArchive(example.archive.slice(0, -4), files);
  }
  return {...course, downloads};
}

const count = await emitCourse({tool: 'asm-arm', component: 'AsmArm', parse: prepareAsmArmSource, check: process.argv.includes('--check')});
console.log(`asm-arm: ${count} fichas cotejadas con specs/asm-arm.md.`);
