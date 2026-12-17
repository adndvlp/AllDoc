import test from 'node:test';
import assert from 'node:assert/strict';
import {validate} from '../src/content/blocks/grafica/validate.ts';

const chart = {tipo:'barras', titulo:'Importes', valores:[['Norte',700],['Sur',1050]]};
test('la escala de las barras parte de cero y se recalcula para cualquier herramienta', () => {
  const bars = validate(chart).bars;
  assert.deepEqual(bars.map(b => b.label),['Norte','Sur']);
  assert.ok(Math.abs(bars[0].percent - 200/3) < .001);
  assert.equal(bars[1].percent,100);
  assert.equal(validate({...chart,valores:[['Norte',3],['Sur',12]]}).bars[0].percent,25);
  assert.equal(validate({...chart,valores:[['Norte',0]]}).bars[0].percent,0);
});
test('se rechazan valores y tipos ajenos al contrato', () => {
  for (const change of [{tipo:'lineas'},{titulo:''},{valores:[]},{valores:[['A',1],['A',1]]},
    {valores:[['A','tres']]},{valores:[['A',-1]]},{valores:[['A',Infinity]]},{otro:'campo'}]) {
    assert.throws(()=>validate({...chart,...change}));
  }
});

import {readFile} from 'node:fs/promises';
import {courseCards} from './fixtures/content/course-examples.ts';

async function csv(tool,name) {
  const file = await readFile('specs/'+tool+'.md','utf8');
  const [header,...rows] = file.split('**'+name+'**')[1].split('```csv\n')[1].split('\n```')[0].split('\n');
  const names = header.split(',');
  return rows.map(line=>Object.fromEntries(line.split(',').map((value,index)=>[names[index],value])));
}
function totals(rows,key,amount) {
  const sum = new Map();
  for (const row of rows) sum.set(key(row),(sum.get(key(row)) ?? 0) + amount(row));
  return [...sum];
}
function chartData(example) {
  assert.equal(example.external,true);
  assert.equal(example.code,'');
  assert.equal(example.blocks[0].tipo,'grafica');
  return example.blocks[0].datos.bars.map(bar=>[bar.label,bar.value]);
}

test('Power BI conserva pasos y excluye la venta cancelada al sumar por categoría',async () => {
  const cards=await courseCards('powerbi','visuales-basicos');
  const example=cards.find(card=>card.id.endsWith('/definicion')).examples[0];
  assert.ok(example.steps.length >= 2);
  assert.match(example.steps.join(' '),/Categoria/);
  const products=new Map((await csv('powerbi','Productos')).map(p=>[p.ProductoID,p.Categoria]));
  const orders = await csv('powerbi','Pedidos');
  const completed = orders.filter(p=>p.Estado==='completed');
  assert.equal(completed.length,7);
  assert.deepEqual(chartData(example),totals(completed,p=>products.get(p.ProductoID),p=>p.Cantidad*p.Precio));
});
test('Tableau conserva la explicación y suma todas las líneas del CSV, sin filtrar',async () => {
  const cards=await courseCards('tableau','graficos-basicos');
  const example=cards.find(card=>card.id.endsWith('/definicion')).examples[0];
  assert.match(example.hint,/SUM\(Ventas\)/);
  const sales=await csv('tableau','ventas.csv');
  assert.equal(sales.length,8);
  assert.deepEqual(chartData(example),totals(sales,s=>s.Region,s=>Number(s.Ventas)));
});
