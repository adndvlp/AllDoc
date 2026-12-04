import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {execFileSync} from 'node:child_process';
import {createReadStream} from 'node:fs';
import {copyFile, readFile, writeFile} from 'node:fs/promises';
import {arch, cpus, platform, release, totalmem} from 'node:os';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {chromium, firefox, webkit} from '@playwright/test';
import {validateRuntimeLocation} from '../src/practice/isolation/policy.ts';
import {createRuntimeHandler} from './lib/runtime-http.mjs';
import {cEngineFiles, directory, version} from './lib/c-browser-assets.mjs';
import {memoryLimit, outputLimit, partLimit} from './lib/c-browser-contract.mjs';
import {wasmPageBytes} from './lib/asm-browser-limits.mjs';
import {sha256} from './lib/rust-browser-assets.mjs';
import {cFilePracticeExampleIds, cPracticeExampleIds, isCProjectExample} from '../src/practice/adapters/c/examples.ts';
import {parseCSource} from './lib/c-notes.mjs';
import {cFileBytesLimit, cFileCountLimit} from './lib/c-browser-files.mjs';
import {isCProject} from './lib/c-browser-project.mjs';

const dist = join(directory, 'dist');
const entryFiles = ['c-browser-frame.mjs', ...cEngineFiles];
const html = '<!doctype html><meta charset="utf-8"><title>Prueba de C17</title>'
  + '<label for="source">Código C</label><textarea id="source"></textarea><button>Ejecutar</button>'
  + '<output></output><script type="module" src="c-browser-frame.mjs"></script>';
const source = text => ['#include <stdio.h>', 'int main(void) {', text, '}', ''].join('\n');
const c42 = source('printf("C: %d\\n", 6 * 7); return 0;');
const c48 = c42.replace('6 * 7', '6 * 8');
const workers = ['c-browser-compiler.mjs', 'c-browser-guest.mjs'];
const scripts = "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'";
const workerCsp = scripts + "; connect-src 'none'";
const frameCsp = origin => scripts + "; worker-src 'self'; connect-src 'self'; frame-ancestors " + origin;
const bandwidth = process.argv.includes('--50mbps') ? 50 : null;
const recipes = process.argv.includes('--recipes');
const browserProfiles = new Set(['c99-hosted', 'c11-hosted', 'c17-hosted']);

async function editorialRecipes() {
  const {groups, downloads} = parseCSource(await readFile(new URL('../specs/c.md', import.meta.url), 'utf8'));
  const notes = groups.flatMap(group => group.children.flatMap(({body}) => body.examples));
  return cPracticeExampleIds.map(id => {
    const note = notes.find(example => example.id === id);
    const useFiles = cFilePracticeExampleIds.includes(id);
    if (!note || !browserProfiles.has(note.profile) || note.filename !== 'main.c'
      || (!useFiles && (note.inputFiles || note.expectedFiles))) {
      throw new Error('Receta C17 no autocontenida: ' + id);
    }
    const project = note.sourceFiles && [{path: note.filename, content: note.code},
      ...note.sourceFiles.map(({path, code}) => ({path, content: code}))];
    if (Boolean(project) !== isCProjectExample(id) || (project && !isCProject(project))) {
      throw new Error('Receta de proyecto C17 inválida: ' + id);
    }
    return {...note, project, files: useFiles ? (note.inputFiles ?? []).map(path => ({path, bytes: downloads[path]})) : undefined};
  });
}

function listen(server, host) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, host, () => resolve(`http://${host}:${server.address().port}`));
  });
}

async function origins(manifest) {
  let appOrigin;
  let origin;
  let handler;
  const app = createServer((request, response) => {
    if (request.method !== 'GET' || request.url !== '/') return response.writeHead(404).end();
    response.writeHead(200, {'Content-Type': 'text/html', 'Content-Security-Policy': "default-src 'none'; frame-src " + origin});
    response.end(frameMarkup(origin));
  });
  const parts = new Map(manifest.parts.map(part => ['/' + part.path, part.bytes]));
  const runtime = createServer((request, response) => {
    const bytes = parts.get(request.url);
    if (!bandwidth || !bytes || request.method !== 'GET') return handler(request, response);
    serveThrottledPart(request, response, bytes, frameCsp(appOrigin))
      .catch(() => response.destroy());
  });
  const close = () => {app.close(); runtime.close();};
  try {
    appOrigin = await listen(app, '127.0.0.1');
    origin = await listen(runtime, 'localhost');
    const locations = validateRuntimeLocation(appOrigin, origin);
    handler = createRuntimeHandler({directory: dist, manifest: {...manifest, ...locations, csp: frameCsp(appOrigin),
      framePolicies: Object.fromEntries(workers.map(path => [path, workerCsp]))}});
    return {...locations, mode: 'http', close};
  } catch (error) {
    close();
    if (!['EPERM', 'EACCES'].includes(error.code)) throw error;
    const locations = validateRuntimeLocation('http://127.0.0.1:4173', 'http://localhost:4174');
    return {...locations, mode: 'intercepted', close};
  }
}

