import type {DatasetAdapter, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';

export const cRuntimeId = 'c-browsercc';
export const cToolKey = 'lenguajes/c';
export const cFile = 'main.c';
export const cSourceBytes = 64 * 1024;
export const cAssetPath = '/c/browsercc-0.1.1-v1/';
export const cDataset = {id: 'c-main', version: 1};
export const cSchema: RuntimeSchema = {version: 0, entities: []};
export const cEnvironment: EnvironmentManifest = {
  version: 'browsercc-0.1.1/clang-20.1.2/c17/wasm32-unknown-wasi/v1',
  runtime: {id: cRuntimeId, version: '20.1.2'}, packages: [],
};

export function createCDataset(): DatasetAdapter {
  return {async materialize(reference, runtimeId, signal) {
    signal.throwIfAborted();
    if (runtimeId !== cRuntimeId || reference.id !== cDataset.id || reference.version !== cDataset.version) {
      throw new Error('Entorno de C desconocido');
    }
    return {reference, bootstrap: '', files: [], schema: cSchema};
  }};
}

export function canUseCPractice(): boolean {
  return typeof globalThis.WebAssembly?.compile === 'function' && typeof Worker === 'function' && typeof MessageChannel === 'function'
    && typeof globalThis.crypto?.subtle?.digest === 'function' && typeof DecompressionStream === 'function';
}
