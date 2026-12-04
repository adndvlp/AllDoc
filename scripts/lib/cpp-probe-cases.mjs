import assert from 'node:assert/strict';
import {memoryLimit, outputLimit} from './c-browser-contract.mjs';

export const original = "#include <iostream>\n#include <vector>\nint main() { std::vector<int> v{2,3}; std::cout << v[0]+v[1] << '\\n'; }\n";
export const edited = original.replace('2,3', '2,8');
const invalid = edited.replace('v[0]', 'desconocido');
export const quick = 'extern "C" int puts(const char *); int main() { puts("listo"); }';
export const loop = 'int main() { volatile int n = 0; for (;;) { n = 1; (void)n; } }';
// Una profundidad grande con memoización imposible por el índice distinto.
export const longCompile = 'template<int N, int I> struct T {\n'
  + '  static constexpr int n = T<N-1, 2*I>::n + T<N-1, 2*I+1>::n;\n};\n'
  + 'template<int I> struct T<0, I> { static constexpr int n = I % 2; };\n'
  + 'int main() { return T<21, 1>::n; }\n';

// Módulo mínimo con un import host.net ajeno a WASI Preview 1.
export const unexpectedImport = [0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0,
  2, 12, 1, 4, 104, 111, 115, 116, 3, 110, 101, 116, 0, 0];

export function expectOutput(outcome, stdout, stderr = '', exit = 0) {
  assert.equal(outcome.phase, 'execution', JSON.stringify(outcome));
  assert.deepEqual({stdout: outcome.stdout, stderr: outcome.stderr, exit: outcome.exit}, {stdout, stderr, exit});
  assert.ok(outcome.memoryBytes <= memoryLimit);
  assert.match(outcome.wasmSha256, /^[a-f\d]{64}$/);
  assert.ok(outcome.imports.every(item => item.module === 'wasi_snapshot_preview1' && item.kind === 'function'));
}

function expectDiagnostic(result, phase, pattern) {
  assert.equal(result.phase, phase, JSON.stringify(result));
  assert.match(result.diagnostic.stderr, pattern);
  assert.equal(result.stdout, undefined);
  assert.equal(result.wasmSha256, undefined);
}

export async function exerciseCpp(run, offline, interrupt) {
  const first = await run(original);
  expectOutput(first, '5\n');
  const second = await run(edited);
  expectOutput(second, '10\n');
  assert.notEqual(first.wasmSha256, second.wasmSha256);
  const diagnostic = await run(invalid);
  expectDiagnostic(diagnostic, 'compile', /main\.cpp:3:\d+:.*undeclared identifier 'desconocido'/);
  expectOutput(await run(edited), '10\n');

  const linkInput = 'int falta(); int main() { return falta(); }';
  const linking = await run(linkInput);
  expectDiagnostic(linking, 'link', /undefined symbol: falta\(\)/);
  expectOutput(await run(linkInput + '\nint falta() { return 0; }\n'), '');

  const macros = await run('#include <iostream>\nint main() { std::cout << __cplusplus << " " << _LIBCPP_VERSION << "\\n"; }');
  expectOutput(macros, '202002 190105\n');
  const ioSource = '#include <iostream>\nint main(int argc, char** argv) {\n'
    + ' int a, b; if (!(std::cin >> a >> b)) return 3;\n'
    + ' std::cout << a + b << "\\n"; int next = std::cin.get();\n'
    + ' if (next == \'\\n\' && std::cin.get() == EOF) std::cerr << "EOF\\n";\n'
    + ' for (int i=1; i<argc; ++i) std::cerr << "[" << argv[i] << "]\\n"; return 7; }\n';
  expectOutput(await run(ioSource, {stdin: '2 4\n', args: ['dos palabras', 'á😀', '']}),
    '6\n', 'EOF\n[dos palabras]\n[á😀]\n[]\n', 7);
  expectOutput(await run(ioSource), '', '', 3);
  const trap = await run('int main() { __builtin_trap(); }');
  assert.equal(trap.phase, 'execution');
  assert.equal(trap.exit, null);
  assert.match(trap.error, /unreachable|trap/i);

  const overflow = await run('#include <cstdio>\nint main() { for (int i=0; i<70000; ++i) std::putchar(120); }');
  assert.equal(overflow.phase, 'execution', JSON.stringify(overflow));
  assert.equal(overflow.exit, 0);
  assert.equal(overflow.bytes, outputLimit);
  assert.equal(overflow.truncated, true);
  expectOutput(await run('#include <cstdlib>\n#include <cstdio>\nint main() {\n'
    + ' auto p = std::malloc(65u * 1024u * 1024u); std::puts(p ? "reserva" : "límite"); std::free(p); }'), 'límite\n');
  expectOutput(await run('#include <cstdio>\nint main() { auto f = std::fopen("/etc/passwd", "r");\n'
    + ' std::puts(f ? "abierto" : "inaccesible"); if (f) std::fclose(f); }'), 'inaccesible\n');
  const denied = await run('#include "/etc/passwd"\nint main() {}');
  expectDiagnostic(denied, 'compile', /file not found/);
  assert.equal((await run(loop)).phase, 'timeout');
  assert.equal((await interrupt(loop, 'executing')).phase, 'cancelled');
  assert.equal((await interrupt(longCompile, 'compiling')).phase, 'cancelled');
  expectOutput(await run(quick), 'listo\n');

  await offline();
  const disconnected = await run(edited.replace('2,8', '2,11'));
  expectOutput(disconnected, '13\n');
  assert.notEqual(disconnected.wasmSha256, second.wasmSha256);
  expectDiagnostic(await run(invalid), 'compile', /undeclared identifier 'desconocido'/);
  return {first, second, disconnected, compile: diagnostic.diagnostic.stderr, link: linking.diagnostic.stderr,
    macros: macros.stdout.trim(), trap: trap.error};
}

export function stats(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const percentile = p => Math.round(sorted[Math.ceil(sorted.length * p) - 1]);
  return {samples: values.length, p50: percentile(0.5), p95: percentile(0.95)};
}
