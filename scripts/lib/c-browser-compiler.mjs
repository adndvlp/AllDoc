import Clang from './clang.js';
import Lld from './lld.js';
import {boundedOutput, memoryLimit, readSysroot, validateSource} from './c-browser-contract.mjs';
import {capLinearMemory, wasmPageBytes} from './asm-browser-limits.mjs';

const encode = new TextEncoder();
const flags = ['--target=wasm32-unknown-wasi', '--sysroot=/', '-std=c17', '-Wall', '-Wextra', '-pedantic-errors',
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
    const parent = '/' + name.slice(0, name.lastIndexOf('/'));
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

async function prepare({clang, lld, sysroot}) {
  const files = readSysroot(sysroot);
  const headers = [...files].filter(([name]) => name.startsWith('include/') || name.startsWith('lib/clang/20/include/'));
  const libraries = [...files].filter(([name]) => !name.startsWith('include/') && !name.startsWith('lib/clang/20/include/'));
  const log = boundedOutput();
  const {tool: driver} = await createTool(Clang, clang, '/bin/clang', log);
  installFiles(driver.FS, libraries);
  driver.FS.writeFile('/main.c', '');
  const exit = driver.callMain(['/main.c', ...flags, '-###']);
  const {stderr} = log.read();
  if (exit !== 0) throw new Error('Falló el driver de Clang\n' + stderr);
  const version = stderr.match(/clang version ([\d.]+)/)?.[1];
  if (!version) throw new Error('Clang no informó su versión');
  toolchain = {clang, lld, headers, libraries, compile: invocation(stderr, 'clang'), link: invocation(stderr, 'lld')};
  return version;
}

async function compileObject(source) {
  const start = performance.now();
  const log = boundedOutput();
  const {tool, memoryBytes} = await createTool(Clang, toolchain.clang, '/bin/clang', log);
  installFiles(tool.FS, toolchain.headers);
  tool.FS.writeFile('/main.c', validateSource(source));
  const {args, file} = toolchain.compile;
  const exit = tool.callMain([...args]);
  const compileMs = performance.now() - start;
  return {exit, compileMs, clangMemoryBytes: memoryBytes(), diagnostic: log.read(),
    object: exit === 0 ? tool.FS.readFile(file) : null};
}

async function build(source) {
  const {object, ...compiled} = await compileObject(source);
  if (!object) return {...compiled, phase: 'compile'};
  self.postMessage({phase: 'linking'});
  const start = performance.now();
  const log = boundedOutput();
  const {tool, memoryBytes} = await createTool(Lld, toolchain.lld, 'wasm-ld', log);
  installFiles(tool.FS, toolchain.libraries);
  tool.FS.writeFile(toolchain.compile.file, object);
  const {args, file} = toolchain.link;
  const exit = tool.callMain([...args]);
  const metrics = {compileMs: compiled.compileMs, linkMs: performance.now() - start,
    clangMemoryBytes: compiled.clangMemoryBytes, lldMemoryBytes: memoryBytes()};
  if (exit !== 0) return {...metrics, phase: 'link', exit, diagnostic: log.read()};
  const binary = tool.FS.readFile(file);
  const bounded = capLinearMemory(binary, memoryLimit / wasmPageBytes);
  return {...metrics, phase: 'linked', diagnostic: compiled.diagnostic, guest: await WebAssembly.compile(bounded)};
}

self.onmessage = async ({data}) => {
  try {
    if (data.action === 'prepare') {
      self.postMessage({phase: 'ready', version: await prepare(data)});
    } else if (data.action === 'compile' && toolchain) self.postMessage(await build(data.source));
  } catch (error) {
    self.postMessage({phase: 'infrastructure', error: error.message});
  }
};
