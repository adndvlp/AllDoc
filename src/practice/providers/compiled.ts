import type {PracticeRegistration} from '../contracts.ts';
import {isCProject} from '../../../scripts/lib/c-browser-project.mjs';
import {asmHelloExample, asmSourceBytes, canUseAsmPractice} from '../adapters/asm/environment.ts';
import {asmPracticeExample} from '../adapters/asm/examples.ts';
import {canUseCPractice, cDatasetForExample, cFile, cSourceBytes, isCFileDataset} from '../adapters/c/environment.ts';
import {cPracticeExample, isCProjectExample} from '../adapters/c/examples.ts';
import {cppPracticeExample} from '../adapters/cpp/environment.ts';
import {csharpDatasetForExample, csharpPracticeExample, csharpSourceBytes} from '../adapters/csharp/environment.ts';
import {canUseGoPractice, goDatasetForExample, goEnvironment, goPracticeExample, goSourceBytes, isGoFileDataset} from '../adapters/go/environment.ts';
import {rustSourceBytes} from '../adapters/rust/environment.ts';
import {canUseRustPractice} from '../adapters/rust/support.ts';
import {codeProvider,replaceActive} from './code.ts';
import type {ProviderBinding,ProviderUI} from './types.ts';

type Options = Pick<ProviderBinding,'bootstrap'|'supported'|'timeoutMs'> & {
  resolve?: ProviderBinding['resolve'];
  recipe?: (id: string) => string | undefined;
  limit: number;
  projectEntry?: string;
  ui?: (context: Parameters<ProviderBinding['ui']>[0]) => Partial<ProviderUI>;
};

function compiled(entry: PracticeRegistration, options: Options): ProviderBinding {
  const {languageId} = entry.profile;
  const encoder = new TextEncoder();
  return codeProvider(entry,{
    bootstrap:options.bootstrap, supported:options.supported, timeoutMs:options.timeoutMs,
    language:async (schema,completion) => (await import('../editor-language.ts')).editorLanguage(languageId,schema,completion),
    ...(options.resolve && {resolve:options.resolve}),
    ui:ctx => ({
      label:ctx.profile.label,surface:'code',showData:false,showChannels:true,showInput:false,...options.ui?.(ctx),
    }),
    async example(ctx,initial,current,request) {
      if (request.id === options.recipe?.(ctx.conceptId)) return 'keep';
      return replaceActive(ctx,initial,current,request);
    },
    planRun(ctx,workspace) {
      const oversized = workspace.files.find(file => encoder.encode(file.content).byteLength > options.limit);
      if (oversized) return {error:`${ctx.profile.label} admite hasta ${options.limit / 1024} KiB en ${oversized.path}.`};
      if (options.projectEntry && (!isCProject(workspace.files) || workspace.files.some(f=>f.languageId !== languageId)
        || (workspace.files.length>1 && !ctx.profile.capabilities.multipleFiles))) {
        return {error:'Revisa los archivos de C y el límite de 256 KiB para el proyecto.'};
      }
      return {entryFile:options.projectEntry ?? workspace.activeFile,...(workspace.input && {input:workspace.input})};
    },
  });
}

const program = {showInput:true,diagnostics:true,cancelPreparation:true,confirmRestore:true};

export const compiledProviders = {
  c:(entry: PracticeRegistration) => compiled(entry,{
    supported:canUseCPractice,bootstrap:async ctx=>(await import('./compiled-start.ts')).startC(ctx),
    limit:cSourceBytes,timeoutMs:21000,recipe:cPracticeExample,projectEntry:cFile,
    ui:ctx=>({...program,files:isCFileDataset(ctx.profile.defaultDataset)}),
    resolve(profile,id) {
      const example = cPracticeExample(id);
      const dataset = cDatasetForExample(example);
      if (isCFileDataset(dataset)) profile={...profile,defaultDataset:dataset};
      else if (example && isCProjectExample(example)) {
        profile={...profile,defaultExampleId:example,capabilities:{...profile.capabilities,multipleFiles:true}};
      }
      return {profile,workspaceExampleId:example};
    },
  }),
  cpp:(entry: PracticeRegistration) => compiled(entry,{
    supported:canUseCPractice,bootstrap:async ctx=>(await import('../adapters/cpp/notes.ts')).bootstrapCpp(ctx),
    limit:cSourceBytes,timeoutMs:21000,recipe:cppPracticeExample,
    ui:()=>({...program,inputCollapsed:true,showProgress:true,confirmRestore:false}),
    resolve(profile,id) {
      const example = cppPracticeExample(id);
      return example ? {profile:{...profile,defaultExampleId:example},workspaceExampleId:example} : null;
    },
  }),
  csharp:(entry: PracticeRegistration) => compiled(entry,{
    supported:()=>typeof globalThis.WebAssembly?.compile === 'function' && typeof Worker === 'function'
      && typeof MessageChannel === 'function' && typeof globalThis.crypto?.subtle?.digest === 'function',
    bootstrap:async ctx=>(await import('../adapters/csharp/notes.ts')).bootstrapCsharp(ctx),
    limit:csharpSourceBytes,timeoutMs:16000,recipe:csharpPracticeExample,
    ui:()=>({...program,showProgress:true,originalSeed:true,showData:true,previousOutput:true}),
    resolve(profile,id) {
      const example = csharpPracticeExample(id);
      return example ? {profile:{...profile,defaultExampleId:example,defaultDataset:csharpDatasetForExample(example)},workspaceExampleId:example} : null;
    },
  }),
  go:(entry: PracticeRegistration) => compiled(entry,{
    supported:canUseGoPractice,bootstrap:async ctx=>(await import('../adapters/go/notes.ts')).bootstrapGo(ctx),
    limit:goSourceBytes,timeoutMs:16000,recipe:goPracticeExample,
    ui:ctx=>({...program,showProgress:true,files:isGoFileDataset(ctx.profile.defaultDataset),packages:goEnvironment.packages.map(p=>p.name)}),
    resolve(profile,id) {
      const example = goPracticeExample(id);
      return example ? {profile:{...profile,defaultExampleId:example,defaultDataset:goDatasetForExample(example)},workspaceExampleId:example} : null;
    },
  }),
  rust:(entry: PracticeRegistration) => compiled(entry,{
    supported:canUseRustPractice,limit:rustSourceBytes,bootstrap:async ctx=>(await import('./compiled-start.ts')).startRust(ctx),
  }),
  nasm:(entry: PracticeRegistration) => compiled(entry,{
    supported:canUseAsmPractice,limit:asmSourceBytes,recipe:asmPracticeExample,
    bootstrap:async ctx=>(await import('./compiled-start.ts')).startAsm(ctx),
    resolve(profile,id) {
      const example=asmPracticeExample(id);
      return {profile,workspaceExampleId:example === asmHelloExample ? undefined : example};
    },
  }),
  arm:(entry: PracticeRegistration) => compiled(entry,{
    supported:canUseAsmPractice,limit:asmSourceBytes,recipe:()=>entry.profile.defaultExampleId,
    bootstrap:async ctx=>(await import('./compiled-start.ts')).startArm(ctx),
    ui:()=>({showChannels:false,diagnostics:true,editorLabel:'ASM ARM'}),
  }),
};
