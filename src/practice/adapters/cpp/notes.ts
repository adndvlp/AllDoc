import type {PracticeEditorContext, Workspace} from '../../contracts.ts';
import {cppEnvironment, cppFile, cppPracticeExample, cppSchema} from './environment.ts';

const groups = {
  introduccion: () => import('../../../content/notes/cpp/introduccion.ts'),
  'entrada-salida': () => import('../../../content/notes/cpp/entrada-salida.ts'),
  funciones: () => import('../../../content/notes/cpp/funciones.ts'),
  'tipos-compuestos': () => import('../../../content/notes/cpp/tipos-compuestos.ts'),
  cadenas: () => import('../../../content/notes/cpp/cadenas.ts'),
  'colecciones-basicas': () => import('../../../content/notes/cpp/colecciones-basicas.ts'),
  punteros: () => import('../../../content/notes/cpp/punteros.ts'),
  memoria: () => import('../../../content/notes/cpp/memoria.ts'),
  clases: () => import('../../../content/notes/cpp/clases.ts'),
  'copia-movimiento': () => import('../../../content/notes/cpp/copia-movimiento.ts'),
  archivos: () => import('../../../content/notes/cpp/archivos.ts'),
  preprocesador: () => import('../../../content/notes/cpp/preprocesador.ts'),
  herencia: () => import('../../../content/notes/cpp/herencia.ts'),
  polimorfismo: () => import('../../../content/notes/cpp/polimorfismo.ts'),
  'sobrecarga-operadores': () => import('../../../content/notes/cpp/sobrecarga-operadores.ts'),
  plantillas: () => import('../../../content/notes/cpp/plantillas.ts'),
  contenedores: () => import('../../../content/notes/cpp/contenedores.ts'),
  iteradores: () => import('../../../content/notes/cpp/iteradores.ts'),
  callables: () => import('../../../content/notes/cpp/callables.ts'),
  'algoritmos-stl': () => import('../../../content/notes/cpp/algoritmos-stl.ts'),
  utilidades: () => import('../../../content/notes/cpp/utilidades.ts'),
};

type Example = {
  id: string; code: string; filename: string; profile: string; resultKind: string;
  stdin?: string; args?: readonly string[]; sourceFiles?: readonly unknown[]; inputFiles?: readonly string[]; expectedFiles?: object;
};

export async function bootstrapCpp(context: PracticeEditorContext) {
  const id = cppPracticeExample(context.conceptId);
  const group = id?.split('/')[1] as keyof typeof groups | undefined;
  const load = group && groups[group];
  if (!load) throw new Error('Ejemplo inicial de C++ no disponible');
  const {notes} = await load();
  const examples: readonly Example[] | undefined = notes.find(note => note.id === context.conceptId)?.examples;
  const example = examples?.find(item => item.id === id && item.id === context.profile.defaultExampleId);
  if (!example || example.filename !== cppFile || example.profile !== 'cpp20-hosted' || example.resultKind !== 'salida'
    || example.sourceFiles || example.inputFiles || example.expectedFiles) throw new Error('Receta de C++ incompatible');
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path: cppFile, languageId: 'cpp', content: example.code}],
    activeFile: cppFile, revision: 0, environmentVersion: cppEnvironment.version,
    input: {stdin: example.stdin ?? '', args: example.args ?? []}};
  return {workspace, environment: cppEnvironment, schema: cppSchema};
}
