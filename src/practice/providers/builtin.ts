import {bindSql} from './sql.ts';
import type {PracticeRegistration} from '../contracts.ts';
import {asmArmLanguage,asmA64Language,asmThumbLanguage} from '../adapters/asm-arm/environment.ts';
import type {ProviderBinding} from './types.ts';
import {pythonLanguage} from './python.ts';
import {codeProvider} from './code.ts';
import {compiledProviders} from './compiled.ts';

const builtin: Record<string,(registration:PracticeRegistration)=>ProviderBinding> = {
  ...compiledProviders,
  [asmArmLanguage]:compiledProviders.arm,
  [asmA64Language]:compiledProviders.arm,
  [asmThumbLanguage]:compiledProviders.arm,
  python:registration=>codeProvider(registration,{
    language:pythonLanguage,
    bootstrap:async ctx=>(await import('./data-start.ts')).startPython(ctx),
    ui:({profile})=>({surface:'code',label:profile.label,showData:true,showInput:false,showChannels:false,
      editorLabel:profile.label==='pandas' ? profile.label : 'python'}),
  }),
  sql:bindSql,
  r:registration=>codeProvider(registration,{
    bootstrap:async ctx=>(await import('./r-start.ts')).startR(ctx),
    language:async (schema,completion)=>(await import('../editor-language.ts')).editorLanguage('r',schema,completion),
    ui:({profile})=>({surface:'code',label:profile.label,showData:true,showInput:false,showChannels:false}),
  }),
  excel:registration=>({
    registration,resolve:profile=>({profile}),supported:()=>true,
    bootstrap:async ctx=>(await import('./sheet-start.ts')).startSheet(ctx),
    language:async ()=>[],
    ui:({profile})=>({surface:'sheet',label:profile.label,showData:false,showInput:false,showChannels:false}),
    async example(_ctx,initial,current,request) {
      const {readExcelEdits,getSpreadsheet,excelExampleEdits}=await import('../adapters/excel/workbook.ts');
      const workbook=getSpreadsheet(initial.dataset.id);
      const file=current.files.find(f=>f.path===current.activeFile)!;
      const content=JSON.stringify({...readExcelEdits(file.content,workbook),...excelExampleEdits(request.code,workbook)});
      return {...initial,files:[{...file,content}]};
    },
    planRun:(_ctx,current)=>({entryFile:current.activeFile}),
  }),
};

export function bindCourse(entry: PracticeRegistration) {
  const bind = builtin[entry.profile.languageId];
  if (!bind) throw Error('Falta un proveedor para '+entry.profile.id);
  return bind(entry);
}
