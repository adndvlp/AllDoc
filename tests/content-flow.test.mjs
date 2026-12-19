import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';
import {readSource, readTree} from '../scripts/content/read.mjs';
import {readContent, validate} from '../scripts/content/validate.mjs';
import {outputs} from '../scripts/content/generate.mjs';
import {composeCatalog} from '../src/content/compose.ts';
import {commonCard} from './fixtures/content/course-examples.ts';
import {promote} from './fixtures/content/desde-cero.mjs';

const sample = await readFile('plantillas/ficha.md','utf8');

test('el inicio de Python y R sobrevive al pasar una ficha a Markdown común',async()=>{
  const source=await readContent();
  const ids=['json/deserializacion/definicion','r/entorno-y-paquetes/definicion','httpx/streaming-asincrono/definicion'];
  const files=ids.map(id=>source.tree.files.find(file=>file.id==='analisis-de-datos/'+id));
  // R no supone las bases de Python: su ficha usa print, así que aquí lo enseña ella misma.
  for (const file of files) promote(file,file.id.includes('/r/') ? 'print' : undefined);
  // json y R usan «archivo», que enseña la ficha compartida base/archivo: cada ruta la monta antes.
  for (const group of ['json/deserializacion','r/entorno-y-paquetes']) {
    source.tree.files.push(extra('analisis-de-datos/'+group,'archivo','---\nmonta: base/archivo\norden: 5\n---\n'));
  }
  const promoted=validate(source.tree,source.legacy,source.defs);
  assert.deepEqual(promoted.errors,[]);
  assert.equal(Object.keys(promoted.starters).length,12);
  assert.deepEqual(promoted.starters,source.starters);
  assert.ok(files.every(file=>promoted.bodies.has(file.id)));
  for (const file of files) {
    const [published]=commonCard(promoted.bodies.get(file.id)).examples;
    const [original]=source.cards.get(file.id).examples;
    for(const key of ['id','code','textOutput','practiceCode']) assert.equal(published[key],original[key],key);
    assert.equal(published.external,false);
  }
  files[0].body=files[0].body.replace('python probar','python');
  files[1].body=files[1].body.replace('Ejemplo [1]','Ejemplo [otro]');
  const invalid=validate(source.tree,source.legacy,source.defs);
  assert.equal(invalid.errors.length,2);
  for(const file of files.slice(0,2)) assert.ok(invalid.errors.some(error=>error.includes(file.file+':')&&error.includes('inicio')));
});

test('una ficha con formato heredado no admite campos del contrato desde cero',async()=>{
  const source=await readContent();
  const file=source.tree.files.find(item=>item.id==='analisis-de-datos/excel/formulas-y-operadores/operadores-aritmeticos');
  file.meta.ensena='rango';
  const result=validate(source.tree,source.legacy,source.defs);
  assert.ok(result.errors.some(error=>error.includes(file.file+':')&&/ensena.*plantilla/.test(error)),result.errors.join('\n'));
});

test('la plantilla visual funciona en un área nueva sin recursos ni proveedor',async()=>{
  const tree=await readContent('plantillas/contenido',{resources:new Map()});
  const source=await readFile('plantillas/ficha-visual.md','utf8');
  const card=extra('matematicas/aritmetica/dobles','comparar',source);
  tree.tree.files.push(card);
  const result=validate(tree.tree,tree.legacy,tree.defs);
  assert.deepEqual(result.errors,[]);
  const example=result.bodies.get(card.id).ejemplos[0];
  const rows=example.contenido.find(block=>block.tipo==='hoja').datos.rows;
  const chart=example.contenido.find(block=>block.tipo==='grafica').datos;
  assert.deepEqual(rows.slice(1).map(({cells})=>[cells[0].value,Number(cells[1].value)]),
    chart.bars.map(({label,value})=>[label,value]));
  assert.deepEqual(result.practice,[]);
});
function extra(group, name, text=sample) {
  const id = group+'/'+name;
  return {...readSource(text,'content/'+id+'.md'),kind:'note',id,parts:group.split('/')};
}

test('las plantillas copiables añaden un área y dos fichas con un enlace de ida y vuelta',async()=>{
  const root='plantillas/contenido';
  const area=await readContent(root);
  assert.deepEqual(area.errors,[]);
  assert.deepEqual(area.tree,await readTree('tests/fixtures/content/v1'));
  const path='matematicas/aritmetica/dobles';
  area.tree.files.push(extra(path,'precios'));
  const result=validate(area.tree,area.legacy,area.defs);
  assert.deepEqual(result.errors,[]);
  assert.deepEqual(result.warnings,[]);
  const index=composeCatalog(area.legacy,result.catalog);
  const first=index.byDocId(path+'/definicion');
  const second=index.byDocId(path+'/precios');
  assert.equal(index.neighbors(first).next.page,second);
  assert.equal(index.neighbors(second).previous.page,first);
  const files=outputs(result,area.defs);
  assert.match(files.get('docs/'+second.id+'.mdx'),/ContentNote/);
  assert.match(files.get('src/content/notes/v1/'+path+'.ts'),/30 pesos/);
});

test('añadir solo un Markdown en un grupo migrado conserva páginas, práctica y orden',async()=>{
  const source=await readContent();
  assert.deepEqual(source.errors,[]);
  const path='analisis-de-datos/excel/libro-hojas-y-celdas';
  const card=extra(path,'dos-precios',sample.replace('orden: 20','orden: 15')
    .replace('### Resultado','```excel probar\n=15+15\n```\n\n### Resultado'));
  source.tree.files.push(card);
  const result=validate(source.tree,source.legacy,source.defs);
  assert.deepEqual(result.errors,[]);
  const index=composeCatalog(source.legacy,result.catalog);
  const page=index.byDocId(card.id);
  assert.equal(index.neighbors(page).previous.page.id,path+'/definicion');
  assert.equal(index.neighbors(page).next.page.id,path+'/rangos-y-seleccion');
  assert.equal(index.byId(card.id).practiceProfileId,'excel-ironcalc');
  const original=outputs(source);
  const generated=outputs(result,source.defs);
  // Desde G5 el grupo ya tiene fichas del contrato: su archivo de cuerpos suma la nueva y conserva las demás.
  const group='src/content/notes/v1/'+path+'.ts';
  for (const [name,bytes] of original) {
    if (!name.startsWith('src/content/generated/') && name!==group) assert.deepEqual(generated.get(name),bytes,name);
  }
  for (const id of ['definicion','hoja','celda']) assert.deepEqual(result.bodies.get(path+'/'+id),source.bodies.get(path+'/'+id),id);
  assert.match(generated.get(group),new RegExp('"'+card.id+'"'));
  assert.match(generated.get('docs/'+card.id+'.mdx'),/ContentNote/);
  assert.match(generated.get('docs/'+card.id+'.mdx'),/CourseSetup/);
});
