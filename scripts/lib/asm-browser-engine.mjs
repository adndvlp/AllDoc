import {capLinearMemory, restrictScratch, wasmPageBytes} from './asm-browser-limits.mjs';

export const limits = {
  sourceBytes: 64 * 1024,
  outputBytes: 64 * 1024,
  scratchBytes: 8 * 1024 ** 2,
  linearMemoryBytes: 128 * 1024 ** 2,
  toolMs: 5_000,
  guestMs: 3_000,
};

const encoder = new TextEncoder();
const nextTurn = () => new Promise(resolve => setTimeout(resolve, 0));

export function captureOutput(limit = limits.outputBytes) {
  const channels = {stdout: [], stderr: []};
  let bytes = 0;
  let truncated = false;
  return {
    write(channel, byte) {
      // Emscripten entrega los bytes de la escritura desde HEAP8 (Int8Array).
      if (!Number.isInteger(byte) || byte < -128 || byte > 255) return;
      if (bytes === limit) {
        truncated = true;
        return;
      }
      channels[channel].push(byte & 0xff);
      bytes++;
    },
    result() {
      const decode = channel => new TextDecoder().decode(Uint8Array.from(channels[channel]), {stream: truncated});
      return {stdout: decode('stdout'), stderr: decode('stderr'), bytes, truncated};
    },
  };
}

export function nasmDiagnostic(stderr) {
  const match = /^\/?main\.asm:(\d+):\s*error:\s*(.+)$/im.exec(stderr);
  return match ? {file: 'main.asm', line: Number(match[1]), message: match[2].trim()} : null;
}

export function readCpuState(heap, address) {
  const data = new DataView(heap.buffer, heap.byteOffset, heap.byteLength);
  if (data.getUint32(address, true) !== 1) throw new Error('Versión de estado Blink desconocida');
  // blinkenlib CLSTRUCT v1 contiene punteros de 32 bits al estado de la CPU invitada.
  const flags = data.getUint32(data.getUint32(address + 7 * 4, true), true);
  const rax = data.getBigUint64(data.getUint32(address + 22 * 4, true), true);
  return {rax: '0x' + rax.toString(16).padStart(16, '0'), of: (flags >>> 11) & 1, cf: flags & 1};
}

async function sha256(bytes) {
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return Array.from(hash, value => value.toString(16).padStart(2, '0')).join('');
}

const nasmCommand = {path: '/nasm', input: '/main.asm', args: format => ['-f', format, '/main.asm', '-o', '/main.o']};

