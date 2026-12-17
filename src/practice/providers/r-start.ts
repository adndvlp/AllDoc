import type {PracticeEditorContext, Workspace} from '../contracts.ts';
import {courseStart} from './course-start.ts';

export async function startR(context: PracticeEditorContext) {
  const [{rCommerceSchema}, {rEnvironment}] = await Promise.all([
    import('../adapters/r/dataset.ts'), import('../adapters/r/environment.ts'),
  ]);
  const path = 'main.R';
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path, languageId: 'r', content: courseStart(context)}], activeFile: path, revision: 0,
    environmentVersion: rEnvironment.version};
  return {workspace, environment: rEnvironment, schema: rCommerceSchema};
}
