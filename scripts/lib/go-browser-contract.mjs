export {capLinearMemory as limitGoMemory, wasmPageBytes} from './asm-browser-limits.mjs';
export {boundedOutput as goOutput, readAsset, readSysroot, sourceLimit} from './c-browser-contract.mjs';

export const goVersion = '1.27.4';
export const goTarget = 'wasip1/wasm';
export const goPackages = Object.freeze(['bufio', 'bytes', 'cmp', 'context', 'encoding/csv', 'encoding/json', 'errors',
  'flag', 'fmt', 'io', 'iter', 'log', 'log/slog', 'maps', 'math', 'math/rand/v2', 'net/http', 'net/http/httptest',
  'os', 'regexp', 'runtime', 'slices', 'sort', 'strconv', 'strings', 'sync', 'sync/atomic', 'time', 'unicode', 'unicode/utf8']);
export const goAssets = Object.freeze(['checker', 'compile', 'link', 'library', 'analyzer']);
export const goAnalysis = Object.freeze({pages: 1024, timeout: 1_500});

// Se aplican al módulo antes de instanciarlo, incluidos los programas enlazados.
export const stages = Object.freeze({
  check: {pages: 512, timeout: 3_000},
  compile: {pages: 2048, timeout: 10_000},
  link: {pages: 2048, timeout: 10_000},
  execute: {pages: 512, timeout: 3_000},
});
export const objectLimit = 16 * 1024 ** 2;
