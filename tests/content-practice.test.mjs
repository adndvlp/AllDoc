import {test} from 'node:test';
import assert from 'node:assert/strict';
import {definitions,validate} from '../scripts/content/validate.mjs';
import {readTree} from '../scripts/content/read.mjs';
import {legacy} from '../src/content/legacy/index.ts';
import {createPracticeEditorContextResolver} from '../src/practice/context.ts';
import {createProviderRegistry,publicPresets,publicRegistry,bindPreset} from '../src/practice/providers/index.ts';
import {isWorkspaceKey} from '../src/practice/workspace-key.ts';
import {editorBootstrap} from '../src/practice/editor-bootstrap.ts';

const area = 'matematicas';
const tools = ['aritmetica','algebra'];
const preset = 'python-basico';
const source = await readTree('tests/fixtures/content/v1');
const defs = await definitions();
const sample = () => {
  const files = structuredClone(source.files);
  files[1].meta.practica = preset;
  files.at(-1).body = files.at(-1).body.replace('### Resultado','```python probar\nprint(3 + 3)\n```\n\n### Resultado');
  return files;
};
const run = files => validate({files,errors:[]},legacy,defs);
const bindings = tools.map(tool=>publicPresets.get(preset).bind(area+'/'+tool,tool));
const registry = createProviderRegistry(bindings);
const entries = tools.map(topicId=>{
  const id = area+'/'+topicId+'/dobles/definicion';
  return {id,areaId:area,topicId,slug:'/apuntes/'+id,practiceProfileId:registry.defaultForTool(area+'/'+topicId).id};
});
const resolve = createPracticeEditorContextResolver({registry,entries});
const [a,b]=entries.map(entry=>resolve(entry.slug));
test('la autoría detecta una configuración incompleta antes de compilar el cliente',()=>{
  const original=publicPresets.get(preset);
  assert.throws(()=>publicRegistry([original,original]),/duplicada/);
  assert.throws(()=>publicRegistry([{...original,key:'https://sitio'}]),/clave/);
  const bind=change=>publicRegistry([{...original,bind:(tool,label)=>{
    const entry=original.bind(tool,label);
    return change(entry);
  }}]).get(preset).bind(a.toolKey,'Prueba');
  assert.throws(()=>bind(entry=>({...entry,example:undefined})),/example/);
  assert.throws(()=>bind(entry=>({...entry,registration:{profile:entry.registration.profile}})),/proveedores/);
});
test('un mismo motor admite dos perfiles, solo las ubicaciones de una ficha comparten borrador',async()=>{
  const key='["matematicas/aritmetica","v1/matematicas/aritmetica/python-basico","python-vacio",1]';
  assert.equal(a.workspaceKey,key);
  assert.notEqual(b.workspaceKey,key);
  assert.ok(isWorkspaceKey(key,a.toolKey,a.profile.id,a.profile.defaultDataset));
  assert.ok(!isWorkspaceKey(key,b.toolKey,b.profile.id,b.profile.defaultDataset));
  const factories=await Promise.all([a,b].map(c=>registry.loadProviders(c.profile.id)));
  assert.equal(factories[0].createRuntime,factories[1].createRuntime);
  assert.equal(bindings[0].ui(a).showData,false);
  const initial=await editorBootstrap(a,registry);
  assert.equal(initial.workspace.files[0].path,'main.py');
  assert.equal(initial.workspace.files[0].content,'');
  assert.equal(initial.workspace.revision,0);
  assert.equal(initial.environment.runtime.id,'pyodide');
  const dataset=factories[0].createDataset();
  const materialize=(reference=a.profile.defaultDataset,runtime='pyodide',signal=new AbortController().signal)=>dataset.materialize(reference,runtime,signal);
  assert.deepEqual(await materialize(),{reference:a.profile.defaultDataset,files:[],bootstrap:'',schema:{version:0,entities:[]}});
  await assert.rejects(materialize(undefined,'sqlite-wasm'));
  await assert.rejects(materialize({...a.profile.defaultDataset,version:2}));
  await assert.rejects(materialize(undefined,undefined,AbortSignal.abort()));
});
test('solo un preset registrado autoriza probar y la ficha puede desactivar la práctica',()=>{
  const files=sample();
  const result=run(files);
  assert.deepEqual(result.errors,[]);
  assert.equal(result.catalog.notes[0].practiceProfileId,a.profile.id);
  assert.equal(result.practice.length,1);
  assert.equal(bindPreset(result.practice[0]).registration.profile.id,a.profile.id);
  assert.throws(()=>bindPreset({...result.practice[0],profileId:'python-pandas'}));
  const card=files.at(-1);
  card.meta.practica=false;
  assert.match(run(files).errors.join(),/probar/);
  card.body=source.files.at(-1).body;
  assert.equal(run(files).catalog.notes[0].practiceProfileId,false);
  for (const option of ['https://host/','desconocido',{runtime:'python'}]) {
    files[1].meta.practica=option;
    assert.match(run(files).errors.join(),/Práctica/);
  }
});
test('el límite de 256 se aplica a la clave serializada y a los ejemplos sin acortarlos',()=>{
  const key='a'.repeat((256-a.workspaceKey.length)/2|0);
  const maxTool=a.toolKey+key;
  publicPresets.get(preset).bind(maxTool,'Prueba');
  assert.throws(()=>publicPresets.get(preset).bind(maxTool+'a','Prueba'),/256/);
  const files=sample();
  const card=files.at(-1);
  const size=256-card.id.length-1;
  card.body=card.body.replace('## Ejemplo','## Ejemplo ['+'a'.repeat(size)+']');
  assert.deepEqual(run(files).errors,[]);
  card.body=card.body.replace('a]','aa]');
  assert.match(run(files).errors.join(),/256/);
});
test('un proveedor no puede cambiar de motor ni identidad durante la resolución',()=>{
  const fake={...bindings[0],resolve:profile=>({profile:{...profile,runtimeId:'otro'}})};
  const resolveFake=createPracticeEditorContextResolver({registry:createProviderRegistry([fake]),entries});
  assert.throws(()=>resolveFake(entries[0].slug),/identidad|motor/);
  assert.throws(()=>createProviderRegistry([fake,fake]),/duplicado/);
});

