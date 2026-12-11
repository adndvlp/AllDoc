import type {PracticeEditorContext, Workspace} from '../../contracts.ts';
import {csharpEnvironment, csharpFile, csharpPracticeExample, csharpSchemaForDataset} from './environment.ts';
import {readCsharpInput} from './input.ts';
import {loadCsharpExample} from './catalog.ts';

export async function bootstrapCsharp(context: PracticeEditorContext) {
  const id = csharpPracticeExample(context.conceptId);
  if (!id || id !== context.profile.defaultExampleId) throw new Error('Ejemplo de C# incompatible');
  const example = await loadCsharpExample(id);
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path: csharpFile, languageId: 'csharp', content: example.code}],
    activeFile: csharpFile, revision: 0, environmentVersion: csharpEnvironment.version,
    ...(example.stdin !== undefined || example.args !== undefined ? {input: readCsharpInput({stdin: example.stdin, args: example.args})} : {})};
  return {workspace, environment: csharpEnvironment, schema: csharpSchemaForDataset(workspace.dataset)};
}
