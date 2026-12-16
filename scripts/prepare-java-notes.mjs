import {emitCourse} from './lib/course-notes.mjs';
import {prepareJavaSource} from './lib/java-notes.mjs';

const count = await emitCourse({tool: 'java', component: 'Java', shortcuts: 'Java',
  check: process.argv.includes('--check'), parse: prepareJavaSource});
console.log(`Java · ${count} fichas cotejadas con specs/java.md.`);
