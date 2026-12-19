import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {discoverBlocks} from '../scripts/content/parse.mjs';
import {outputs} from '../scripts/content/generate.mjs';

test('todos los bloques de la aplicación tienen vista y validación',async () => {
  const registry = await discoverBlocks();
  for (const key of ['texto','lista','tabla','codigo']) assert.equal(typeof registry.get(key)?.validate,'function');
});

test('el registro admite una carpeta nueva y comprueba la vista antes de publicar', async t => {
  const folder = await mkdtemp(join(tmpdir(),'alldoc-vistas-'));
  t.after(()=>rm(folder,{recursive:true,force:true}));
  const path = join(folder,'ejemplo');
  await mkdir(path);
  // Sin visual, la auditoría no sabría si el bloque cuenta como apoyo.
  const loose = await mkdtemp(join(tmpdir(),'alldoc-visual-'));
  t.after(()=>rm(loose,{recursive:true,force:true}));
  await mkdir(join(loose,'suelto'));
  await writeFile(join(loose,'suelto','validate.ts'),'export function validate(value: string) {return value;}');
  await assert.rejects(discoverBlocks(loose,{requireViews:false}),/visual.*suelto/);
  await writeFile(join(path,'validate.ts'),'export function validate(value: string) {return value;}\nexport const visual = false;');
  await assert.rejects(discoverBlocks(folder),/ejemplo\/View.tsx/);
  await writeFile(join(path,'View.tsx'),'export default function View({datos}:{datos:string}) {return datos;}');
  const blocks = await discoverBlocks(folder);
  const plan = outputs({catalog:{areas:[],technologies:[],groups:[],notes:[]},keywords:{},practice:[],bodies:[],errors:[]},{blocks});
  assert.match(plan.get('src/content/generated/block-views.ts'),/blocks\/ejemplo\/View/);
  assert.doesNotMatch(plan.get('src/content/generated/catalog.ts'),/View/);
});
