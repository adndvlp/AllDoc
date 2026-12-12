import {emitCourse} from './lib/course-notes.mjs';
import {parseJavaSource} from './lib/java-notes.mjs';

const count = await emitCourse({tool: 'java', component: 'Java', shortcuts: 'Java',
  check: process.argv.includes('--check'), parse: parseJavaSource});
console.log(`Java · ${count} fichas cotejadas con specs/java.md.`);
