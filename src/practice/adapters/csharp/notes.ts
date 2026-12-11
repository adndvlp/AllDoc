import type {PracticeEditorContext, Workspace} from '../../contracts.ts';
import {csharpEnvironment, csharpFile, csharpPracticeExample, csharpSchema} from './environment.ts';
import {readCsharpInput} from './input.ts';

export async function bootstrapCsharp(context: PracticeEditorContext) {
  const id = csharpPracticeExample(context.conceptId);
  if (!id || id !== context.profile.defaultExampleId) throw new Error('Ejemplo de C# incompatible');
  const {notes} = id.startsWith('csharp/fundamentos/')
    ? await import('../../../content/notes/csharp/fundamentos.ts') : await import('../../../content/notes/csharp/operadores.ts');
  const example = notes.find(note => note.id === context.conceptId)?.examples.find(item => item.id === id);
  if (!example || example.filename !== csharpFile || example.targetFramework !== 'net10.0' || 'inputFiles' in example) {
    throw new Error('Receta de C# incompatible');
  }
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path: csharpFile, languageId: 'csharp', content: example.code}],
    activeFile: csharpFile, revision: 0, environmentVersion: csharpEnvironment.version,
    ...('stdin' in example || 'args' in example ? {input: readCsharpInput({stdin: 'stdin' in example ? example.stdin : '',
      args: 'args' in example ? example.args : []})} : {})};
  return {workspace, environment: csharpEnvironment, schema: csharpSchema};
}
