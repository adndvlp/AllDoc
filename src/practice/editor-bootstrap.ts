import type {PracticeEditorContext, RuntimeSchema, Workspace} from './contracts.ts';
import {productsDataset} from './datasets/rows/products.ts';
import {getDatasetManifest, loadPracticeDataset} from './datasets/index.ts';
import {pandasExampleCode} from './datasets/materialize.ts';
import {pandasCommerceManifest, pandasCommerceSchema} from './datasets/pandas-commerce.ts';
import {jsonOrdersManifest, jsonOrdersSchema} from './datasets/json-orders.ts';
import {numpySalesManifest, numpySalesSchema} from './datasets/numpy-sales.ts';
import {scipyBusinessManifest, scipyBusinessSchema} from './datasets/scipy-business.ts';
import {matplotlibSalesManifest, matplotlibSalesSchema} from './datasets/matplotlib-sales.ts';
import {seabornBranchesManifest, seabornBranchesSchema} from './datasets/seaborn-branches.ts';
import {sqlalchemySalesManifest, sqlalchemySalesSchema} from './datasets/sqlalchemy-sales.ts';
import {sqlite3ShopManifest, sqlite3ShopSchema} from './datasets/sqlite3-shop.ts';
import {openpyxlSalesManifest, openpyxlSalesSchema} from './datasets/openpyxl-sales.ts';
import {requestsOrdersManifest, requestsOrdersSchema} from './datasets/requests-orders.ts';
import {httpxOrdersManifest, httpxOrdersSchema} from './datasets/httpx-orders.ts';
import {sqliteEnvironment} from './adapters/sqlite/environment.ts';
import {asmPracticeExample} from './adapters/asm/examples.ts';
import {asmArmFile, asmArmPreviewExercise, asmArmSchema, asmArmTargets, isAsmArmLanguage} from './adapters/asm-arm/environment.ts';
import {cEnvironment, cFile, cSchema, isCFileDataset} from './adapters/c/environment.ts';
import {cPracticeExample, isCProjectExample} from './adapters/c/examples.ts';
import {isCProject} from '../../scripts/lib/c-browser-project.mjs';

const cNotes = [
  ['introduccion', () => import('../content/notes/c/introduccion.ts')],
  ['tipos-datos', () => import('../content/notes/c/tipos-datos.ts')],
  ['variables-constantes', () => import('../content/notes/c/variables-constantes.ts')],
  ['operadores', () => import('../content/notes/c/operadores.ts')],
  ['salida-estandar', () => import('../content/notes/c/salida-estandar.ts')],
  ['control-flujo', () => import('../content/notes/c/control-flujo.ts')],
  ['funciones', () => import('../content/notes/c/funciones.ts')],
  ['punteros', () => import('../content/notes/c/punteros.ts')],
  ['arrays', () => import('../content/notes/c/arrays.ts')],
  ['cadenas', () => import('../content/notes/c/cadenas.ts')],
  ['entrada-estandar', () => import('../content/notes/c/entrada-estandar.ts')],
  ['tipos-agregados', () => import('../content/notes/c/tipos-agregados.ts')],
  ['memoria-dinamica', () => import('../content/notes/c/memoria-dinamica.ts')],
  ['biblioteca-estandar', () => import('../content/notes/c/biblioteca-estandar.ts')],
  ['archivos', () => import('../content/notes/c/archivos.ts')],
  ['preprocesador', () => import('../content/notes/c/preprocesador.ts')],
  ['compilacion-proyectos', () => import('../content/notes/c/compilacion-proyectos.ts')],
  ['depuracion', () => import('../content/notes/c/depuracion.ts')],
] as const;

const asmNotes = [
  ['herramientas', () => import('../content/notes/asm/herramientas.ts')],
  ['entrada-salida', () => import('../content/notes/asm/entrada-salida.ts')],
  ['modulos', () => import('../content/notes/asm/modulos.ts')],
  ['simd', () => import('../content/notes/asm/simd.ts')],
  ['ejercicios', () => import('../content/notes/asm/ejercicios.ts')],
] as const;

