import Clang from './clang.js';
import Lld from './lld.js';
import {boundedOutput, memoryLimit, readSysroot} from './c-browser-contract.mjs';
import {cEntryFile, cppEntryFile, isCProject} from './c-browser-project.mjs';
import {capLinearMemory, wasmPageBytes} from './asm-browser-limits.mjs';

const encode = new TextEncoder();
const projectDirectory = '/project';
const flags = ['--target=wasm32-unknown-wasi', '--sysroot=/', '-Wall', '-Wextra', '-pedantic-errors',
  '-Wno-newline-eof', '-fno-color-diagnostics', '-fdiagnostics-print-source-range-info', '-ferror-limit=8',
  '-Xclang', '-fno-diagnostics-use-presumed-location',
  '-Wl,--max-memory=' + memoryLimit, '-o', '/main.wasm'];
let toolchain;

async function createTool(factory, module, name, log) {
  let memory;
  const tool = await factory({
    thisProgram: name,
    instantiateWasm(imports, receive) {
      const instance = new WebAssembly.Instance(module, imports);
      memory = Object.values(instance.exports).find(value => value instanceof WebAssembly.Memory);
      receive(instance, module);
      return instance.exports;
    },
    print: line => log.write('stdout', encode.encode(line + '\n')),
    printErr: line => log.write('stderr', encode.encode(line + '\n')),
  });
  return {tool, memoryBytes: () => memory?.buffer.byteLength ?? null};
}

function installFiles(fs, files) {
  const directories = new Set();
  for (const [name, bytes] of files) {
    const parent = '/' + name.slice(0, Math.max(0, name.lastIndexOf('/')));
    if (!directories.has(parent)) {
      fs.mkdirTree(parent);
      directories.add(parent);
    }
    fs.writeFile('/' + name, bytes);
  }
}

function invocation(stderr, command) {
  for (const line of stderr.split('\n')) {
    const quoted = [...line.matchAll(/"([^"]*)"/g)].map(match => match[1]);
    const [program, ...args] = quoted;
    if (command === 'clang' ? args[0] === '-cc1' : /(?:^|\/)wasm-ld$/.test(program ?? '')) {
      const file = args[args.indexOf('-o') + 1];
      if (/^\/(?:tmp\/)?[\w.-]+$/.test(file)) return {args, file};
    }
  }
  throw new Error('El driver de Clang no devolvió la invocación de ' + command + '\n' + stderr);
}

async function prepare({clang, lld, sysroot, standard = 'c17'}) {
  if (standard !== 'c17' && standard !== 'c++20') throw new Error('Estándar incompatible');
  const cpp = standard === 'c++20';
  const entry = cpp ? cppEntryFile : cEntryFile;
  const entryPath = '/' + entry;
  const files = readSysroot(sysroot);
  const headers = [...files].filter(([name]) => name.startsWith('include/') || name.startsWith('lib/clang/20/include/'));
  const libraries = [...files].filter(([name]) => !name.startsWith('include/') && !name.startsWith('lib/clang/20/include/'));
  const log = boundedOutput();
  const {tool: driver} = await createTool(Clang, clang, '/bin/clang', log);
  installFiles(driver.FS, libraries);
  if (cpp) driver.FS.mkdirTree('/include/c++/v1');
  driver.FS.writeFile(entryPath, '');
  const languageFlags = cpp ? ['--driver-mode=g++', '-stdlib=libc++', '-fno-exceptions'] : [];
  const exit = driver.callMain([entryPath, '-std=' + standard, ...languageFlags, ...flags, '-###']);
  const {stderr} = log.read();
  if (exit !== 0) throw new Error('Falló el driver de Clang\n' + stderr);
  const version = stderr.match(/clang version ([\d.]+)/)?.[1];
  if (!version) throw new Error('Clang no informó su versión');
  const compile = invocation(stderr, 'clang');
  const link = invocation(stderr, 'lld');
  if (!compile.args.includes(entryPath) || !link.args.includes(compile.file)) {
    throw new Error('Invocaciones de compilación y enlace de Clang incompatibles');
  }
  let lldVersion;
  if (cpp) {
    const versionLog = boundedOutput();
    const {tool: linker} = await createTool(Lld, lld, 'wasm-ld', versionLog);
    const exitCode = linker.callMain(['--version']);
    lldVersion = versionLog.read().stdout.match(/LLD ([\d.]+)/)?.[1];
    if (exitCode !== 0 || lldVersion !== '20.1.2') throw new Error('Versión de LLD incompatible');
  }
  toolchain = {clang, lld, headers, libraries, compile, link, standard, entry, entryPath};
  return {version, ...(cpp && {lldVersion})};
}