async function serveThrottledPart(request, response, bytes, csp) {
  response.writeHead(200, {'Content-Type': 'application/octet-stream', 'Content-Length': bytes,
    'Cache-Control': 'public, max-age=31536000, immutable', 'Content-Security-Policy': csp,
    'X-Content-Type-Options': 'nosniff', 'Connection': 'close'});
  const start = performance.now();
  let delivered = 0;
  for await (const chunk of createReadStream(join(dist, request.url.slice(1)), {highWaterMark: 256 * 1024})) {
    delivered += chunk.length;
    await delay(Math.max(0, delivered / (bandwidth * 125) - (performance.now() - start)));
    if (response.destroyed) return;
    await new Promise((resolve, reject) => response.write(chunk, error => error ? reject(error) : resolve()));
  }
  response.end();
}

function frameMarkup(runtimeOrigin) {
  return '<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1">'
    + '<iframe title="C17" sandbox="allow-scripts allow-same-origin" src="' + runtimeOrigin + '/frame.html"></iframe>';
}

async function intercept(context, origins, files) {
  await context.route('**/*', async route => {
    const {origin, pathname} = new URL(route.request().url());
    if (origin === origins.appOrigin && pathname === '/') {
      return route.fulfill({body: frameMarkup(origins.runtimeOrigin), contentType: 'text/html',
        headers: {'Content-Security-Policy': "default-src 'none'; frame-src " + origins.runtimeOrigin}});
    }
    const path = pathname.slice(1);
    if (origin !== origins.runtimeOrigin || !files.includes(path)) return route.abort();
    const contentType = path.endsWith('.html') ? 'text/html' : path.endsWith('.json') ? 'application/json'
      : /\.[cm]?js$/.test(path) ? 'text/javascript' : 'application/octet-stream';
    return route.fulfill({path: join(dist, path), contentType, headers: {
      'Content-Security-Policy': workers.includes(path) ? workerCsp : frameCsp(origins.appOrigin),
      'X-Content-Type-Options': 'nosniff',
    }});
  });
}

async function inspect() {
  const manifest = JSON.parse(await readFile(join(dist, 'manifest.json'), 'utf8'));
  assert.equal(manifest.version, version);
  const files = [];
  for (const item of [...manifest.assets.flatMap(asset => asset.parts), ...manifest.scripts, ...manifest.shim, manifest.license]) {
    const bytes = await readFile(join(dist, item.path));
    assert.equal(bytes.length, item.bytes, item.path);
    assert.equal(sha256(bytes), item.sha256, item.path);
    assert.ok(bytes.length <= partLimit, item.path);
    files.push(item.path);
  }
  for (const path of [...entryFiles, 'frame.html', 'manifest.json']) files.push(path);
  return {manifest, files};
}

async function startExecution(frame, text) {
  await frame.locator('textarea').fill(text);
  await frame.getByRole('button', {name: 'Ejecutar'}).click();
}

const result = frame => frame.evaluate(() => globalThis.cProbe.result());
async function execute(frame, text, input = {}, files, project) {
  await frame.evaluate(({input, files, project}) => globalThis.cProbe.setInput(input,
    files?.map(({path, bytes}) => ({path, bytes: Uint8Array.from(bytes)})), project),
  {input, files: files?.map(({path, bytes}) => ({path, bytes: [...bytes]})), project});
  await startExecution(frame, text);
  const outcome = await result(frame);
  if (outcome.phase === 'infrastructure') throw new Error(outcome.error);
  return outcome;
}

function expectOutput(outcome, stdout, label = 'Salida C17') {
  const {files, ...result} = outcome;
  const detail = label + ' · ' + JSON.stringify(result);
  assert.equal(outcome.phase, 'execution', detail);
  assert.equal(outcome.exit, 0, detail);
  assert.equal(outcome.stdout, stdout, label);
  assert.ok(outcome.memoryBytes <= memoryLimit, label);
}

