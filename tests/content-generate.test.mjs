import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, writeFile, readFile, rm, symlink} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {readTree} from '../scripts/content/read.mjs';
import {definitions} from '../scripts/content/validate.mjs';
import {plan,apply,check} from '../scripts/content/generate.mjs';
import {legacy} from '../src/content/legacy/index.ts';

const source = await readTree('tests/fixtures/content/v1');
const defs = await definitions({requireViews:false});
const make = tree => plan(tree,legacy,defs);
const original = make(source);
const page = 'docs/matematicas/aritmetica/dobles/definicion.mdx';
const file = 'src/content/notes/v1/matematicas/aritmetica/dobles.ts';
async function directory(t) {
  const root = await mkdtemp(join(tmpdir(),'alldoc-plan-'));
  t.after(()=>rm(root,{force:true,recursive:true}));
  return root;
}

test('plan determinista, retirada comprobada y regeneración de archivos ausentes',async t => {
  const root = await directory(t);
  const second = make({...source,files:[...source.files].reverse()});
  assert.deepEqual(original, second);
  await apply(original,root);
  await apply(second,root);
  assert.deepEqual(await check(original,root),[]);
  await rm(join(root,file));
  assert.ok((await check(original,root)).some(line => line.includes(file)));
  await apply(original,root);
  assert.equal(await readFile(join(root,file),'utf8'),original.get(file));
  const broken = structuredClone(source);
  broken.files.at(-1).meta.orden = -1;
  assert.throws(()=>make(broken), /orden/);
  await writeFile(join(root,page),'mío');
  const empty = make({files:[],errors:[]});
  await assert.rejects(apply(empty,root),/modificad/);
  assert.equal(await readFile(join(root,page),'utf8'),'mío');
  await writeFile(join(root,page),original.get(page));
  await apply(empty,root);
  await assert.rejects(readFile(join(root,page)),{code:'ENOENT'});
  assert.deepEqual(await check(empty,root),[]);
});

test('colisiones y rutas fuera de los destinos se detectan antes de escribir',async t => {
  const root = await directory(t);
  await mkdir(dirname(join(root,page)),{recursive:true});
  await writeFile(join(root,page),'original');
  await assert.rejects(apply(original,root),/ajeno/);
  await assert.rejects(readFile(join(root,'docs/matematicas/index.mdx')),{code:'ENOENT'});
  await assert.rejects(apply(new Map([['docs/../ajeno.mdx','mío']]),root),/Ruta/);
  const alt = await directory(t);
  await symlink(root,join(alt,'docs'));
  await assert.rejects(apply(original,alt),/enlace/);
});

test('recupera la versión anterior si falla una escritura o queda una operación interrumpida',async t => {
  const root = await directory(t);
  await apply(original,root);
  const empty = make({files:[],errors:[]});
  await assert.rejects(apply(empty,root,{afterWrite(){throw Error('fallo simulado');}}), /simulado/);
  assert.deepEqual(await check(original,root),[]);
  await mkdir(join(root,'tmp/content-transaction/backup'),{recursive:true});
  await writeFile(join(root,'tmp/content-transaction/backup/0'), original.get(file));
  await writeFile(join(root,'tmp/content-transaction/journal.json'),JSON.stringify([{path:file,existed:true}]));
  await writeFile(join(root,file),'parcial');
  assert.match((await check(original,root)).join(''), /interrumpida/);
  assert.equal(await readFile(join(root,file),'utf8'),'parcial');
  await apply(original,root);
  assert.deepEqual(await check(original,root),[]);
});
