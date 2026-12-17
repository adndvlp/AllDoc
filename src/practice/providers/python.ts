import type {DatasetAdapter, ProviderLoaders} from '../contracts.ts';
import {codeProvider} from './code.ts';
import type {PracticePreset, ProviderBinding} from './types.ts';

const empty = {id:'python-vacio',version:1} as const;
const emptySchema = () => ({version:0,entities:[]});

export const pythonEngine = {
  runtime: () => import(/* webpackChunkName: "practice-python-bridge" */ '../adapters/python/browser.ts').then(m=>m.createPythonRuntime),
  completion: () => import(/* webpackChunkName: "practice-python-bridge" */ '../adapters/python/browser.ts').then(m=>m.createPythonCompletion),
} satisfies Omit<ProviderLoaders,'dataset'>;

function emptyDataset(): DatasetAdapter {
  return {
    async materialize(reference,runtime,signal) {
      signal.throwIfAborted();
      if (runtime !== 'pyodide' || reference.id !== empty.id || reference.version !== empty.version) {
        throw Error('El entorno Python básico solo admite python-vacio en su versión 1.');
      }
      return {reference,files:[],bootstrap:'',schema:emptySchema()};
    },
  };
}

const startBlank: ProviderBinding['bootstrap'] = async ({profile,workspaceKey,toolKey}) => {
  const {getPythonEnvironment} = await import('../adapters/python/environment.ts');
  const environment = getPythonEnvironment(profile.id);
  const path = 'main.py';
  return {
    workspace:{id:workspaceKey,toolKey,profileId:profile.id,dataset:profile.defaultDataset,
      files:[{path,languageId:profile.languageId,content:''}],activeFile:path,revision:0,environmentVersion:environment.version},
    schema:emptySchema(),environment,
  };
};

export const pythonLanguage: ProviderBinding['language'] = async (schema,completion) =>
  (await import('../editor-language.ts')).editorLanguage('python',schema,completion);

export const pythonBasic: PracticePreset = {
  key:'python-basico', language:'python', enabled:true,
  bind(toolKey,label) {
    return codeProvider({
      profile:{id:'v1/'+toolKey+'/python-basico',toolKey,label,languageId:'python',
        runtimeId:'pyodide',completionId:'python-jedi',completionDescription:'Python · Sugerencias Jedi',
        busyCompletionDescription:'Análisis pausado durante la ejecución',
        defaultExampleId:'inicio',defaultDataset:empty,executionLocation:'browser',
        availability:'enabled',editorAvailability:'enabled',
        capabilities:{multipleFiles:false,tables:true,figures:false,preview:false,network:'none'}},
      loaders:{...pythonEngine,dataset:async()=>emptyDataset},
    },{bootstrap:startBlank,language:pythonLanguage});
  },
};