async function checkProject(frame) {
  const entry = {path: 'main.c', content: '#include "subtotal.h"\n' + source('printf("%d\\n", subtotal(3)); return 0;')};
  const header = {path: 'subtotal.h', content: '#ifndef SUBTOTAL_H\n#define SUBTOTAL_H\n#define PRECIO 8\nint subtotal(int cantidad);\n#endif\n'};
  const implementation = {path: 'src/subtotal.c', content: '#include "subtotal.h"\nint subtotal(int cantidad) { return cantidad * PRECIO; }\n'};
  const run = project => execute(frame, entry.content, {}, undefined, project);
  const first = await run([entry, header, implementation]);
  expectOutput(first, '24\n', 'Proyecto · dos unidades enlazadas');
  const edited = await run([entry, header, {...implementation, content: implementation.content.replace('PRECIO', '(PRECIO + 2)')}]);
  expectOutput(edited, '30\n', 'Proyecto · editar la segunda unidad cambia el resultado');
  expectOutput(await run([entry, {...header, content: header.content.replace('8', '5')}, implementation]), '15\n', 'Proyecto · editar cabecera');

  const missing = await run([entry, header]);
  assert.equal(missing.phase, 'link', JSON.stringify(missing));
  assert.match(missing.diagnostic.stderr, /undefined symbol: subtotal/);
  const duplicated = await run([entry, header, implementation, {...implementation, path: 'duplicado.c'}]);
  assert.equal(duplicated.phase, 'link', JSON.stringify(duplicated));
  assert.match(duplicated.diagnostic.stderr, /duplicate symbol: subtotal/);
  const invalid = await run([entry, header, {...implementation, content: implementation.content.replace('PRECIO', 'ausente')}]);
  assert.equal(invalid.phase, 'compile');
  assert.match(invalid.diagnostic.stderr, /src\/subtotal\.c:2:\d+:.*error:.*ausente/);
  const incorrectHeader = await run([entry, {...header, content: '#error Cabecera incorrecta\n'}, implementation]);
  assert.equal(incorrectHeader.phase, 'compile');
  assert.match(incorrectHeader.diagnostic.stderr, /subtotal\.h:1:\d+:.*error:.*Cabecera incorrecta/);
  const clean = await run([entry, implementation]);
  assert.equal(clean.phase, 'compile');
  assert.match(clean.diagnostic.stderr, /subtotal\.h.*file not found/);
  const host = await run([{...entry, content: '#include "/etc/passwd"\n' + entry.content}, header, implementation]);
  assert.equal(host.phase, 'compile');
  assert.match(host.diagnostic.stderr, /\/etc\/passwd.*file not found/);
  await assert.rejects(run([entry, {...implementation, path: '../fuera.c'}]), /ruta/i);
  expectOutput(await run([entry, header, implementation]), '24\n', 'Proyecto · recuperación después de errores');
  return {first: timing(first), edited: timing(edited), diagnostics: true, isolated: true};
}

function checkFileChanges(outcome, expected, label) {
  const actual = Object.fromEntries((outcome.files ?? []).map(({path, bytes}) => [path, bytes === null ? null : [...bytes]]));
  const formatted = Object.fromEntries(Object.entries(expected).map(([path, bytes]) =>
    [path, typeof bytes === 'string' ? [...new TextEncoder().encode(bytes)] : bytes]));
  assert.deepEqual(actual, formatted, label);
}