export async function createEngine(createBlink, wasm, assembler, linker,
  {command = nasmCommand, memoryLimit = limits.linearMemoryBytes} = {}) {
  let capture;
  let event;
  const notices = new Set();
  const started = performance.now();
  const emulator = await createBlink({
    noInitialRun: true,
    wasmBinary: capLinearMemory(wasm, memoryLimit / wasmPageBytes),
    locateFile: name => name,
    print: message => {if (notices.size < 16) notices.add(message.slice(0, 240));},
    printErr: message => {if (notices.size < 16) notices.add(message.slice(0, 240));},
    preRun: module => module.FS.init(() => null,
      byte => capture?.write('stdout', byte), byte => capture?.write('stderr', byte)),
  });
  const signal = emulator.addFunction((signal, code) => {event = {kind: 'signal', signal, code};}, 'vii');
  const exited = emulator.addFunction(code => {event = {kind: 'exit', code};}, 'vi');
  emulator.callMain([String(signal), String(exited)]);

  const fs = emulator.FS;
  fs.writeFile(command.path, assembler, {mode: 0o555});
  if (linker) fs.writeFile('/ld', linker, {mode: 0o555});
  const scratch = restrictScratch(fs, limits.scratchBytes, linker ? [command.path, '/ld'] : [command.path]);
  const initMs = performance.now() - started;
  let peakLinearBytes = emulator.HEAPU8.byteLength;

  function observeMemory() {
    peakLinearBytes = Math.max(peakLinearBytes, emulator.HEAPU8.byteLength);
    if (peakLinearBytes > memoryLimit) throw new Error('Se excedió el presupuesto de memoria lineal');
  }

  function setArgs(path, args) {
    emulator.HEAPU8.set(encoder.encode(path + '\0'), emulator._blinkenlib_get_progname_string());
    const argv = args.length ? path + ' ' + args.join(' ') : path;
    emulator.HEAPU8.set(encoder.encode(argv + '\0'), emulator._blinkenlib_get_argc_string());
    return '\n$ ' + argv + '\n';
  }

  async function run(path, args, budget, steps = 0) {
    const prompt = setArgs(path, args);
    capture = captureOutput();
    const start = performance.now();
    let state;
    event = null;
    if (steps) {
      emulator._blinkenlib_starti();
      for (let index = 0; index < steps; index++) {
        event = null;
        emulator._blinkenlib_stepi();
        if (event?.signal !== 5 || event.code !== 41) break;
      }
      if (event?.signal === 5 && event.code === 41) {
        state = readCpuState(emulator.HEAPU8, emulator._blinkenlib_get_clstruct());
        event = {kind: 'snapshot'};
      }
    } else {
      emulator._blinkenlib_run_fast();
      while (event?.signal === 5 && event.code === 40) {
        observeMemory();
        if (performance.now() - start >= budget) {
          event = {kind: 'timeout'};
          break;
        }
        await nextTurn();
        event = null;
        emulator._blinkenlib_preempt_resume();
      }
    }
    observeMemory();
    const ms = performance.now() - start;
    if (ms >= budget) event = {kind: 'timeout'};
    const output = capture.result();
    if (output.stdout.startsWith(prompt)) {
      output.stdout = output.stdout.slice(prompt.length);
      output.bytes -= prompt.length;
    }
    capture = undefined;
    return {event: event ?? {kind: 'halt'}, ...output, state, ms};
  }

  function remove(path) {
    if (fs.analyzePath(path).exists) fs.unlink(path);
  }

  function readArtifact(path) {
    const {size} = fs.stat(path);
    if (!size || size > limits.scratchBytes) throw new Error('Artefacto temporal fuera del presupuesto');
    return fs.readFile(path);
  }

  async function assemble(source, format = 'elf64') {
    const bytes = encoder.encode(source);
    if (!bytes.length || bytes.length > limits.sourceBytes) throw new Error('Tamaño de fuente inválido');
    remove('/main.o');
    fs.writeFile(command.input, bytes);
    const result = await run(command.path, command.args(format), limits.toolMs);
    return {result, bytes: result.event.kind === 'exit' && result.event.code === 0 ? readArtifact('/main.o') : null};
  }

  async function execute(source, steps = 0, onPhase = () => {}) {
    if (!linker) throw new Error('Falta GNU ld para enlazar ELF64');
    remove('/main.elf');
    onPhase('assembly');
    const {result: assembled, bytes: object} = await assemble(source);
    const sourceHash = await sha256(encoder.encode(source));
    const phases = {assembly: assembled.ms};
    if (!object) return {phase: 'assembly', ...assembled, diagnostic: nasmDiagnostic(assembled.stderr), sourceHash, phases};
    const objectHash = await sha256(object);
    onPhase('link');
    const linked = await run('/ld', ['-m', 'elf_x86_64', '--hash-size=31', '-o', '/main.elf', '/main.o'], limits.toolMs - assembled.ms);
    phases.link = linked.ms;
    if (linked.event.kind !== 'exit' || linked.event.code !== 0) return {phase: 'link', ...linked, sourceHash, objectHash, phases};
    const elf = readArtifact('/main.elf');
    if (elf[0] !== 0x7f || elf[1] !== 69 || elf[2] !== 76 || elf[3] !== 70 || elf[4] !== 2) throw new Error('El enlace no produjo ELF64');
    const elfHash = await sha256(elf);
    fs.chmod('/main.elf', 0o555);
    onPhase('execution');
    const result = await run('/main.elf', [], limits.guestMs, steps);
    phases.execution = result.ms;
    return {phase: 'execution', ...result, sourceHash, objectHash, elfHash, phases};
  }

  return {
    initMs,
    peakLinearBytes: () => peakLinearBytes,
    deniesMemoryGrowth() {
      try {emulator.wasmExports.memory.grow(memoryLimit / wasmPageBytes);}
      catch (error) {
        if (error instanceof RangeError) return true;
        throw error;
      }
      return false;
    },
    scratch,
    notices: () => [...notices],
    assemble,
    execute,
    async runElf(bytes, steps = 0) {
      remove('/direct.elf');
      fs.writeFile('/direct.elf', bytes, {mode: 0o555});
      return run('/direct.elf', [], limits.guestMs, steps);
    },
    async versions() {
      const nasm = await run(command.path, command.versionArgs ?? ['-v'], limits.toolMs);
      const ld = linker ? await run('/ld', ['--version'], limits.toolMs) : undefined;
      return {nasm, ld};
    },
  };
}
