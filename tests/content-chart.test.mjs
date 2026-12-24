import test from 'node:test';
import assert from 'node:assert/strict';
import {validate} from '../src/content/blocks/grafica/validate.ts';
import {cascada, dibujar, intervalos, recta, resumir} from '../src/content/blocks/grafica/dibujo.ts';
import {render} from './fixtures/content/view.ts';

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

// Los demás tipos de gráfico: la ficha escribe los datos y el bloque calcula las posiciones.
const libro = new Map([['ventas@1', [
  {name: 'Sales', rows: [['id', 'canal', 'estado', 'cantidad', 'importe'], ['1', 'Online', 'ok', '2', '200'], ['2', 'Store', 'ok', '1', '300'], ['3', 'Online', 'no', '2', '600'], ['4', 'Online', 'ok', '3', '300']]},
  {name: 'Targets', rows: [['mes', 'meta', 'real'], ['ene', '600', '500'], ['feb', '650', '700']]},
]]]);
const draw = extra => validate({titulo: 'Un gráfico', descripcion: 'Un gráfico de prueba.', ...extra}, {file: 'ficha.md', line: 1, column: 1, resources: libro});
const drawn = (extra, kind) => dibujar(draw(extra)).marcas.filter(mark => mark.k === kind);
const texts = (extra, role) => drawn(extra, 'texto').filter(mark => mark.rol === role).map(mark => mark.texto);
const metas = {categorias: ['ene', 'feb'], series: {meta: [600, 650], real: [500, 700]}};

test('columnas y barras: el eje parte de cero salvo que la ficha escriba otro mínimo', () => {
  const [a, b] = drawn({tipo: 'columnas', categorias: ['A', 'B'], series: {precio: [100, 104]}}, 'barra');
  assert.ok(b.h / a.h < 1.05);
  const [c, d] = drawn({tipo: 'columnas', minimo: 95, categorias: ['A', 'B'], series: {precio: [100, 104]}}, 'barra');
  assert.ok(d.h / c.h > 1.7);
  // Como en Excel, la primera categoría de unas barras horizontales queda abajo.
  const [first, last] = drawn({tipo: 'columnas', horizontal: true, categorias: ['Primera', 'Última'], series: {n: [1, 2]}}, 'barra');
  assert.ok(first.y > last.y && last.w > first.w);
  const dos = {tipo: 'columnas', ...metas};
  assert.equal(drawn(dos, 'barra').length, 4);
  assert.deepEqual(dibujar(draw(dos)).leyenda.map(item => item.nombre), ['meta', 'real']);
  assert.throws(() => draw({...dos, series: {meta: [600]}}), /«meta» necesita 2 números/);
  assert.throws(() => draw({...dos, categorias: ['ene', 'ene']}), /nombres distintos/);
  assert.throws(() => draw({...dos, ancho: 2}), /no admite el campo «ancho»/);
  assert.throws(() => draw({...dos, descripcion: undefined}), /descripcion, para quien no lo ve/);
});

test('las partes numeradas nombran lo que existe en el gráfico', () => {
  const html = render('grafica', draw({tipo: 'columnas', ...metas, partes: ['titulo', 'eje-vertical', 'leyenda']}));
  assert.match(html, /<li>Título del gráfico \(Chart Title\)<\/li><li>Eje vertical \(Vertical Axis\)<\/li><li>Leyenda \(Legend\)<\/li>/);
  assert.throws(() => draw({tipo: 'columnas', ...metas, partes: ['mediana']}), /no tiene «Mediana»/);
  assert.throws(() => draw({tipo: 'columnas', categorias: ['A'], series: {n: [1]}, partes: ['leyenda']}), /no tiene leyenda/);
  assert.throws(() => draw({tipo: 'columnas', ...metas, partes: ['techo']}), /Parte «techo» desconocida/);
});

test('líneas: un mes sin dato deja un hueco y no una línea que baja a cero', () => {
  const gap = {tipo: 'lineas', categorias: ['ene', 'feb', 'mar', 'abr'], series: {ventas: [5, 6, null, 9]}};
  assert.equal(drawn(gap, 'punto').length, 3);
  assert.equal(drawn(gap, 'trazo').filter(mark => mark.estilo === 'linea').map(mark => mark.d.match(/M/g).length).reduce((a, b) => a + b), 2);
  assert.match(render('grafica', draw(gap)), /<th scope="row">mar<\/th><td>sin dato<\/td>/);
  assert.throws(() => draw({...gap, tipo: 'columnas'}), /necesita 4 números/);
});

test('dispersión: cada punto se coloca por sus dos números y la tendencia sale de ellos', () => {
  const puntos = {tipo: 'dispersion', puntos: [[1, 2], [2, 4], [4, 8]], ejes: {horizontal: 'Horas', vertical: 'Páginas'}};
  const [a, b, c] = drawn(puntos, 'punto');
  assert.ok(Math.abs((c.x - b.x) / (b.x - a.x) - 2) < .01 && Math.abs((b.y - c.y) / (a.y - b.y) - 2) < .01);
  const {pendiente, corte} = recta([[1, 2], [2, 4], [4, 8]]);
  assert.ok(Math.abs(pendiente - 2) < 1e-9 && Math.abs(corte) < 1e-9);
  assert.throws(() => draw({tipo: 'dispersion', puntos: [[1, 2], [1, 3]], tendencia: true}), /al menos dos valores distintos de x/);
  assert.throws(() => draw({tipo: 'dispersion', puntos: [[1, 2], [3]]}), /pares \[x, y\]/);
});