async function checkVfs(frame) {
  const seed = [{path: 'datos/medidas.bin', bytes: [0, 15, 1, 44]}];
  const alter = await execute(frame, '#include <wasi/api.h>\n' + source(String.raw`
    FILE *f = fopen("datos/./medidas.bin", "r+b");
    if (!f || fseek(f, 0, SEEK_END) || ftell(f) != 4) return 1;
    rewind(f);
    if (fputc(7, f) == EOF || fclose(f)) return 2;
    __wasi_fd_t fd;
    if (__wasi_path_open(3, 0, "../fuera.txt", __WASI_OFLAGS_CREAT, __WASI_RIGHTS_FD_WRITE, 0, 0, &fd)
        != __WASI_ERRNO_NOTCAPABLE) return 3;
    if (__wasi_path_open(3, 0, "/fuera.txt", __WASI_OFLAGS_CREAT, __WASI_RIGHTS_FD_WRITE, 0, 0, &fd)
        != __WASI_ERRNO_NOTCAPABLE) return 4;
    if (__wasi_path_rename(3, "datos/medidas.bin", 3, "../fuera.bin") != __WASI_ERRNO_NOTCAPABLE
        || fopen("/etc/passwd", "rb")) return 5;
    if (__wasi_fd_filestat_set_size(0, 4096) != __WASI_ERRNO_BADF) return 6;
    puts("Modificado en memoria");
    return 0;
  `), {}, seed);
  expectOutput(alter, 'Modificado en memoria\n', 'VFS · escritura y rutas aisladas');
  checkFileChanges(alter, {'datos/medidas.bin': [7, 15, 1, 44]}, 'VFS · solo cambió el archivo permitido');

  const fresh = await execute(frame, source(String.raw`
    FILE *f = fopen("datos/medidas.bin", "rb");
    if (!f || fgetc(f) != 0 || fseek(f, 0, SEEK_END) || fgetc(f) != EOF || !feof(f) || ferror(f)) return 1;
    if (fclose(f) || rename("datos/medidas.bin", "copia.bin")) return 2;
    puts("Semilla restaurada");
    return 0;
  `), {}, seed);
  expectOutput(fresh, 'Semilla restaurada\n', 'VFS · semilla nueva y EOF');
  checkFileChanges(fresh, {'datos/medidas.bin': null, 'copia.bin': [0, 15, 1, 44]}, 'VFS · movimiento atómico');

  const empty = await execute(frame, source(String.raw`
    if (fopen("copia.bin", "rb") || fopen("datos/medidas.bin", "rb")) return 1;
    puts("Sin archivos anteriores");
    return 0;
  `), {}, []);
  expectOutput(empty, 'Sin archivos anteriores\n', 'VFS · aislamiento entre semillas');

  const limited = await execute(frame, '#include <errno.h>\n' + source(String.raw`
    FILE *f = fopen("grande.bin", "wb");
    if (!f || fseek(f, ${cFileBytesLimit - 1}L, SEEK_SET) || fputc('Z', f) == EOF || fflush(f)) return 1;
    int ret = fputc('X', f);
    if (ret != EOF) ret = fflush(f);
    if (ret == 0 || !ferror(f) || errno != ENOSPC) return 2;
    (void)fclose(f);
    puts("Cuota de bytes aplicada");
    return 0;
  `), {}, []);
  expectOutput(limited, 'Cuota de bytes aplicada\n', 'VFS · cuota de bytes');
  assert.equal(limited.files.length, 1);
  assert.equal(limited.files[0].path, 'grande.bin');
  assert.equal(limited.files[0].bytes.byteLength, cFileBytesLimit);
  assert.equal(limited.files[0].bytes.at(-1), 90);

  const counted = await execute(frame, '#include <errno.h>\n' + source(String.raw`
    for (int i = 0; i < ${cFileCountLimit}; ++i) {
      char name[16];
      snprintf(name, sizeof name, "a%d.txt", i);
      FILE *f = fopen(name, "wb");
      if (!f || fclose(f)) return 1;
    }
    if (fopen("extra.txt", "wb") || errno != ENOSPC) return 2;
    puts("Cuota de archivos aplicada");
    return 0;
  `), {}, []);
  expectOutput(counted, 'Cuota de archivos aplicada\n', 'VFS · número de archivos');
  assert.equal(counted.files.length, cFileCountLimit);
  return {byteLimit: limited.files[0].bytes.byteLength, fileLimit: counted.files.length, fresh: true};
}

function timing({compileMs, linkMs, execMs, memoryBytes, clangMemoryBytes, lldMemoryBytes}) {
  return {compileMs, linkMs, execMs, memoryBytes, clangMemoryBytes, lldMemoryBytes};
}

