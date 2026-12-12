import {goPackages, limitGoMemory, readSysroot, sourceLimit, stages} from './go-browser-contract.mjs';
import {runGoWasi} from './go-browser-wasi.mjs';

const encoder = new TextEncoder();

function run({stage, module, source, library, object, offset, prefix, execution}) {
  if (stage === 'warmup') return {ready: true};
  if (stage === 'execute') {
    const guest = new WebAssembly.Module(limitGoMemory(object, stages.execute.pages));
    return runGoWasi(guest, {args: ['main.wasm'], stage, execution});
  }
  if (stage === 'link') {
    const files = readSysroot(library);
    files.set('main.a', object);
    return runGoWasi(module, {args: ['link', '-s', '-w', '-linkmode=internal', '-importcfg', 'lib/importcfg', '-o', 'main.wasm', 'main.a'],
      files, output: 'main.wasm', stage});
  }
  if (typeof source !== 'string') throw new Error('Falta el código Go');
  const encoded = encoder.encode(source);
  if (encoded.length > sourceLimit + (stage === 'analyze' ? 32 : 0)) throw new Error('main.go supera 64 KiB');
  const files = stage === 'compile' || stage === 'analyze' ? readSysroot(library) : new Map();
  files.set('main.go', encoded);
  if (stage === 'check') return runGoWasi(module, {args: ['checker', ...goPackages], files, stage});
  if (stage === 'analyze') return runGoWasi(module, {args: ['analyzer', String(offset), prefix, ...goPackages], files, stage});
  if (stage !== 'compile') throw new Error('Etapa Go desconocida');
  return runGoWasi(module, {args: ['compile', '-p', 'main', '-complete', '-pack', '-importcfg', 'lib/importcfg', '-o', 'main.a', 'main.go'],
    files, output: 'main.a', stage});
}

self.onmessage = ({data}) => {
  try {
    const result = run(data);
    self.postMessage(result, result.artifact ? [result.artifact.buffer] : []);
  } catch (error) {
    self.postMessage({infrastructure: error instanceof Error ? error.message : String(error)});
  }
};
