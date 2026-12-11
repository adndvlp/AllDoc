import type {DatasetAdapter, DatasetReference, EnabledPracticeProfile, EnvironmentManifest, RuntimeSchema} from '../../contracts.ts';
import {csharpBlockB} from './block-b.ts';
import {csharpBlockC} from './block-c.ts';
import {csharpTaskSchema} from './task-seed.ts';

declare const __CSHARP_PRACTICE_PREVIEW__: boolean;
declare const __CSHARP_VERIFIED_RECIPES__: readonly string[];
declare const __CSHARP_SEMANTIC_COMPLETION__: boolean;
export const csharpPracticePreview = typeof __CSHARP_PRACTICE_PREVIEW__ !== 'undefined' && __CSHARP_PRACTICE_PREVIEW__;
export const csharpCompletionVerified = csharpPracticePreview && typeof __CSHARP_SEMANTIC_COMPLETION__ !== 'undefined'
  && __CSHARP_SEMANTIC_COMPLETION__;
export const csharpRuntimeId = 'csharp-wasm';
export const csharpToolKey = 'lenguajes/csharp';
export const csharpFile = 'Program.cs';
export const csharpSourceBytes = 64 * 1024;
export const csharpDataset = {id: 'csharp-program', version: 1};
const taskDataset = {id: 'csharp-task-seed', version: 1};
export const csharpSchema: RuntimeSchema = {version: 0, entities: []};
export const csharpEnvironment: EnvironmentManifest = {version: 'roslyn-5.0.0/net10.0.16/csharp14/browser-wasm/v3',
  runtime: {id: csharpRuntimeId, version: '10.0.16'}, packages: [{name: 'Microsoft.CodeAnalysis.CSharp', version: '5.0.0'}]};

export const csharpPracticeExampleIds = [
  'csharp/fundamentos/definicion/saludar-consola',
  'csharp/fundamentos/entrada-consola/leer-nombre',
  'csharp/fundamentos/errores/error-cs0029',
  'csharp/operadores/division-y-resto/comparar-cocientes',
  ...[...csharpBlockB, ...csharpBlockC].flatMap(({id}) => typeof __CSHARP_VERIFIED_RECIPES__ !== 'undefined'
    && __CSHARP_VERIFIED_RECIPES__.includes(id) ? [id] : []),
] as const;
const byConcept = new Map(csharpPracticeExampleIds.map(id => ['lenguajes/' + id.slice(0, id.lastIndexOf('/')), id]));
export const csharpPracticeExample = (conceptId: string) => byConcept.get(conceptId);
export const csharpDatasetForExample = (id: string) => csharpBlockC.some(recipe =>
  recipe.id === id && 'taskSeed' in recipe && recipe.taskSeed) ? taskDataset : csharpDataset;

export function csharpSchemaForDataset(reference: DatasetReference): RuntimeSchema {
  if (reference.id === taskDataset.id && reference.version === taskDataset.version) return csharpTaskSchema;
  if (reference.id === csharpDataset.id && reference.version === csharpDataset.version) return csharpSchema;
  throw new Error('Entorno de C# desconocido');
}

export const csharpProfile: EnabledPracticeProfile = {
  id: csharpRuntimeId, runtimeId: csharpRuntimeId, label: 'C#', toolKey: csharpToolKey, languageId: 'csharp',
  completionId: csharpCompletionVerified ? 'csharp-roslyn' : 'csharp-lexical',
  completionDescription: 'C# 14 · Roslyn 5.0.0 · .NET 10.0.16 · '
    + (csharpCompletionVerified ? 'Sugerencias semánticas verificadas' : 'Sugerencias básicas'),
  defaultExampleId: csharpPracticeExampleIds[0], defaultDataset: csharpDataset,
  executionLocation: 'browser', availability: 'enabled', editorAvailability: 'enabled',
  capabilities: {multipleFiles: false, tables: false, figures: false, preview: false, network: 'none'},
};

export function createCsharpDataset(): DatasetAdapter {
  return {async materialize(reference, runtimeId, signal) {
    signal.throwIfAborted();
    if (runtimeId !== csharpRuntimeId) throw new Error('Entorno de C# desconocido');
    return {reference, bootstrap: '', files: [], schema: csharpSchemaForDataset(reference)};
  }};
}
