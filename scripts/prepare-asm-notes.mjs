import {parseAsmSource} from './lib/asm-notes.mjs';
import {emitCourse} from './lib/course-notes.mjs';

const count = await emitCourse({tool: 'asm', component: 'Asm', parse: parseAsmSource, check: process.argv.includes('--check')});
console.log(`asm: ${count} fichas cotejadas con specs/asm.md.`);
