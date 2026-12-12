import type {DatasetAdapter, EnabledPracticeProfile, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';
import {goPackages, goTarget, goVersion, sourceLimit} from '../../../../scripts/lib/go-browser-contract.mjs';

declare const __GO_PRACTICE_PREVIEW__: boolean;
export const goPracticePreview = typeof __GO_PRACTICE_PREVIEW__ !== 'undefined' && __GO_PRACTICE_PREVIEW__;
export const goRuntimeId = 'go-wasip1';
export const goToolKey = 'lenguajes/go';
export const goFile = 'main.go';
export const goSourceBytes = sourceLimit;
export const goDataset = {id: 'go-main', version: 1};
export const goSchema: RuntimeSchema = {version: 0, entities: []};
export const goEnvironment: EnvironmentManifest = {version: `go${goVersion}/${goTarget}/v1`,
  runtime: {id: goRuntimeId, version: goVersion}, packages: goPackages.map(name => ({name, version: goVersion}))};

export const goPracticeExampleIds = [
  'go/fundamentos/definicion/mostrar-mensaje',
  'go/fundamentos/salida-fmt/imprimir-existencias',
] as const;
const byConcept = new Map(goPracticeExampleIds.map(id => ['lenguajes/' + id.slice(0, id.lastIndexOf('/')), id]));
export const goPracticeExample = (conceptId: string) => byConcept.get(conceptId);

export const goProfile: EnabledPracticeProfile = {
  id: goRuntimeId, runtimeId: goRuntimeId, label: 'Go', toolKey: goToolKey, languageId: 'go',
  completionId: 'go-lexical', completionDescription: `Go ${goVersion} · ${goTarget} · Sugerencias básicas`,
  defaultExampleId: goPracticeExampleIds[0], defaultDataset: goDataset,
  executionLocation: 'browser', availability: 'enabled', editorAvailability: 'enabled',
  capabilities: {multipleFiles: false, tables: false, figures: false, preview: false, network: 'none'},
};

export const canUseGoPractice = () => typeof globalThis.WebAssembly?.compile === 'function'
  && typeof Worker === 'function' && typeof MessageChannel === 'function'
  && typeof globalThis.AbortSignal?.any === 'function' && typeof globalThis.AbortSignal?.timeout === 'function'
  && typeof DecompressionStream === 'function' && typeof globalThis.crypto?.subtle?.digest === 'function';

export function createGoDataset(): DatasetAdapter {
  return {async materialize(reference, runtimeId, signal) {
    signal.throwIfAborted();
    if (runtimeId !== goRuntimeId || reference.id !== goDataset.id || reference.version !== goDataset.version) {
      throw new Error('Entorno de Go desconocido');
    }
    return {reference, bootstrap: '', files: [], schema: goSchema};
  }};
}
