import {fileURLToPath} from 'node:url';

export const cppDirectory = fileURLToPath(new URL('../../tmp/cpp-browser-probe/', import.meta.url));
export const cEngineFiles = ['c-browser-engine.mjs', 'c-browser-compiler.mjs', 'c-browser-guest.mjs',
  'c-browser-contract.mjs', 'c-browser-input.mjs', 'c-browser-project.mjs', 'c-browser-files.mjs', 'c-browser-vfs.mjs', 'asm-browser-limits.mjs'];
