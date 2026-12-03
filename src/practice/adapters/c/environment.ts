import type {DatasetAdapter, DatasetReference, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';
import {cFilePracticeExampleIds} from './examples.ts';
import {isCFileSeed} from '../../../../scripts/lib/c-browser-files.mjs';
import {cEntryFile} from '../../../../scripts/lib/c-browser-project.mjs';

export const cRuntimeId = 'c-browsercc';
export const cToolKey = 'lenguajes/c';
export const cFile = cEntryFile;
export const cSourceBytes = 64 * 1024;
export const cAssetPath = '/c/browsercc-0.1.1-v3/';
export const cDataset = {id: 'c-main', version: 1};
const cFileDatasets = new Map<string, string>(cFilePracticeExampleIds.map(example => ['c-vfs/' + example, example]));

export function cDatasetForExample(example?: string): DatasetReference {
  const id = 'c-vfs/' + example;
  return cFileDatasets.has(id) ? Object.freeze({id, version: cDataset.version}) : cDataset;
}

export function isCFileDataset(reference: DatasetReference) {
  return reference.version === cDataset.version && cFileDatasets.has(reference.id);
}

export function isCDataset(reference: DatasetReference) {
  return (reference.id === cDataset.id && reference.version === cDataset.version) || isCFileDataset(reference);
}
export const cSchema: RuntimeSchema = {version: 0, entities: []};
export const cEnvironment: EnvironmentManifest = {
  version: 'browsercc-0.1.1/clang-20.1.2/c17/wasm32-unknown-wasi/v1',
  runtime: {id: cRuntimeId, version: '20.1.2'}, packages: [],
};

export function createCDataset(): DatasetAdapter {
  return {async materialize(reference, runtimeId, signal) {
    signal.throwIfAborted();
    const example = cFileDatasets.get(reference.id);
    if (runtimeId !== cRuntimeId || !isCDataset(reference)) {
      throw new Error('Entorno de C desconocido');
    }
    if (!example) return {reference, bootstrap: '', files: [], schema: cSchema};
    const [{cFixtures}, {notes}] = await Promise.all([
      import('../../../content/notes/c/fixtures.ts'), import('../../../content/notes/c/archivos.ts'),
    ]);
    signal.throwIfAborted();
    const recipe = notes.flatMap<{id: string; inputFiles?: readonly string[]}>(note => note.examples)
      .find(item => item.id === example);
    if (!recipe) throw new Error('Receta de archivos no disponible');
    const files = recipe.inputFiles?.map(path => {
      const original = cFixtures[path];
      if (original === undefined) throw new Error('Dato de práctica no disponible: ' + path);
      return {path, bytes: typeof original === 'string' ? new TextEncoder().encode(original) : Uint8Array.from(original)};
    }) ?? [];
    if (!isCFileSeed(files)) throw new Error('Datos de C inválidos');
    return {reference, bootstrap: '', files, schema: cSchema};
  }};
}

export function canUseCPractice(): boolean {
  return typeof globalThis.WebAssembly?.compile === 'function' && typeof Worker === 'function' && typeof MessageChannel === 'function'
    && typeof globalThis.crypto?.subtle?.digest === 'function' && typeof DecompressionStream === 'function';
}
