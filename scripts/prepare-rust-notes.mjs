import {emitCourse} from './lib/course-notes.mjs';
import {parseRustSource} from './lib/rust-notes.mjs';

const count = await emitCourse({tool: 'rust', component: 'Rust',
  parse: parseRustSource, check: process.argv.includes('--check')});
console.log(`rust: ${count} fichas cotejadas con specs/rust.md.`);