import {createPracticeSessionManager} from '../src/practice/session-manager.ts';
import {createDraftStore} from '../src/practice/drafts.ts';
import {engineFixture,memoryRepository,environment} from './fixtures/practice-session.ts';
import {codeProvider} from '../src/practice/providers/code.ts';

test('un proveedor de código nuevo decide el archivo, lenguaje y ejemplo sin una ruta SQL implícita',async()=>{
  const {factories,calls}=engineFixture();
  const profile={...a.profile,languageId:'demostracion',id:'demo',runtimeId:'test-only',label:'Demo'};
  const registration={profile,loaders:{runtime:async()=>factories.createRuntime,completion:async()=>factories.createCompletion,
    dataset:async()=>factories.createDataset}};
  const demo=codeProvider(registration,{
    bootstrap:async ctx=>({environment,workspace:{id:ctx.workspaceKey,toolKey:profile.toolKey,profileId:profile.id,
      dataset:profile.defaultDataset,files:[{path:'ejemplo.txt',content:'hola',languageId:profile.languageId}],
      activeFile:'ejemplo.txt',revision:0,environmentVersion:environment.version}}),
    language:async()=>[],
  });
  const current=createProviderRegistry([demo]);
  const entry={...entries[0],practiceProfileId:'demo'};
  const ctx=createPracticeEditorContextResolver({registry:current,entries:[entry]})(entry.slug);
  const bootstrap=ctx=>editorBootstrap(ctx,current);
  const drafts=createDraftStore(()=>memoryRepository().repository);
  const session=createPracticeSessionManager({registry:current,drafts,bootstrap});
  try {
    await session.setContext(ctx);
    await session.open();
    assert.equal(session.getSnapshot().draft.workspace.activeFile,'ejemplo.txt');
    const request={id:'ejemplo',languageId:profile.languageId,workspaceId:ctx.workspaceKey,code:'otra línea'};
    assert.equal(await session.useExample(request),true);
    assert.equal(session.getSnapshot().draft.workspace.files[0].content,'otra línea');
    assert.equal(calls.runs.length,0);
    session.restorePreviousCode();
    assert.equal(session.getSnapshot().draft.workspace.files[0].content,'hola');
    await assert.rejects(editorBootstrap(a,current),/Proveedor/);
    const invalid=createProviderRegistry([{...demo,ui:()=>({surface:'inexistente'})}]);
    assert.throws(()=>invalid.bindingFor('demo').ui(ctx),/Superficie/);
  } finally { await session.dispose();await drafts.close(); }
});

import {practiceRegistry} from '../src/practice/profiles.ts';
import {resolvePracticeEditorContext} from '../src/practice/context.ts';

test('la hoja recibe la fórmula Markdown y conserva el resto de las ediciones',async()=>{
  const context=resolvePracticeEditorContext('/apuntes/analisis-de-datos/excel/agregaciones/sum');
  const {workspace}=await editorBootstrap(context);
  const provider=practiceRegistry.bindingFor(context.profile.id);
  const current={...workspace,files:[{...workspace.files[0],content:'{"Sales!I2":"300"}'}]};
  const candidate=await provider.example(context,workspace,current,{code:'=SUM(Sales!I2:I9)'});
  assert.deepEqual(JSON.parse(candidate.files[0].content),{'Sales!I2':'300','Scratch!A1':'=SUM(Sales!I2:I9)'});
  await assert.rejects(provider.example(context,workspace,current,{code:'Sin fórmula'}));
});

test('un curso nuevo puede elegir SQLite con los datos de negocio sin reutilizar el borrador de SQL',async()=>{
  const files=sample();
  const key='sqlite-negocio';
  files[1].meta.practica=key;
  const note=files.at(-1);
  note.body=note.body.replace('python probar\nprint(3 + 3)','sql probar\nSELECT 3 + 3;');
  const result=run(files);
  assert.deepEqual(result.errors,[]);
  const binding=bindPreset(result.practice[0]);
  const registry=createProviderRegistry([binding]);
  const {profile}=binding.registration;
  const entry={...entries[0],practiceProfileId:profile.id};
  const ctx=createPracticeEditorContextResolver({registry,entries:[entry]})(entry.slug);
  assert.equal(ctx.workspaceKey,JSON.stringify([a.toolKey,'v1/'+a.toolKey+'/'+key,'negocio-relacional',1]));
  const {workspace,schema,environment}=await editorBootstrap(ctx,registry);
  assert.equal(workspace.activeFile,'consulta.sql');
  assert.equal(environment.runtime.id,'sqlite-wasm');
  assert.equal(binding.ui(ctx).label,'Aritmética');
  assert.ok(schema.entities.some(t=>t.name==='productos'));
  assert.equal(binding.ui(ctx).showData,true);
  note.body=note.body.replace('sql probar','python probar');
  assert.match(run(files).errors.join(),/práctica compatible/);
});