test('circular y anillo: cada sector ocupa su parte del total', () => {
  const partes = {valores: [['Online', 800], ['Store', 400]], etiquetas: 'porcentaje'};
  for (const tipo of ['circular', 'anillo']) assert.deepEqual(drawn({tipo, ...partes}, 'texto').map(mark => mark.texto), ['67%', '33%']);
  assert.throws(() => draw({tipo: 'circular', valores: [['A', -1], ['B', 2]]}), /igual o mayor que cero/);
  assert.throws(() => draw({tipo: 'circular', valores: ['A', 'B', 'C', 'D', 'E', 'F'].map(name => [name, 1])}), /como mucho 5 valores/);
});

test('combinado: la línea usa el eje de la derecha solo si la ficha lo pide', () => {
  const mix = {tipo: 'combinado', categorias: ['ene', 'feb'], columnas: {real: [500, 700]}, linea: {cumplimiento: [.8333, 1.0769]}, porcentaje: true};
  const rise = extra => { const [a, b] = drawn({...mix, ...extra}, 'punto'); return a.y - b.y; };
  assert.ok(rise({}) < 1);
  assert.ok(rise({secundario: true}) > 20);
  assert.ok(texts({...mix, secundario: true}, 'eje').includes('100%'));
});

test('histograma: cada número cae en un solo intervalo, con el límite superior incluido', () => {
  const datos = [200, 300, 600, 300, 100, 200, 300, 100];
  assert.deepEqual(intervalos(datos, 200).map(bin => [bin.rotulo, bin.cuenta]), [['[100, 300]', 7], ['(300, 500]', 0], ['(500, 700]', 1]]);
  assert.deepEqual(intervalos(datos, 100).map(bin => bin.cuenta), [4, 3, 0, 0, 1]);
  assert.throws(() => draw({tipo: 'histograma', datos, ancho: 0}), /cuánto mide cada intervalo/);
});

test('Pareto: ordena de mayor a menor y su línea termina en 100%', () => {
  const g = draw({tipo: 'pareto', valores: [['C', 100], ['A', 600], ['B', 300]]});
  assert.deepEqual(g.categorias, ['A', 'B', 'C']);
  assert.deepEqual(g.series[1].valores, [.6, .9, 1]);
});

test('caja: cuartiles exclusivos, media, bigotes y valores atípicos', () => {
  assert.deepEqual(resumir([200, 300, 600, 300, 100, 200, 300, 100]), {q1: 125, mediana: 250, q3: 300, media: 262.5, bigotes: [100, 300], atipicos: [600]});
  assert.deepEqual(resumir([1, 2, 3, 4, 5]).atipicos, []);
});

test('cascada: los totales empiezan en cero y los cambios, donde quedó el anterior', () => {
  const pasos = [['Jan', 500, 'total'], ['Change', 200], ['Feb', 700, 'total']];
  const [jan, change, feb] = drawn({tipo: 'cascada', pasos}, 'barra');
  assert.ok(Math.abs(change.y + change.h - jan.y) < .01 && Math.abs(change.y - feb.y) < .01 && Math.abs(feb.y + feb.h - jan.y - jan.h) < .01);
  // Sin marcar el último como total, Excel lo suma encima: 500 + 200 + 700.
  assert.deepEqual(cascada([{nombre: 'Jan', valor: 500, total: false}, {nombre: 'Change', valor: 200, total: false}, {nombre: 'Feb', valor: 700, total: false}]).at(-1).hasta, 1400);
});

test('las cifras de cualquier gráfico se comparan con su fuente', () => {
  const fuente = {datos: 'ventas@1', pestana: 'Targets', etiqueta: 'mes', valor: ['meta', 'real']};
  assert.ok(draw({tipo: 'columnas', ...metas, fuente}));
  const fails = (extra, pattern) => assert.throws(() => draw(extra), error => error.rule === 'A7' && pattern.test(error.message));
  fails({tipo: 'columnas', ...metas, series: {meta: [600, 650], real: [500, 710]}, fuente}, /«feb» vale 710, pero la suma de real en ventas@1\/Targets es 700/);
  fails({tipo: 'lineas', ...metas, fuente: {...fuente, valor: ['real', 'meta']}}, /en el mismo orden: meta, real/);
  const sales = {datos: 'ventas@1', pestana: 'Sales'};
  assert.ok(draw({tipo: 'circular', valores: [['Online', 500], ['Store', 300]], fuente: {...sales, etiqueta: 'canal', valor: 'importe', filtro: {estado: 'ok'}}}));
  fails({tipo: 'histograma', datos: [200, 300], ancho: 100, fuente: {...sales, valor: 'importe'}}, /contiene 200, 300, 600, 300/);
  fails({tipo: 'dispersion', puntos: [[200, 2], [300, 1]], fuente: {...sales, x: 'importe', y: 'cantidad'}}, /Cópialos en puntos/);
});

test('un rótulo que no cabe o que pisa a otro se rechaza al generar', () => {
  assert.throws(() => draw({tipo: 'columnas', categorias: ['Extraordinariamente', 'B', 'C', 'D', 'E', 'F'], series: {n: [1, 2, 3, 4, 5, 6]}}), /cabe/);
});

test('la vista da la descripción y una tabla con las mismas cifras a quien no ve el gráfico', () => {
  const html = render('grafica', draw({tipo: 'columnas', ...metas, botones: ['mes ▾']}));
  assert.match(html, /<figcaption class="sr-only">Un gráfico de prueba\.<\/figcaption>/);
  assert.match(html, /<th scope="row">feb<\/th><td>650<\/td><td>700<\/td>/);
  assert.match(html, /<span>mes ▾<\/span>/);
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
