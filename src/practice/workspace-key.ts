import type {DatasetReference} from './contracts.ts';
import {identifier} from './guards.ts';
import {asmDataset, asmRuntimeId, asmToolKey} from './adapters/asm/environment.ts';
import {asmRecipeExampleIds} from './adapters/asm/examples.ts';
import {cDatasetForExample, cRuntimeId, cToolKey} from './adapters/c/environment.ts';
import {cppDataset, cppPracticeExampleIds, cppRuntimeId, cppToolKey} from './adapters/cpp/environment.ts';
import {csharpDatasetForExample, csharpPracticeExampleIds, csharpRuntimeId, csharpToolKey} from './adapters/csharp/environment.ts';
import {cPracticeExampleIds} from './adapters/c/examples.ts';
import {goDataset, goPracticeExampleIds, goRuntimeId, goToolKey} from './adapters/go/environment.ts';

export function encodeWorkspaceKey(toolKey: string, profileId: string, dataset: DatasetReference, example?: string): string {
  const key = [toolKey, profileId, dataset.id, dataset.version];
  if (example) key.push(example);
  return JSON.stringify(key);
}

export function isWorkspaceKey(key: unknown, toolKey: string, profileId: string, dataset: DatasetReference): key is string {
  if (!identifier(key)) return false;
  if (toolKey === cToolKey && profileId === cRuntimeId) return cPracticeExampleIds.some(example => {
    const expected = cDatasetForExample(example);
    return dataset.id === expected.id && dataset.version === expected.version && key === encodeWorkspaceKey(toolKey, profileId, dataset, example);
  });
  if (toolKey === cppToolKey && profileId === cppRuntimeId) {
    return dataset.id === cppDataset.id && dataset.version === cppDataset.version
      && cppPracticeExampleIds.some(example => key === encodeWorkspaceKey(toolKey, profileId, dataset, example));
  }
  if (toolKey === csharpToolKey && profileId === csharpRuntimeId) return csharpPracticeExampleIds.some(example => {
    const expected = csharpDatasetForExample(example);
    return dataset.id === expected.id && dataset.version === expected.version && key === encodeWorkspaceKey(toolKey, profileId, dataset, example);
  });
  if (toolKey === goToolKey && profileId === goRuntimeId) {
    return dataset.id === goDataset.id && dataset.version === goDataset.version
      && goPracticeExampleIds.some(example => key === encodeWorkspaceKey(toolKey, profileId, dataset, example));
  }
  if (key === encodeWorkspaceKey(toolKey, profileId, dataset)) return true;
  return toolKey === asmToolKey && profileId === asmRuntimeId
    && dataset.id === asmDataset.id && dataset.version === asmDataset.version
    && asmRecipeExampleIds.some(example => key === encodeWorkspaceKey(toolKey, profileId, dataset, example));
}
