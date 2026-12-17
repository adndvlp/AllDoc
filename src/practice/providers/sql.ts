import type {PracticeRegistration} from '../contracts.ts';
import type {PracticePreset} from './types.ts';
import {codeProvider} from './code.ts';

export const sqlRegistration = {profile: {
  id: 'sql-sqlite', label: 'SQL (SQLite)', toolKey: 'analisis-de-datos/sql',
  languageId: 'sql', runtimeId: 'sqlite-wasm', completionId: 'sql-schema',
  completionDescription: 'SQLite · Sugerencias del esquema actual',
  defaultExampleId: 'sql/select/todas-las-columnas',
  defaultDataset: {id: 'negocio-relacional', version: 1},
  executionLocation: 'browser', availability: 'enabled', editorAvailability: 'enabled',
  capabilities: {multipleFiles: false, tables: true, figures: false, preview: false, network: 'none'},
}, loaders: {
  runtime: () => import(/* webpackChunkName: "practice-sql-bridge" */ '../adapters/sqlite/browser.ts').then((module) => module.createSQLiteRuntime),
  completion: () => import(/* webpackChunkName: "practice-sql-completion" */ '../adapters/sqlite/completion.ts').then((module) => module.createSQLCompletion),
  dataset: () => import(/* webpackChunkName: "practice-dataset-adapter" */ '../datasets/index.ts').then((module) => module.createDatasetAdapter),
}} satisfies PracticeRegistration;

export function bindSql(registration:PracticeRegistration,label='SQL') {
  return codeProvider(registration,{
    bootstrap:async ctx=>(await import('./data-start.ts')).startSql(ctx),
    language:async (schema,completion)=>(await import('../editor-language.ts')).editorLanguage('sql',schema,completion),
    ui:()=>({surface:'code',label,engineLabel:'Motor local: SQLite',showData:true,showInput:false,showChannels:false}),
  });
}

export const sqlBusiness: PracticePreset = {
  key:'sqlite-negocio',language:'sql',enabled:true,
  bind(toolKey,label) {
    const profile={...sqlRegistration.profile,toolKey,label,id:'v1/'+toolKey+'/sqlite-negocio'};
    return bindSql({profile,loaders:sqlRegistration.loaders},label);
  },
};