const courseExamples = new Map([
  [jsonOrdersManifest, {schema: jsonOrdersSchema, load: () => import('../content/notes/json/deserializacion.ts')}],
  [requestsOrdersManifest, {schema: requestsOrdersSchema, load: () => import('../content/notes/requests/http-y-apis.ts')}],
  [httpxOrdersManifest, {schema: httpxOrdersSchema, load: () => import('../content/notes/httpx/fundamentos-http.ts')}],
  [numpySalesManifest, {schema: numpySalesSchema, load: () => import('../content/notes/numpy/ndarray-y-fundamentos.ts')}],
  [scipyBusinessManifest, {schema: scipyBusinessSchema, load: () => import('../content/notes/scipy/entorno.ts')}],
  [matplotlibSalesManifest, {schema: matplotlibSalesSchema, load: () => import('../content/notes/matplotlib/fundamentos.ts')}],
  [seabornBranchesManifest, {schema: seabornBranchesSchema, load: () => import('../content/notes/seaborn/introduccion.ts')}],
  [sqlalchemySalesManifest, {schema: sqlalchemySalesSchema, load: () => import('../content/notes/sqlalchemy/sqlalchemy-arquitectura.ts')}],
  [sqlite3ShopManifest, {schema: sqlite3ShopSchema, load: () => import('../content/notes/sqlite3/conexion-a-sqlite.ts')}],
  [openpyxlSalesManifest, {schema: openpyxlSalesSchema, load: () => import('../content/notes/openpyxl/workbook.ts')}],
]);

