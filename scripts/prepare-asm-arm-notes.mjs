import {parseAsmArmSource} from './lib/asm-arm-notes.mjs';
import {emitCourse} from './lib/course-notes.mjs';

const count = await emitCourse({tool: 'asm-arm', component: 'AsmArm', parse: parseAsmArmSource, check: process.argv.includes('--check')});
console.log(`asm-arm: ${count} fichas cotejadas con specs/asm-arm.md.`);
