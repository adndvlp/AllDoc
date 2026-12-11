import type {DatasetAdapter, EnabledPracticeProfile, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';
import {cppEntryFile} from '../../../../scripts/lib/c-browser-project.mjs';

declare const __CPP_PRACTICE_PREVIEW__: boolean;
declare const __CPP_VERIFIED_RECIPES__: readonly string[];
export const cppPracticePreview = typeof __CPP_PRACTICE_PREVIEW__ !== 'undefined' && __CPP_PRACTICE_PREVIEW__;
export const cppRuntimeId = 'cpp-browsercc';
export const cppToolKey = 'lenguajes/cpp';
export const cppAssetPath = '/cpp/browsercc-0.1.1-v1/';
export const cppFile = cppEntryFile;
export const cppDataset = {id: 'cpp-main', version: 1};
export const cppSchema: RuntimeSchema = {version: 0, entities: []};
export const cppEnvironment: EnvironmentManifest = {
  version: 'browsercc-0.1.1/clang-20.1.2/cpp20/wasm32-unknown-wasi/v1',
  runtime: {id: cppRuntimeId, version: '20.1.2'}, packages: [],
};
export const cppPracticeExampleIds = [
  'cpp/introduccion/definicion/comprobar-definicion',
  'cpp/introduccion/argumentos-main/comprobar-argumentos-main',
  'cpp/entrada-salida/cin/comprobar-cin',
  'cpp/funciones/referencias/modificar-valor',
  ...(typeof __CPP_VERIFIED_RECIPES__ === 'undefined' ? [] : __CPP_VERIFIED_RECIPES__),
] as const;
const idsByConcept = new Map(cppPracticeExampleIds.map(id => ['lenguajes/' + id.slice(0, id.lastIndexOf('/')), id]));
export const cppPracticeExample = (conceptId: string) => idsByConcept.get(conceptId);

export const cppProfile: EnabledPracticeProfile = {
  id: cppRuntimeId, runtimeId: cppRuntimeId, label: 'C++', languageId: 'cpp', toolKey: cppToolKey,
  completionId: 'cpp20-lexical', completionDescription: 'Clang y LLD 20.1.2 · C++20 · WASI · Sugerencias básicas',
  defaultExampleId: cppPracticeExampleIds[0], defaultDataset: cppDataset,
  executionLocation: 'browser', availability: 'enabled', editorAvailability: 'enabled',
  capabilities: {multipleFiles: false, tables: false, figures: false, preview: false, network: 'none'},
};

export function createCppDataset(): DatasetAdapter {
  return {async materialize(reference, runtimeId, signal) {
    signal.throwIfAborted();
    if (runtimeId !== cppRuntimeId || reference.id !== cppDataset.id || reference.version !== cppDataset.version) {
      throw new Error('Entorno de C++ desconocido');
    }
    return {reference, bootstrap: '', files: [], schema: cppSchema};
  }};
}
