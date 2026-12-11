import {emitCourse} from './lib/course-notes.mjs';
import {prepareCsharpSource} from './lib/csharp-notes.mjs';

const count = await emitCourse({tool: 'csharp', component: 'Csharp', shortcuts: 'C#',
  check: process.argv.includes('--check'), parse: prepareCsharpSource});
console.log(`C#: ${count} fichas cotejadas con specs/csharp.md.`);
