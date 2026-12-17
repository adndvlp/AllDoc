import type {PracticeEditorContext, RuntimeSchema, Workspace} from '../contracts.ts';
import {getPythonSchema, loadPracticeDataset} from '../datasets/index.ts';
import {pandasExampleCode} from '../datasets/materialize.ts';
import {courseStart} from './course-start.ts';
import {sqliteEnvironment} from '../adapters/sqlite/environment.ts';

export async function startPython(context: PracticeEditorContext) {
  const {getPythonEnvironment} = await import('../adapters/python/environment.ts');
  const environment = getPythonEnvironment(context.profile.id);
  const path = 'main.py';
  const courseSchema = getPythonSchema(context.profile.defaultDataset);
  let schema: RuntimeSchema;
  let content: string;
  if (courseSchema) {
    schema = courseSchema;
    content = courseStart(context);
  } else {
    if (context.profile.defaultExampleId !== 'pandas/dataframe/productos') throw Error('Ejemplo inicial no disponible');
    const dataset = await loadPracticeDataset(context.profile.defaultDataset);
    const table = dataset.tables.find(table => table.name === 'productos') ?? dataset.tables[0];
    content = pandasExampleCode(table);
    schema = {version: 0, entities: dataset.tables.map(entry => ({
      name: entry.name, kind: 'dataframe', columns: entry.columns, rowCount: entry.rows.length,
    }))};
  }
  const workspace: Workspace = {id: context.workspaceKey, toolKey: context.toolKey, profileId: context.profile.id,
    dataset: context.profile.defaultDataset, files: [{path, languageId: context.profile.languageId, content}], activeFile: path, revision: 0,
    environmentVersion: environment.version};
  return {workspace, environment, schema};
}

export async function startSql(context: PracticeEditorContext) {
  if (context.profile.defaultExampleId !== 'sql/select/todas-las-columnas') throw Error('Ejemplo inicial no disponible');
  const dataset = await loadPracticeDataset(context.profile.defaultDataset);
  const table = dataset.tables.find(t => t.name === 'productos') ?? dataset.tables[0];
  const schema: RuntimeSchema = {version:0,entities:dataset.tables.map(t=>({
    name:t.name,kind:'table',columns:t.columns,rowCount:t.rows.length,
  }))};
  const path = 'consulta.sql';
  const workspace: Workspace = {
    id:context.workspaceKey,toolKey:context.toolKey,profileId:context.profile.id,dataset:context.profile.defaultDataset,
    files:[{path,languageId:context.profile.languageId,content:'SELECT * FROM '+table.name+';'}],
    activeFile:path,revision:0,environmentVersion:sqliteEnvironment.version,
  };
  return {workspace,environment:sqliteEnvironment,schema};
}
