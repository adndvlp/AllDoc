import createBlink from 'probe:blink';
import createCpu from 'probe:cpu';
import {createEngine} from 'probe:engine';
import {armProfile, armText, gasArguments, blinkMemoryLimit} from 'probe:contract';

const kinds = ['returned', 'instruction-limit', 'cpu-error', 'setup-error'];
const resultWords = 11; // Debe coincidir con WORDS en cpu.c.
let assembler, cpu, selectedProfile, busy = false;
let networkAttempts = 0;
function denyNetwork() {
  networkAttempts++;
  throw new Error('La prueba ARM se ejecuta sin red');
}
for (const name of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'WebTransport', 'importScripts']) {
  Object.defineProperty(self, name, {value: denyNetwork, configurable: false, writable: false});
}

async function hash(bytes) {
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

function runCpu(bytes) {
  const {thumb, a64} = armProfile(selectedProfile);
  let code = 0, output = 0;
  try {
    code = cpu._malloc(bytes.length);
    output = cpu._malloc(resultWords * (a64 ? BigUint64Array.BYTES_PER_ELEMENT : Uint32Array.BYTES_PER_ELEMENT));
    if (!code || !output) throw new Error('Sin memoria para preparar la CPU');
    cpu.HEAPU8.set(bytes, code);
    cpu._arm_run(code, bytes.length, output, Number(thumb));
    if (a64) {
      const [status, errorCode, x0, psr, pc, stackWord, model, version, x19, sp, lr] =
        new BigUint64Array(cpu.HEAPU8.buffer, output, resultWords);
      return {kind: kinds[Number(status)], errorCode: Number(errorCode), nzcv: Number(psr >> 28n),
        model: Number(model), version: Number(version), x0: String(x0), x19: String(x19),
        pc: String(pc), stackWord: String(stackWord), sp: String(sp), lr: String(lr)};
    }
    const [status, errorCode, r0, cpsr, pc, stackWord, model, version, r4, sp, lr] =
      new Uint32Array(cpu.HEAPU8.buffer, output, resultWords);
    return {kind: kinds[status], errorCode, r0, nzcv: cpsr >>> 28, pc, stackWord, model, version, r4, sp, lr};
  } finally {
    if (output) cpu._free(output);
    if (code) cpu._free(code);
  }
}

self.onmessage = async ({data: {id, type, profile, blinkWasm, asElf, unicornWasm, source}}) => {
  if (busy) return;
  busy = true;
  try {
    let outcome;
    if (type === 'prepare') {
      const args = gasArguments(profile);
      selectedProfile = profile;
      const command = {path: '/as', input: '/main.s', args: () => args, versionArgs: ['--version']};
      assembler = await createEngine(createBlink, blinkWasm, new Uint8Array(asElf), undefined,
        {command, memoryLimit: blinkMemoryLimit});
      const module = await WebAssembly.compile(unicornWasm);
      cpu = await createCpu({instantiateWasm(imports, receive) {
        const instance = new WebAssembly.Instance(module, imports);
        receive(instance, module);
        return instance.exports;
      }});
      const versions = await assembler.versions();
      outcome = {gas: versions.nasm.stdout.trim(), profile};
    } else if (type === 'run' && assembler && typeof source === 'string') {
      const {bytes, result} = await assembler.assemble(source);
      const sourceSha256 = await hash(new TextEncoder().encode(source));
      if (!bytes) {
        outcome = {kind: 'assembly-error', message: result.stderr, sourceSha256,
          line: Number(/main\.s:(\d+):/.exec(result.stderr)?.[1]) || null};
      } else {
        let image;
        try {image = armText(bytes, selectedProfile);}
        catch (error) {outcome = {kind: 'load-error', message: error.message, sourceSha256};}
        if (image) {
          const imageSha256 = await hash(image);
          postMessage({id, phase: 'cpu'});
          outcome = {...runCpu(image), sourceSha256, imageSha256,
            imageHex: Array.from(image, byte => byte.toString(16).padStart(2, '0')).join('')};
        }
      }
    } else {
      throw new Error('Solicitud ARM inválida');
    }
    postMessage({id, outcome, networkAttempts, wasmBytes: assembler.peakLinearBytes() + cpu.HEAPU8.byteLength});
  } catch (error) {
    postMessage({id, error: String(error.message ?? error).slice(0, 1_000)});
  } finally {
    busy = false;
  }
};
