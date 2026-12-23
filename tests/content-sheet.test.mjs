import test from 'node:test';
import assert from 'node:assert/strict';
import {validate} from '../src/content/blocks/hoja/validate.ts';
import {excelSheets} from '../src/practice/adapters/excel/workbook.ts';

const context = {resources:new Map([['excel-ventas@1',excelSheets]])};
const params = {datos:'excel-ventas@1',pestana:'Sales',mostrar:'H1:I9',seleccionar:'I2:I9',descripcion:'Importes'};
test('una hoja pequeña se puede escribir por completo en la ficha sin registrar un libro',()=>{
  const fields={...params,datos:[['Nombre','Unidades'],['Uno',3],['Dos',0]],mostrar:'A1:B3',seleccionar:'B2:B3'};
  const view=validate(fields,{resources:new Map()});
  assert.equal(view.count,2);
  assert.deepEqual(view.rows.map(row=>row.cells[1].value),['Unidades','3','0']);
  assert.deepEqual(view.rows.map(row=>row.cells[1].selected),[false,true,true]);
  for (const datos of [[],[[]],[['A','B'],[3]],[[{}]],[[null]],[[Infinity]],[[true]],123]) {
    assert.throws(()=>validate({...fields,datos},context),/filas/);
  }
});
test('la ventana de la hoja conserva encabezados y extremos inclusive', () => {
  const result = validate(params,context);
  assert.deepEqual(result.columns,['H','I']);
  assert.equal(result.rows.length,9);
  assert.equal(result.rows[0].cells[1].value,'amount');
  assert.ok(result.rows[0].cells.every(cell => !cell.selected));
  assert.deepEqual(result.rows.flatMap(r=>r.cells).filter(c=>c.selected).map(c=>Number(c.value)),[200,300,600,300,100,200,300,100]);
  assert.equal(validate({...params,seleccionar:'H1:I1'},context).count,2);
  assert.doesNotMatch(JSON.stringify(result),/Customers|Products|Targets/);
});
test('un bloque de hoja valida cada referencia y la ventana completa', () => {
  for (const change of [{seleccionar:'A1:B3'},{seleccionar:'I2:I10'},{mostrar:'I2:H3'},{mostrar:'H0:I9'},
    {mostrar:'H1:ZZ9'},{mostrar:'H1:I90'},{datos:'inventado'},{pestana:'No existe'},{descripcion:''},{tamanio:0}]) {
    assert.throws(()=>validate({...params,...change},context));
  }
});

import {archive} from '../scripts/content/migrate.mjs';
import {parseExcelSource} from '../scripts/prepare-excel-notes.mjs';
import {courseCards} from './fixtures/content/course-examples.ts';

test('el curso muestra la selección del libro de esta ejecución y conserva el resultado', async () => {
  const text = await archive('excel');
  const result = source=>parseExcelSource(source).groups[0].children[1].body.examples[0];
  const example = result(text);
  const notes=await courseCards('excel','libro-hojas-y-celdas');
  const card=notes.find(note=>note.id.endsWith('/rangos-y-seleccion'));
  const current=card.examples[0];
  if (!card.common) assert.deepEqual(current,example);
  // Reescrita con el contrato desde cero (G6), la ficha cambia su maqueta y su resultado, pero conserva el ejemplo y su práctica.
  for (const field of card.common ? ['id','external'] : ['id','external','code','textOutput','blocks']) {
    assert.deepEqual(current[field],example[field],field);
  }
  assert.doesNotMatch(current.hint,/funciones indicadas/);
  assert.equal(example.id,'excel/libro-hojas-y-celdas/rangos-y-seleccion/1');
  assert.equal(example.external,true);
  assert.equal(example.textOutput,'Se seleccionan 8 importes.');
  assert.doesNotMatch(example.hint,/funciones indicadas/);
  assert.equal(example.blocks[0].datos.count,8);
  const changed = text.replace(/(\| *101 *\|.*\| *)200( *\|)/,'$1999$2');
  assert.equal(result(changed).blocks[0].datos.rows[1].cells[1].value,'999');
  const line = text.split('```hoja')[0].split('\n').length;
  assert.throws(()=>result(text.replace('seleccionar: I2:I9','seleccionar: I0:I9')),new RegExp('excel.md:'+line+':'));
  const definition=notes.find(note=>note.id.endsWith('/definicion'));
  const previous=parseExcelSource(text).groups[0].children[0].body.examples[0];
  if (!definition.common) assert.deepEqual(definition.examples[0],previous);
  assert.deepEqual(previous,parseExcelSource(text.replace(/```hoja[\s\S]*?```/,'')).groups[0].children[0].body.examples[0]);
});

