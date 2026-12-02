import type {DatasetReference} from './contracts.ts';
import {asmDataset, asmRuntimeId, asmToolKey} from './adapters/asm/environment.ts';
import {asmRecipeExampleIds} from './adapters/asm/examples.ts';

export function encodeWorkspaceKey(toolKey: string, profileId: string, dataset: DatasetReference, example?: string): string {
  const key = [toolKey, profileId, dataset.id, dataset.version];
  if (example) key.push(example);
  return JSON.stringify(key);
}

export function isWorkspaceKey(key: unknown, toolKey: string, profileId: string, dataset: DatasetReference): key is string {
  if (key === encodeWorkspaceKey(toolKey, profileId, dataset)) return true;
  return toolKey === asmToolKey && profileId === asmRuntimeId
    && dataset.id === asmDataset.id && dataset.version === asmDataset.version
    && asmRecipeExampleIds.some(example => key === encodeWorkspaceKey(toolKey, profileId, dataset, example));
}
