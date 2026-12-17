import {test} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {mkdir, mkdtemp, rm, readFile, writeFile} from 'node:fs/promises';
import {composeCatalog} from '../src/content/compose.ts';
import {legacy} from '../src/content/legacy/index.ts';
import {readContent} from '../scripts/content/validate.mjs';
import {outputs} from '../scripts/content/generate.mjs';
import {createPracticeContextResolver} from '../src/practice/context.ts';
import {practiceRegistry} from '../src/practice/profiles.ts';
import {extendSample} from './fixtures/content/extend.mjs';

const sample=await readFile('plantillas/ficha.md','utf8');
async function setup(t) {
  const dir=await mkdtemp(join(tmpdir(),'alldoc-extension-'));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const put=async (path,file,text)=>{
    await mkdir(join(dir,path),{recursive:true});
    await writeFile(join(dir,path,file),text);
  };
  return {dir,put};
}

test('una ficha adicional se incorpora a un grupo histórico con un solo archivo y sin tocar su generador',async t=>{
  const {dir}=await setup(t);
  const sql='analisis-de-datos/sql';
  await extendSample(dir);
  const content=await readContent(dir);
  assert.deepEqual(content.errors,[]);
  const index=composeCatalog(legacy,content.catalog);
  for (const original of legacy.concepts) assert.equal(index.byId(original.id).order,original.order);
  const files=outputs(content);
  for (const [key,[first]] of legacy.groups) {
    const id=key+'/'+first.id+'/dos-precios';
    const card=index.byId(id);
    assert.equal(card.practiceProfileId,key===sql?'sql-sqlite':false);
    assert.equal(index.neighbors(index.byDocId(id)).previous.page.id,first.ids.at(-1));
    assert.match(files.get('docs/'+id+'.mdx'),/ContentNote/);
    assert.equal(files.has('docs/'+first.ids[0]+'.mdx'),false);
  }
  const id=sql+'/select/dos-precios';
  const alias='lenguajes/sql/select/dos-precios';
  assert.equal(index.byDocId(alias).id,id);
  assert.equal(index.neighbors(index.byDocId(alias)).previous.page.areaId,'lenguajes');
  assert.equal(files.get('docs/'+alias+'.mdx'),files.get('docs/'+id+'.mdx'));
  const resolve=createPracticeContextResolver({entries:index.concepts,registry:practiceRegistry});
  assert.equal(resolve('/apuntes/'+alias).workspaceKey,resolve('/apuntes/'+sql+'/select').workspaceKey);
});

test('un grupo nuevo en una tecnología histórica usa las mismas dos plantillas y protege los originales',async t=>{
  const {dir,put}=await setup(t);
  const path='lenguajes/rust/otro-grupo';
  await put(path,'_group.md','---\ntitulo: El doble de un precio\norden: 10\n---\n');
  await put(path,'definicion.md',sample);
  const content=await readContent(dir);
  assert.deepEqual(content.errors,[]);
  assert.ok(composeCatalog(legacy,content.catalog).byId(path+'/definicion'));
  const first='lenguajes/rust/hola-mundo';
  await put(first,'definicion.md',sample);
  await put(first,'_group.md','---\ntitulo: Hola Mundo\norden: 5\n---\n');
  await put('lenguajes/sql/select','invalida.md',sample);
  const invalid=(await readContent(dir)).errors.join('\n');
  assert.match(invalid,/hola-mundo\/definicion/);
  assert.match(invalid,/hola-mundo\/_group/);
  assert.match(invalid,/lenguajes\/sql/);
});