async function compileObject(sources, unit, file, log, multiple) {
  const {tool, memoryBytes} = await createTool(Clang, toolchain.clang, '/bin/clang', log);
  installFiles(tool.FS, toolchain.headers);
  installFiles(tool.FS, sources);
  tool.FS.mkdirTree(file.slice(0, file.lastIndexOf('/')) || '/');
  const args = toolchain.compile.args.map(arg => {
    if (arg === toolchain.entryPath) return '/' + unit;
    if (arg === toolchain.entry) return unit.split('/').at(-1);
    if (arg === toolchain.compile.file) return file;
    return arg;
  });
  if (multiple) args.push('-iquote', projectDirectory);
  const exit = tool.callMain(args);
  return {exit, memoryBytes: memoryBytes(), object: exit === 0 ? tool.FS.readFile(file) : null};
}

async function build(project) {
  const {standard} = toolchain;
  if (!isCProject(project, standard)) throw new Error('Ruta, archivo o tamaño de proyecto inválido');
  const compileStarted = performance.now();
  const diagnostics = boundedOutput();
  const multiple = project.length > 1;
  const prefix = multiple ? projectDirectory.slice(1) + '/' : '';
  const sources = project.map(({path, content}) => [prefix + path, encode.encode(content)]);
  const objects = [];
  let clangMemoryBytes = 0;
  for (const {path} of project) {
    if (!path.endsWith(standard === 'c++20' ? '.cpp' : '.c')) continue;
    const file = multiple ? '/tmp/project/' + path.slice(0, -2) + '.o' : toolchain.compile.file;
    const compiled = await compileObject(sources, prefix + path, file, diagnostics, multiple);
    clangMemoryBytes = Math.max(clangMemoryBytes, compiled.memoryBytes ?? 0);
    if (!compiled.object) return {phase: 'compile', exit: compiled.exit,
      compileMs: performance.now() - compileStarted, clangMemoryBytes, diagnostic: diagnostics.read()};
    objects.push([file, compiled.object]);
  }
  const compileMs = performance.now() - compileStarted;
  self.postMessage({phase: 'linking'});
  const start = performance.now();
  const log = boundedOutput();
  const {tool, memoryBytes} = await createTool(Lld, toolchain.lld, 'wasm-ld', log);
  installFiles(tool.FS, toolchain.libraries);
  installFiles(tool.FS, objects.map(([path, bytes]) => [path.slice(1), bytes]));
  const {args, file} = toolchain.link;
  const exit = tool.callMain(args.flatMap(arg => arg === toolchain.compile.file ? objects.map(([path]) => path) : [arg]));
  const metrics = {compileMs, linkMs: performance.now() - start, clangMemoryBytes, lldMemoryBytes: memoryBytes()};
  if (exit !== 0) return {...metrics, phase: 'link', exit, diagnostic: log.read()};
  const binary = tool.FS.readFile(file);
  const bounded = capLinearMemory(binary, memoryLimit / wasmPageBytes);
  const guest = await WebAssembly.compile(bounded);
  const artifact = standard === 'c++20' ? {
    wasmSha256: Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bounded)),
      byte => byte.toString(16).padStart(2, '0')).join(''),
    imports: WebAssembly.Module.imports(guest),
  } : {};
  return {...metrics, phase: 'linked', diagnostic: diagnostics.read(), guest, ...artifact};
}

self.onmessage = async ({data}) => {
  try {
    if (data.action === 'prepare') {
      self.postMessage({phase: 'ready', ...await prepare(data)});
    } else if (data.action === 'compile' && toolchain) self.postMessage(await build(data.project));
  } catch (error) {
    self.postMessage({phase: 'infrastructure', error: error.message});
  }
};
