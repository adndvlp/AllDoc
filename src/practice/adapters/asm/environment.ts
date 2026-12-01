import type {DatasetAdapter, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';

export const asmRuntimeId = 'asm-blink-x64';
export const asmHelloConcept = 'lenguajes/asm/herramientas/primer-programa';
export const asmHelloExample = 'asm/herramientas/primer-programa/hola-asm-elf64';
export const asmFile = 'main.asm';
export const asmSourceBytes = 64 * 1024;
export const asmDataset = {id: 'asm-hello64', version: 1};
export const asmSchema: RuntimeSchema = {version: 0, entities: []};
export const asmEnvironment: EnvironmentManifest = {
  version: 'blink-2a8d116/nasm-3.00/ld-2.43.1/elf64',
  runtime: {id: asmRuntimeId, version: '2a8d1161bc1d921ee2d4132ef811a44c39f81867'},
  packages: [{name: 'NASM', version: '3.00'}, {name: 'GNU ld', version: '2.43.1'}],
};

export function createAsmDataset(): DatasetAdapter {
  return {async materialize(reference, runtimeId, signal) {
    signal.throwIfAborted();
    if (runtimeId !== asmRuntimeId || reference.id !== asmDataset.id || reference.version !== asmDataset.version) {
      throw new Error('Entorno de ASM desconocido');
    }
    return {reference, bootstrap: '', files: [], schema: asmSchema};
  }};
}

export function canUseAsmPractice(): boolean {
  return typeof globalThis.WebAssembly?.compile === 'function' && typeof Worker === 'function'
    && typeof MessageChannel === 'function' && typeof globalThis.crypto?.subtle?.digest === 'function';
}
