import {emitCourse} from './lib/course-notes.mjs';
import {parseGoSource} from './lib/go-notes.mjs';

const count = await emitCourse({tool: 'go', component: 'Go', shortcuts: 'Go',
  check: process.argv.includes('--check'), parse: parseGoSource});
console.log(`Go · ${count} fichas cotejadas con specs/go.md.`);