async function checkHeap(frame) {
  const program = String.raw`
#include <stdio.h>
#include <stdlib.h>

#define MIB (1024u * 1024u)

int main(void) {
    unsigned char *original = malloc(8u * MIB);
    if (!original) return 1;
    original[0] = 17;
    original[8u * MIB - 1u] = 29;
    unsigned char *bloque = realloc(original, 16u * MIB);
    if (!bloque) {
        free(original);
        return 2;
    }
    if (bloque[0] != 17 || bloque[8u * MIB - 1u] != 29) {
        free(bloque);
        return 3;
    }
    bloque[16u * MIB - 1u] = 53;

    unsigned char *ceros = calloc(16u * MIB, 1);
    if (!ceros || ceros[0] != 0 || ceros[16u * MIB - 1u] != 0) {
        free(ceros);
        free(bloque);
        return 4;
    }
    void *extra = malloc(40u * MIB);
    if (extra) {
        free(extra);
        free(ceros);
        free(bloque);
        return 5;
    }
    unsigned char *nuevo = realloc(bloque, 64u * MIB);
    if (nuevo) {
        free(nuevo);
        free(ceros);
        return 6;
    }
    int intacto = bloque[0] == 17 && bloque[8u * MIB - 1u] == 29
        && bloque[16u * MIB - 1u] == 53;
    free(ceros);
    free(bloque);
    if (!intacto) return 7;
    puts("calloc a cero; malloc rechazado; realloc conserva el bloque");
    return 0;
}
`;
  const heap = await execute(frame, program);
  expectOutput(heap, 'calloc a cero; malloc rechazado; realloc conserva el bloque\n', 'cuota acumulada y realloc');
  assert.ok(heap.memoryBytes >= 32 * 1024 ** 2, 'La ejecución realmente reservó los dos bloques');

  const pages = memoryLimit / wasmPageBytes;
  const ceiling = await execute(frame, String.raw`
#include <stdio.h>

int main(void) {
    size_t faltan = ${pages}u - __builtin_wasm_memory_size(0);
    if (__builtin_wasm_memory_grow(0, faltan) == (size_t)-1) return 1;
    if (__builtin_wasm_memory_grow(0, 1) != (size_t)-1) return 2;
    printf("Páginas: %zu\n", __builtin_wasm_memory_size(0));
    return 0;
}
`);
  expectOutput(ceiling, `Páginas: ${pages}\n`, 'límite de memoria lineal');
  assert.equal(ceiling.memoryBytes, memoryLimit);
  const fresh = await execute(frame, c42);
  expectOutput(fresh, 'C: 42\n', 'sesión nueva después del límite');
  assert.ok(fresh.memoryBytes < memoryLimit);
  return {bytesAtCeiling: ceiling.memoryBytes, freshBytes: fresh.memoryBytes, ...timing(heap)};
}

async function checkLibraryEdges(frame, selected) {
  for (const [id, args, stdout, stderr, status] of [
    ['c/memoria-dinamica/realloc/crecer-con-puntero-temporal', ['fallo'], '', 'Se conserva 7\n', 1],
    ['c/memoria-dinamica/arrays-dinamicos/copiar-texto-dinamico', [''], '[] 1 bytes\n', '', 0],
    ['c/biblioteca-estandar/qsort/ordenar-inventario', ['vacio'], 'Sin productos\n', '', 0],
  ]) {
    const recipe = selected.find(item => item.id === id);
    assert.ok(recipe, id);
    const actual = await execute(frame, recipe.code, {args});
    assert.deepEqual([actual.phase, actual.stdout, actual.stderr, actual.exit], ['execution', stdout, stderr, status],
      id + ' ' + JSON.stringify(args));
  }
  const math = await execute(frame, String.raw`
#include <math.h>
#include <stdio.h>

int main(void) {
    volatile double valor = 2.0;
    const double esperado = 1.4142135623730951;
    if (!(fabs(sqrt(valor) - esperado) < 1e-12 && fabs(pow(valor, 0.5) - esperado) < 1e-12)) return 1;
    puts("Dentro de tolerancia");
    return 0;
}
`);
  expectOutput(math, 'Dentro de tolerancia\n', 'sqrt y pow con error absoluto menor que 1e-12');
  return timing(math);
}

