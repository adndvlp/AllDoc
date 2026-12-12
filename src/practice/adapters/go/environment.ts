import type {DatasetAdapter, DatasetReference, EnabledPracticeProfile, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';
import {goPackages, goTarget, goVersion, sourceLimit} from '../../../../scripts/lib/go-browser-contract.mjs';
import {goB6Recipe} from '../../../../scripts/lib/go-b6-recipes.mjs';
import {isCFileSeed} from '../../../../scripts/lib/c-browser-files.mjs';

declare const __GO_PRACTICE_PREVIEW__: boolean;
declare const __GO_VERIFIED_RECIPES__: readonly string[];
export const goPracticePreview = typeof __GO_PRACTICE_PREVIEW__ !== 'undefined' && __GO_PRACTICE_PREVIEW__;
export const goRuntimeId = 'go-wasip1';
export const goToolKey = 'lenguajes/go';
export const goFile = 'main.go';
export const goSourceBytes = sourceLimit;
export const goDataset = {id: 'go-main', version: 1};
export const goSchema: RuntimeSchema = {version: 0, entities: []};
export const goEnvironment: EnvironmentManifest = {version: `go${goVersion}/${goTarget}/v2`,
  runtime: {id: goRuntimeId, version: goVersion}, packages: goPackages.map(name => ({name, version: goVersion}))};

const core = [
  'go/fundamentos/definicion/mostrar-mensaje',
  'go/fundamentos/salida-fmt/imprimir-existencias',
] as const;
const byConcept = new Map<string, string>();
const supportedGroup = /^go\/(?:texto|arrays|slices|mapas|punteros|estructuras|metodos|interfaces|errores|genericos|concurrencia|canales|tiempo-cancelacion)\/[a-z0-9-]+\/[a-z0-9-]+$/;
const admitted = typeof __GO_VERIFIED_RECIPES__ === 'undefined' ? [] : __GO_VERIFIED_RECIPES__
  .filter(id => goB6Recipe(id) || supportedGroup.test(id) && !id.startsWith('go/concurrencia/race/'));
for (const id of [...core, ...admitted]) {
  const concept = 'lenguajes/' + id.slice(0, id.lastIndexOf('/'));
  if (!byConcept.has(concept)) byConcept.set(concept, id);
}
export const goPracticeExampleIds = Array.from(byConcept.values());
export const goPracticeExample = (conceptId: string) => byConcept.get(conceptId);
const vfsPrefix = 'go-vfs/';

export function goDatasetForExample(example: string): DatasetReference {
  return goB6Recipe(example)?.files === undefined ? goDataset
    : Object.freeze({id: vfsPrefix + example, version: goDataset.version});
}

export function isGoFileDataset(reference: DatasetReference) {
  return reference.version === goDataset.version && reference.id.startsWith(vfsPrefix)
    && goB6Recipe(reference.id.slice(vfsPrefix.length))?.files !== undefined;
}

export const goProfile: EnabledPracticeProfile = {
  id: goRuntimeId, runtimeId: goRuntimeId, label: 'Go', toolKey: goToolKey, languageId: 'go',
  completionId: 'go-types', completionDescription: `Go ${goVersion} · ${goTarget} · Sugerencias de Go`,
  busyCompletionDescription: 'Análisis de Go pausado durante la ejecución',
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
    const files = isGoFileDataset(reference) ? goB6Recipe(reference.id.slice(vfsPrefix.length))!.files : undefined;
    if (runtimeId !== goRuntimeId || reference.version !== goDataset.version || (files === undefined && reference.id !== goDataset.id)) {
      throw new Error('Entorno de Go desconocido');
    }
    if (!files?.length) return {reference, bootstrap: '', files: [], schema: goSchema};
    const {goFixtures} = await import('../../../content/notes/go/fixtures.ts');
    signal.throwIfAborted();
    const seeds = files.map(path => {
      const data = goFixtures[path];
      if (data === undefined) throw new Error('Falta el archivo de Go ' + path);
      return {path, bytes: typeof data === 'string' ? new TextEncoder().encode(data) : Uint8Array.from(data)};
    });
    if (!isCFileSeed(seeds)) throw new Error('Archivos de Go inválidos');
    return {reference, bootstrap: '', files: seeds, schema: goSchema};
  }};
}
