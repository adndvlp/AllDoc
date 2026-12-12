import type {PracticeEditorContext, Workspace} from '../../contracts.ts';
import {goEnvironment, goFile, goPracticeExample, goSchema} from './environment.ts';

type Chapter = {notes: readonly {id: string; examples: readonly {id: string; filename: string; code: string}[]}[]};
const chapters = new Map<string, () => Promise<Chapter>>([
  ['fundamentos', () => import('../../../content/notes/go/fundamentos.ts')],
  ['texto', () => import('../../../content/notes/go/texto.ts')],
  ['arrays', () => import('../../../content/notes/go/arrays.ts')],
  ['slices', () => import('../../../content/notes/go/slices.ts')],
  ['mapas', () => import('../../../content/notes/go/mapas.ts')],
  ['punteros', () => import('../../../content/notes/go/punteros.ts')],
  ['estructuras', () => import('../../../content/notes/go/estructuras.ts')],
  ['metodos', () => import('../../../content/notes/go/metodos.ts')],
  ['interfaces', () => import('../../../content/notes/go/interfaces.ts')],
  ['errores', () => import('../../../content/notes/go/errores.ts')],
  ['genericos', () => import('../../../content/notes/go/genericos.ts')],
  ['concurrencia', () => import('../../../content/notes/go/concurrencia.ts')],
  ['canales', () => import('../../../content/notes/go/canales.ts')],
  ['tiempo-cancelacion', () => import('../../../content/notes/go/tiempo-cancelacion.ts')],
]);

export async function bootstrapGo(context: PracticeEditorContext) {
  const id = goPracticeExample(context.conceptId);
  const chapter = id && chapters.get(id.split('/')[1]);
  const notes = chapter ? (await chapter()).notes : [];
  const example = notes.find(note => note.id === context.conceptId)?.examples.find(item => item.id === id);
  if (!example || id !== context.profile.defaultExampleId || example.filename !== goFile) {
    throw new Error('Ejemplo inicial de Go no disponible');
  }
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path: goFile, languageId: 'go', content: example.code}],
    activeFile: goFile, revision: 0, environmentVersion: goEnvironment.version};
  return {workspace, environment: goEnvironment, schema: goSchema};
}