async function exhaustive(frame) {
  const diagnostic = await execute(frame, source('printf("%d", no_declarada); return 0;'));
  assert.equal(diagnostic.phase, 'compile');
  assert.match(diagnostic.diagnostic.stderr, /main\.c:3:\d+:(?:(?:\{[^}]*\})+:)? error:.*no_declarada/);
  expectOutput(await execute(frame, c48), 'C: 48\n');

  const linking = await execute(frame, 'int ausente(void); int main(void) { return ausente(); }\n');
  assert.equal(linking.phase, 'link');
  assert.match(linking.diagnostic.stderr, /undefined symbol: ausente/);

  const channels = await execute(frame, source('puts("salida"); fputs("error\\n", stderr); return 7;'));
  assert.equal(channels.phase, 'execution');
  assert.equal(channels.stdout, 'salida\n');
  assert.equal(channels.stderr, 'error\n');
  assert.equal(channels.exit, 7);

  const truncated = await execute(frame, source('for (int i = 0; i < 70000; ++i) putchar(120); return 0;'));
  assert.equal(truncated.phase, 'execution');
  assert.equal(truncated.bytes, outputLimit);
  assert.equal(truncated.truncated, true);

  const allocating = await execute(frame, '#include <stdlib.h>\n' + source(
    'void *p = malloc(65u * 1024u * 1024u); puts(p ? "reserva" : "límite"); free(p); return 0;'));
  expectOutput(allocating, 'límite\n');
  const isolatedFile = await execute(frame, source(
    'FILE *f = fopen("/etc/passwd", "r"); puts(f ? "abierto" : "inaccesible"); if (f) fclose(f); return 0;'));
  expectOutput(isolatedFile, 'inaccesible\n');

  const countInput = source('size_t count = 0; while (getchar() != EOF) ++count; printf("%zu\\n", count); return 0;');
  expectOutput(await execute(frame, countInput, {stdin: 'á😀\n'}), '7\n');
  expectOutput(await execute(frame, countInput), '0\n');
  const printArgs = '#include <stdio.h>\n#include <string.h>\nint main(int argc, char **argv) {\n'
    + 'for (int i = 1; i < argc; ++i) printf("[%s] %zu\\n", argv[i], strlen(argv[i])); return 0;\n}';
  expectOutput(await execute(frame, printArgs, {args: ['dos palabras', '', 'lápiz 😀']}), '[dos palabras] 12\n[] 0\n[lápiz 😀] 11\n');
  const warning = await execute(frame, source('/*😀*/ int value = 1; puts("después"); return 0;'));
  assert.equal(warning.exit, 0, JSON.stringify(warning));
  assert.match(warning.diagnostic.stderr, /main\.c:3:\d+:\{3:\d+-3:\d+\}.*warning:/);
  assert.equal(warning.stdout, 'después\n');
  const badType = await execute(frame, '#line 100 "virtual.c"\n' + source('int *p = 1; (void)p; return 0;'));
  assert.equal(badType.phase, 'compile');
  assert.match(badType.diagnostic.stderr, /main\.c:4:\d+:\{4:\d+-4:\d+\}: error:.*integer to pointer/);
  const selected = recipes ? await editorialRecipes() : [];
  const recipeTimings = [];
  for (const {id, code, expected, resultKind, stdin, args, files, expectedFiles, project} of selected) {
    const outcome = await execute(frame, code, {stdin, args}, files, project);
    if (resultKind === 'diagnostico') {
      assert.equal(outcome.phase, 'compile', id);
      assert.ok(outcome.diagnostic.stderr.split('\n').some(line => line.startsWith(`/main.c:${expected.line}:`)
        && line.includes(expected.fragment)), id);
    } else {
      assert.equal(outcome.phase, 'execution', id + ' · ' + (outcome.error ?? outcome.diagnostic?.stderr ?? ''));
      assert.deepEqual({stdout: outcome.stdout, stderr: outcome.stderr, status: outcome.exit}, expected, id);
      if (files) checkFileChanges(outcome, Object.fromEntries(Object.entries(expectedFiles ?? {})
        .filter(([path, bytes]) => bytes !== null || files.some(file => file.path === path))), id);
    }
    recipeTimings.push({id, ...timing(outcome)});
  }
  let library;
  if (recipes) {
    const validation = selected.find(recipe => recipe.id === 'c/entrada-estandar/validacion/validar-unidades');
    const invalid = await execute(frame, validation.code, {stdin: 'demasiado\n'});
    assert.deepEqual([invalid.phase, invalid.exit, invalid.stdout, invalid.stderr],
      ['execution', 1, '', 'Unidades inválidas\n']);
    const args = selected.find(recipe => recipe.id === 'c/funciones/argc-argv/leer-argumento');
    const missing = await execute(frame, args.code);
    assert.deepEqual([missing.phase, missing.exit, missing.stdout, missing.stderr],
      ['execution', 1, '', 'Uso: programa NOMBRE\n']);
    library = await checkLibraryEdges(frame, selected);
  }
  const heap = await checkHeap(frame);
  const vfs = await checkVfs(frame);
  const project = await checkProject(frame);

  const loop = 'int main(void) { volatile unsigned i = 0; for (;;) ++i; }\n';
  await startExecution(frame, loop);
  await frame.waitForFunction(() => globalThis.cProbe.phase() === 'executing');
  await frame.evaluate(() => globalThis.cProbe.stop());
  assert.equal((await result(frame)).phase, 'cancelled');
  expectOutput(await execute(frame, c48), 'C: 48\n');
  assert.equal((await execute(frame, loop)).phase, 'timeout');
  expectOutput(await execute(frame, c42), 'C: 42\n');
  return {diagnostic: diagnostic.diagnostic.stderr, linker: linking.diagnostic.stderr,
    stdout: channels.stdout, stderr: channels.stderr, nonzeroExit: channels.exit, outputBytes: truncated.bytes,
    cancelled: true, recovered: true, timedOut: true, guestMemoryBytes: allocating.memoryBytes, hostFileDenied: true,
    heap, vfs, project, ...(recipes && {recipes: cPracticeExampleIds, recipeTimings, library})};
}

