import type {DatasetAdapter, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';

export const rustDataset = {id: 'rust-main', version: 1};
export const rustSchema: RuntimeSchema = {version: 0, entities: []};
export const rustFile = 'main.rs';
export const rustSourceBytes = 64 * 1024;
export const rustRuntimeId = 'rust-wasip1';
export const rustAssetPath = '/rust/artifacts-test-7/';
export const rustEnvironment: EnvironmentManifest = {
  version: 'rustc-1.96.0-dev/artifacts-test-7/wasm32-wasip1/2024',
  runtime: {id: rustRuntimeId, version: '1.96.0-dev'},
  packages: [],
};

export function createRustDataset(): DatasetAdapter {
  return {async materialize(reference, runtimeId, signal) {
    signal.throwIfAborted();
    if (runtimeId !== rustRuntimeId || reference.id !== rustDataset.id || reference.version !== rustDataset.version) {
      throw new Error('Entorno de Rust desconocido');
    }
    return {reference, bootstrap: '', files: [], schema: rustSchema};
  }};
}