/** Solo se importa al abrir práctica. No crea ni simula un motor. */
export async function editorBootstrap(context: PracticeEditorContext) {
  if (context.profile.languageId === 'c') {
    const id = cPracticeExample(context.conceptId);
    const load = cNotes.find(([group]) => group === id?.split('/')[1])?.[1];
    const notes = load ? (await load()).notes : [];
    const example: {filename: string; code: string; stdin?: string; args?: readonly string[];
      inputFiles?: readonly string[]; expectedFiles?: object;
      sourceFiles?: readonly {path: string; language: string; code: string}[]} | undefined =
      notes.find(note => note.id === context.conceptId)?.examples.find(item => item.id === id);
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
  if (isAsmArmLanguage(context.profile.languageId)) {
    const exercise = asmArmPreviewExercise(context.conceptId);
    if (exercise?.profile.id !== context.profile.id) throw new Error('Ejemplo inicial de ASM ARM no disponible');
    const {environment, language} = asmArmTargets[exercise.target];
    const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
      dataset: context.profile.defaultDataset, files: [{path: asmArmFile, languageId: language, content: exercise.example.code}],
      activeFile: asmArmFile, revision: 0, environmentVersion: environment.version};
    return {workspace, environment, schema: asmArmSchema};
  }
  if (context.profile.languageId === 'nasm') {
    const id = asmPracticeExample(context.conceptId);
    const group = id?.split('/')[1];
    const load = asmNotes.find(entry => entry[0] === group)?.[1];
    if (!load) throw new Error('Ejemplo inicial de ASM no disponible');
    const [{asmEnvironment, asmFile, asmSchema}, {notes}] = await Promise.all([
      import('./adapters/asm/environment.ts'), load(),
    ]);
    const example = notes.find(note => note.id === context.conceptId)?.examples.find(item => item.id === id);
    if (!example || example.external || example.filename !== asmFile) throw new Error('Ejemplo inicial de ASM no disponible');
    const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
      dataset: context.profile.defaultDataset, files: [{path: asmFile, languageId: 'nasm', content: example.code}],
      activeFile: asmFile, revision: 0, environmentVersion: asmEnvironment.version};
    return {workspace, environment: asmEnvironment, schema: asmSchema};
  }
  if (context.profile.languageId === 'rust') {
    const [{rustEnvironment, rustFile, rustSchema}, {notes}] = await Promise.all([
      import('./adapters/rust/environment.ts'), import('../content/notes/rust/hola-mundo.ts'),
    ]);
    const example = notes.flatMap<{id: string; code: string}>(note => note.examples).find(item => item.id === context.profile.defaultExampleId);
    if (!example) throw new Error('Ejemplo inicial de Rust no disponible');
    const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
      dataset: context.profile.defaultDataset, files: [{path: rustFile, languageId: 'rust', content: example.code}],
      activeFile: rustFile, revision: 0, environmentVersion: rustEnvironment.version};
    return {workspace, environment: rustEnvironment, schema: rustSchema};
  }
  if (context.profile.runtimeId === 'webr') {
    const [{rCommerceSchema}, {rEnvironment}, {notes}] = await Promise.all([
      import('./adapters/r/dataset.ts'), import('./adapters/r/environment.ts'), import('../content/notes/r/entorno-y-paquetes.ts'),
    ]);
    const example = notes.flatMap(note => note.examples).find(item => item.id === context.profile.defaultExampleId);
    if (!example) throw new Error('Ejemplo inicial de R no disponible');
    const path = 'main.R';
    const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
      dataset: context.profile.defaultDataset, files: [{path, languageId: 'r', content: example.code}], activeFile: path, revision: 0,
      environmentVersion: rEnvironment.version};
    return {workspace, environment: rEnvironment, schema: rCommerceSchema};
  }
  if (context.profile.runtimeId === 'ironcalc') {
    const [{spreadsheetSchema}, {EXCEL_FILE}] = await Promise.all([
      import('./adapters/excel/dataset.ts'), import('./adapters/excel/workbook.ts'),
    ]);
    const dataset = context.profile.defaultDataset;
    const version = `ironcalc@0.9.1/${dataset.id}@${dataset.version}`;
    const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
      dataset, files: [{path: EXCEL_FILE, languageId: 'excel', content: '{}'}],
      activeFile: EXCEL_FILE, revision: 0, environmentVersion: version};
    return {workspace, schema: spreadsheetSchema(dataset.id),
      environment: {version, runtime: {id: 'ironcalc', version: '0.9.1'}, packages: []}};
  }
  const python = context.profile.languageId === 'python';
  const manifest = getDatasetManifest(context.profile.defaultDataset);
  const commerce = manifest === pandasCommerceManifest;
  const course = manifest && courseExamples.get(manifest);
  const path = python ? 'main.py' : 'consulta.sql';
  let schema: RuntimeSchema;
  let content: string;
  if (course) {
    const {notes} = await course.load();
    const example = notes.flatMap(note => note.examples).find(example => example.id === context.profile.defaultExampleId);
    if (!example) throw new Error('Ejemplo inicial no disponible');
    schema = course.schema;
    content = example.code;
  } else {
    const expected = commerce ? 'pandas/inspeccion/head-y-tail/1' : python ? 'pandas/dataframe/productos' : 'sql/select/todas-las-columnas';
    if (context.profile.defaultExampleId !== expected) throw new Error('Ejemplo inicial no disponible');
    if (commerce) {
      schema = pandasCommerceSchema;
      content = 'pedidos.head(2)';
    } else {
      const dataset = await loadPracticeDataset(context.profile.defaultDataset);
      const table = dataset.tables.find(table => table.name === 'productos') ?? dataset.tables[0];
      content = python ? pandasExampleCode(table) : `SELECT * FROM ${table.name};`;
      schema = {version: 0, entities: dataset.tables.map(entry => ({
        name: entry.name, kind: python ? 'dataframe' : 'table', columns: entry.columns, rowCount: entry.rows.length,
      }))};
    }
  }
  const environment = python
    ? (await import('./adapters/python/environment.ts')).getPythonEnvironment(context.profile.id)
    : sqliteEnvironment;
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path, languageId: context.profile.languageId, content}], activeFile: path, revision: 0,
    environmentVersion: environment.version};
  return {workspace, environment, schema};
}

export {productsDataset as editorDataset};