function chromeRss() {
  try {
    const rows = execFileSync('ps', ['-axo', 'ppid=,pid=,rss='], {encoding: 'utf8'}).trim().split('\n')
      .map(line => line.trim().split(/\s+/).map(Number));
    const size = pid => rows.filter(([parent]) => parent === pid)
      .reduce((total, [, child, rss]) => total + rss * 1024 + size(child), 0);
    return size(process.pid) || null;
  } catch {return null;}
}

async function sample(browser, locations, files, size, full) {
  const baselineRss = chromeRss();
  const context = await browser.newContext({...size, serviceWorkers: 'block'});
  let peakRss = baselineRss;
  const observe = () => {if (peakRss != null) peakRss = Math.max(peakRss, chromeRss() ?? 0);};
  const sampler = setInterval(observe, 125);
  try {
    if (locations.mode === 'intercepted') await intercept(context, locations, files);
    const page = await context.newPage();
    const issues = [];
    const requests = [];
    const transferred = {};
    const policies = {};
    context.on('request', request => requests.push([request.method(), request.url()]));
    context.on('response', response => {
      const {origin, pathname} = new URL(response.url());
      if (origin === locations.runtimeOrigin) {
        const headers = response.headers();
        transferred[pathname.slice(1)] = Number(headers['content-length']) || null;
        if (pathname.includes('.gz.part-')) {
          if (headers['content-type'] !== 'application/octet-stream' || headers['access-control-allow-origin']) {
            issues.push('Cabeceras de binario incorrectas para ' + pathname);
          }
        }
        if (workers.includes(pathname.slice(1))) policies[pathname.slice(1)] = headers['content-security-policy'];
      }
    });
    page.on('pageerror', error => issues.push(error.message));
    await page.goto(locations.appOrigin);
    const frame = page.frames().find(candidate => candidate.url().startsWith(locations.runtimeOrigin + '/'));
    assert.ok(frame);
    const isolated = await frame.evaluate(() => {
      try { void parent.document; return false; } catch {return isSecureContext;}
    });
    assert.equal(isolated, true);
    await frame.waitForFunction(() => Boolean(globalThis.cProbe));
    const prepareMs = await frame.evaluate(() => globalThis.cProbe.prepare());
    if (full) {
      await frame.evaluate(() => globalThis.cProbe.reserveGuest());
      await frame.evaluate(() => globalThis.cProbe.reserveGuest());
    }
    const first = await execute(frame, c42);
    expectOutput(first, 'C: 42\n', 'primera ejecución');
    const before = requests.length;
    await context.setOffline(true);
    if (locations.mode === 'intercepted') await context.route('**/*', route => route.abort());
    const warm = await execute(frame, c48);
    expectOutput(warm, 'C: 48\n', 'edición sin red');
    const standard = await execute(frame, source('printf("%ld\\n", __STDC_VERSION__); return 0;'));
    expectOutput(standard, '201710\n', 'edición C17');
    const limits = full ? await exhaustive(frame) : undefined;
    observe();
    assert.equal(requests.length - before, 0);
    assert.ok(requests.every(([method, address]) => method === 'GET'
      && [locations.appOrigin, locations.runtimeOrigin].includes(new URL(address).origin)));
    assert.deepEqual(issues, []);
    assert.deepEqual(policies, Object.fromEntries(workers.map(path => [path, workerCsp])));
    return {prepareMs, first: timing(first), warm: timing(warm), peakRssBytes: peakRss,
      peakAddedRssBytes: peakRss == null ? null : peakRss - baselineRss, offlineRequests: 0, transferred, limits};
  } finally {
    clearInterval(sampler);
    await context.close();
  }
}