import {notes as agregaciones} from '../src/content/notes/v1/analisis-de-datos/excel/agregaciones.ts';

const ficha = slug => agregaciones['analisis-de-datos/excel/agregaciones/'+slug];
const zona = (vista, id) => vista.zonas.find(item => item.id === id).valor;

test('Agregaciones · la barra de estado resume la selección y la barra de fórmulas muestra su primera celda', () => {
  const vista = ficha('definicion').ejemplos[0].resultado.find(block => block.tipo === 'interfaz').datos;
  const cells = vista.hoja.rows.flatMap(row => row.cells).filter(cell => cell.selected);
  assert.equal(vista.hoja.tabla, 'A1:I9');
  assert.equal(vista.hoja.selection, 'E2:E9');
  assert.equal(zona(vista, 'cuadro-de-nombres'), cells[0].ref);
  assert.equal(zona(vista, 'barra-de-formulas'), cells[0].value);
  const total = cells.reduce((sum, cell) => sum + Number(cell.value), 0);
  assert.equal(zona(vista, 'barra-de-estado').replace(/\s+/g, ' '),
    'Promedio: '+total/cells.length+' Recuento: '+cells.length+' Suma: '+total);
});

test('Agregaciones · la barra de fórmulas, la celda activa y el resultado de cada ejemplo ejecutable coinciden', () => {
  for (const note of Object.values(agregaciones)) for (const example of note.ejemplos) {
    const block = example.contenido.find(item => item.tipo === 'codigo' && item.datos.probar);
    if (!block) continue;
    const formulas = block.datos.code.split('\n');
    const outputs = example.resultado.find(item => item.tipo === 'codigo').datos.code.split('\n');
    const view = example.resultado.find(item => item.tipo === 'interfaz').datos;
    const cells = view.hoja.rows.map(row => row.cells[0]).slice(0, formulas.length);
    assert.deepEqual(cells.map(cell => cell.value), outputs, example.id);
    const active = cells.findIndex(cell => cell.selected);
    assert.notEqual(active, -1, example.id);
    assert.equal(zona(view, 'cuadro-de-nombres'), cells[active].ref, example.id);
    assert.equal(zona(view, 'barra-de-formulas'), formulas[active], example.id);
  }
});

test('Agregaciones · la tabla de clientes incluye los identificadores aunque solo se muestren el nombre y el país', () => {
  const {hoja} = ficha('counta-y-countblank').idea.find(block => block.tipo === 'interfaz').datos;
  assert.equal(hoja.tabla, 'A1:C6');
  assert.deepEqual(hoja.columns, ['B', 'C']);
  assert.deepEqual(hoja.rows[4].cells.map(cell => cell.value), ['Leo', '']);
  assert.equal(hoja.selection, 'C5');
});

test('Agregaciones · SUBTOTAL deja a la vista los seis pedidos completados, con su número de fila original', () => {
  const example = ficha('subtotal').ejemplos[0];
  const grid = example.contenido.find(block => block.tipo === 'interfaz')?.datos.hoja;
  assert.ok(grid, 'Falta la vista de Sales con las filas ocultas');
  assert.equal(grid.pestana, 'Sales');
  assert.deepEqual(grid.ocultas, [4, 8]);
  const sales = excelSheets.find(sheet => sheet.name === 'Sales');
  const expected = sales.rows.flatMap((row, i) => row[6] === 'completed' ? [[i+1, row[0]]] : []);
  assert.deepEqual(grid.rows.slice(1).map(row => [row.number, row.cells[0].value]), expected);
});

test('Agregaciones · las dos alternativas de AGGREGATE conservan los errores y el texto después de #', () => {
  const note = ficha('aggregate');
  const idea = note.idea.find(block => block.tipo === 'datos').datos;
  const view = note.ejemplos[0].resultado.find(block => block.tipo === 'interfaz').datos;
  assert.match(idea.descripcion, /#DIV\/0!.*SUM.*#DIV\/0!.*AGGREGATE.*30/);
  assert.match(view.descripcion, /A192.*#DIV\/0!.*B191.*30.*C191.*#DIV\/0!.*AGGREGATE/);
  assert.equal(zona(view, 'cuadro-de-nombres'), 'B191');
  assert.equal(zona(view, 'barra-de-formulas'), '=AGGREGATE(9,6,A191:A193)');
});
