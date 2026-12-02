import {parseCSource} from './lib/c-notes.mjs';
import {emitCourse} from './lib/course-notes.mjs';

const count = await emitCourse({tool: 'c', component: 'C', parse: parseCSource, check: process.argv.includes('--check')});
console.log(`c: ${count} fichas cotejadas con specs/c.md.`);