function statistics(rows, select) {
  const values = rows.map(select).sort((a, b) => a - b);
  return {median: Math.round(values[Math.floor(values.length / 2)]), max: Math.round(values.at(-1))};
}

async function main() {
  const {manifest, files} = await inspect();
  for (const path of entryFiles) await copyFile(new URL('./lib/' + path, import.meta.url), join(dist, path));
  await writeFile(join(dist, 'frame.html'), html);
  const locations = await origins({files, parts: manifest.assets.flatMap(asset => asset.parts)});
  const host = {platform: platform(), release: release(), arch: arch(), cpu: cpus()[0]?.model, ram: totalmem()};
  const report = {manifest, host, delivery: locations.mode,
    memoryMetric: 'RSS acumulado de procesos descendientes, incluye navegador y puede contar memoria compartida más de una vez.',
    connection: bandwidth && locations.mode === 'http' ? 'Loopback con descarga de binarios a 50 Mbps'
      : 'Loopback sin limitación de ancho de banda', runs: []};
  const one = process.argv.includes('--smoke');
  const testSizes = [{name: 'escritorio', viewport: {width: 1280, height: 800}},
    {name: 'celular emulado', viewport: {width: 390, height: 844}, hasTouch: true}];
  try {
    for (const engine of one ? [chromium] : [chromium, firefox, webkit]) {
      const browserName = engine.name();
      for (const {name, ...size} of one || browserName !== 'chromium' ? testSizes.slice(0, 1) : testSizes) {
        let browser;
        const row = {browser: browserName, viewport: name, samples: []};
        report.runs.push(row);
        try {
          browser = await engine.launch({timeout: 15_000,
            args: locations.mode === 'intercepted' && browserName === 'chromium' ? ['--single-process'] : []});
          row.version = browser.version();
        } catch (error) {
          row.status = 'unavailable';
          row.reason = error.message.split('\n')[0];
          console.log(browserName + ': sin medir (' + error.message.split('\n')[0] + ')');
          continue;
        }
        try {
          for (let index = 0; index < (one ? 1 : 5); index++) {
            // Chromium en single-process se cierra al cerrar el único contexto.
            if (index > 0 && locations.mode === 'intercepted' && browserName === 'chromium') {
              await browser.close();
              browser = await engine.launch({args: ['--single-process']});
            }
            row.samples.push(await sample(browser, locations, files, size, index === 0 && name === 'escritorio'));
          }
          row.status = 'measured';
          row.prepare = statistics(row.samples, entry => entry.prepareMs);
          row.warm = statistics(row.samples, entry => entry.warm.compileMs + entry.warm.linkMs + entry.warm.execMs);
          row.peakAddedRssBytes = row.samples[0].peakAddedRssBytes == null ? null
            : Math.max(...row.samples.map(entry => entry.peakAddedRssBytes));
          console.log(`${browserName} ${name} · ${row.samples.length} muestras · preparar ${row.prepare.median} ms · editar ${row.warm.median} ms`);
        } catch (error) {
          row.status = 'failed';
          row.reason = error.message;
          console.error(browserName + ' ' + name + ': ' + error.message);
        } finally {
          await browser.close();
        }
      }
    }
    const strict = process.argv.includes('--require-matrix');
    const measured = report.runs.filter(row => row.status === 'measured');
    const shippedBytes = manifest.assets.reduce((bytes, asset) => bytes + asset.compressedBytes, 0);
    report.budget = {shippedBytes, bandwidthMeasured: bandwidth === 50 && locations.mode === 'http',
      matrixComplete: !one && measured.length === report.runs.length,
      timingMet: measured.every(row => row.prepare.max <= 20_000 && row.warm.max <= 3000)};
    if (measured.length === 0 || report.runs.some(row => row.status === 'failed')
      || (strict && (one || !report.budget.matrixComplete || !report.budget.bandwidthMeasured
        || !report.budget.timingMet || shippedBytes > 50 * 1024 ** 2))) process.exitCode = 1;
  } finally {
    locations.close();
    const reportPath = join(directory, one ? 'report-smoke.json' : 'report.json');
    await writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
    console.log('Informe: ' + reportPath);
  }
}

try {await main();}
catch (error) {console.error(error.message); process.exitCode = 1;}
