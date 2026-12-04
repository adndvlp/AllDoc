import {emitCourse} from './lib/course-notes.mjs';
import {prepareCppSource} from './lib/cpp-notes.mjs';

const count = await emitCourse({tool: 'cpp', component: 'Cpp', parse: prepareCppSource, check: process.argv.includes('--check')});
console.log(`C++: ${count} fichas cotejadas con specs/cpp.md.`);
