import {emitCourse} from './lib/course-notes.mjs';
import {prepareCppSource} from './lib/cpp-notes.mjs';

const count = await emitCourse({tool: 'cpp', component: 'Cpp', shortcuts: 'C++',
  check: process.argv.includes('--check'), parse: prepareCppSource});
console.log(`C++: ${count} fichas cotejadas con specs/cpp.md.`);
