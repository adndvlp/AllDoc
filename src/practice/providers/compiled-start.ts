import type {PracticeEditorContext, Workspace} from '../contracts.ts';
import {asmPracticeExample} from '../adapters/asm/examples.ts';
import {asmArmFile, asmArmPreviewExercise, asmArmSchema, asmArmTargets} from '../adapters/asm-arm/environment.ts';
import {cEnvironment, cFile, cSchema, isCFileDataset} from '../adapters/c/environment.ts';
import {cPracticeExample, isCProjectExample} from '../adapters/c/examples.ts';
import {loadCExample} from '../adapters/c/notes.ts';
import {isCProject} from '../../../scripts/lib/c-browser-project.mjs';

const asmNotes = [
  ['herramientas', () => import('../../content/notes/asm/herramientas.ts')],
  ['entrada-salida', () => import('../../content/notes/asm/entrada-salida.ts')],
  ['modulos', () => import('../../content/notes/asm/modulos.ts')],
  ['simd', () => import('../../content/notes/asm/simd.ts')],
  ['ejercicios', () => import('../../content/notes/asm/ejercicios.ts')],
] as const;

export async function startC(context: PracticeEditorContext) {
  const id = cPracticeExample(context.conceptId);
  const example = await loadCExample(id);
  if (!example || example.filename !== cFile
    || ((example.inputFiles || example.expectedFiles) && !isCFileDataset(context.profile.defaultDataset))) {
    throw new Error('Ejemplo inicial de C no disponible');
  }
  const {stdin, args} = example;
  const auxiliary = example.sourceFiles ?? [];
  const files = [{path: cFile, languageId: 'c', content: example.code},
    ...auxiliary.map(({path, code}) => ({path, languageId: 'c', content: code}))];
  if (Boolean(auxiliary.length) !== isCProjectExample(id)
    || auxiliary.some(file => file.language !== 'c') || !isCProject(files)) {
    throw new Error('Proyecto inicial de C no disponible');
  }
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files,
    activeFile: cFile, revision: 0, environmentVersion: cEnvironment.version,
    ...((stdin !== undefined || args !== undefined) && {input: {
      ...(stdin !== undefined && {stdin}), ...(args !== undefined && {args}),
    }})};
  return {workspace, environment: cEnvironment, schema: cSchema};
}

export async function startArm(context: PracticeEditorContext) {
  const exercise = asmArmPreviewExercise(context.conceptId);
  if (exercise?.profile.id !== context.profile.id) throw new Error('Ejemplo inicial de ASM ARM no disponible');
  const {environment, language} = asmArmTargets[exercise.target];
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path: asmArmFile, languageId: language, content: exercise.example.code}],
    activeFile: asmArmFile, revision: 0, environmentVersion: environment.version};
  return {workspace, environment, schema: asmArmSchema};
}

export async function startAsm(context: PracticeEditorContext) {
  const id = asmPracticeExample(context.conceptId);
  const group = id?.split('/')[1];
  const load = asmNotes.find(entry => entry[0] === group)?.[1];
  if (!load) throw new Error('Ejemplo inicial de ASM no disponible');
  const [{asmEnvironment, asmFile, asmSchema}, {notes}] = await Promise.all([
    import('../adapters/asm/environment.ts'), load(),
  ]);
  const example = notes.find(note => note.id === context.conceptId)?.examples.find(item => item.id === id);
  if (!example || example.external || example.filename !== asmFile) throw new Error('Ejemplo inicial de ASM no disponible');
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path: asmFile, languageId: 'nasm', content: example.code}],
    activeFile: asmFile, revision: 0, environmentVersion: asmEnvironment.version};
  return {workspace, environment: asmEnvironment, schema: asmSchema};
}

export async function startRust(context: PracticeEditorContext) {
  const [{rustEnvironment, rustFile, rustSchema}, {notes}] = await Promise.all([
    import('../adapters/rust/environment.ts'), import('../../content/notes/rust/hola-mundo.ts'),
  ]);
  const example = notes.flatMap<{id: string; code: string}>(note => note.examples).find(item => item.id === context.profile.defaultExampleId);
  if (!example) throw new Error('Ejemplo inicial de Rust no disponible');
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path: rustFile, languageId: 'rust', content: example.code}],
    activeFile: rustFile, revision: 0, environmentVersion: rustEnvironment.version};
  return {workspace, environment: rustEnvironment, schema: rustSchema};
}
