import type {PracticeEditorContext, Workspace} from '../../contracts.ts';
import {goEnvironment, goFile, goPracticeExample, goSchema} from './environment.ts';

export async function bootstrapGo(context: PracticeEditorContext) {
  const id = goPracticeExample(context.conceptId);
  const {notes} = await import('../../../content/notes/go/fundamentos.ts');
  const example = notes.find(note => note.id === context.conceptId)?.examples.find(item => item.id === id);
  if (!example || id !== context.profile.defaultExampleId || example.filename !== goFile) {
    throw new Error('Ejemplo inicial de Go no disponible');
  }
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path: goFile, languageId: 'go', content: example.code}],
    activeFile: goFile, revision: 0, environmentVersion: goEnvironment.version};
  return {workspace, environment: goEnvironment, schema: goSchema};
}
