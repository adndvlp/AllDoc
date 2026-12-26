import assert from 'node:assert/strict';
import test from 'node:test';
import {readdir, readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {discoverBlocks} from '../scripts/content/parse.mjs';
import {noteText} from '../scripts/content/route.mjs';
import {workbook} from '../scripts/content/workbook.mjs';
import {render, visibleText} from './fixtures/content/view.ts';
import {checkApp, lectura, validate as interfaz} from '../src/content/blocks/interfaz/validate.ts';
import {trazar} from '../src/content/blocks/interfaz/modelo.ts';
import {apps} from '../src/content/blocks/interfaz/apps/index.ts';
import {validate as diagrama} from '../src/content/blocks/diagrama/validate.ts';
import {validate as memoria} from '../src/content/blocks/memoria/validate.ts';
import {validate as datos} from '../src/content/blocks/datos/validate.ts';
import {validate as terminal} from '../src/content/blocks/terminal/validate.ts';
import {alineacion} from '../src/content/blocks/hoja/alineacion.ts';
import {validate as hoja} from '../src/content/blocks/hoja/validate.ts';
import {pieces} from '../src/content/blocks/texto/wrap.ts';

const context = {file: 'ficha.md', line: 1, column: 1, resources: new Map()};
const blocks = await discoverBlocks(undefined, {requireViews: false});

test('cada bloque declara si cuenta como apoyo visual', () => {
  const visual = [...blocks].filter(([, module]) => module.visual === true).map(([name]) => name).sort();
  assert.deepEqual(visual, ['datos', 'diagrama', 'grafica', 'hoja', 'interfaz', 'memoria', 'terminal']);
  for (const [name, module] of blocks) assert.equal(typeof module.visual, 'boolean', name);
});

test('ningún bloque carga la sesión ni los motores de práctica', async () => {
  const root = 'src/content/blocks';
  const files = (await readdir(root, {recursive: true})).filter(file => /\.(ts|tsx)$/.test(file));
  assert.ok(files.length > 20);
  for (const file of files) {
    const source = await readFile(join(root, file), 'utf8');
    for (const [, path] of source.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)) {
      assert.doesNotMatch(path, /practice|PracticePanel|runtime/i, file);
    }
  }
});

// interfaz: una maqueta polimórfica por aplicación.
const excel = {
  app: 'excel', resaltar: 'cuadro-de-nombres', valores: {'barra-de-formulas': '=B2*2'},
  hoja: {datos: [['Producto', 'Precio'], ['Lápiz', 5]], mostrar: 'A1:B2', seleccionar: 'B2:B2'},
  descripcion: 'Excel con la celda B2 seleccionada. El cuadro de nombres muestra B2.',
};
const prueba = {
  id: 'prueba', nombre: 'Prueba', columnas: '1fr 2fr', plantilla: ['menu menu', 'panel lienzo'], acento: '#5b6cff',
  zonas: [
    {id: 'menu', es: 'Menú', en: 'Menu', donde: 'arriba', area: 'menu', defecto: 'Archivo'},
    {id: 'panel', es: 'Panel', en: 'Panel', donde: 'a la izquierda', area: 'panel'},
    {id: 'lienzo', es: 'Lienzo', en: 'Canvas', donde: 'a la derecha', area: 'lienzo', hoja: true},
  ],
};

test('interfaz · Excel nombra cada zona en español e inglés y muestra la cuadrícula', () => {
  const result = interfaz(excel, context);
  const name = result.zonas.find(zone => zone.id === 'cuadro-de-nombres');
  assert.equal(name.valor, 'B2');
  assert.equal(name.resaltada, true);
  assert.equal(result.zonas.find(zone => zone.id === 'barra-de-formulas').valor, '=B2*2');
  assert.deepEqual(result.hoja.rows[1].cells.map(cell => cell.value), ['Lápiz', '5']);
  assert.equal(result.hoja.rows[1].cells[1].selected, true);
  assert.match(render('interfaz', result), /Name Box/);
});

test('interfaz · la pestaña de la hoja dibujada queda marcada como activa, también sin color', () => {
  const tabs = {...excel, valores: {pestanas: ['Ventas', 'Clientes']}, hoja: {...excel.hoja, pestana: 'Clientes'}};
  const zone = interfaz(tabs, context).zonas.find(item => item.id === 'pestanas');
  assert.deepEqual([zone.valor, zone.activa], [['Ventas', 'Clientes'], 'Clientes']);
  const html = render('interfaz', interfaz(tabs, context));
  assert.match(html, /data-active="true"[^>]*>Clientes</);
  assert.doesNotMatch(html, /data-active="true"[^>]*>Ventas</);
  assert.match(html, /Pestañas de hoja \(Sheet Tabs\)[^<]*: Ventas, Clientes \(activa\)/);
  // El botón para añadir una hoja se dibuja al final y la alternativa textual lo nombra.
  assert.match(html, /title="Nueva hoja \(New Sheet\)">\+</);
  assert.match(html, /Clientes \(activa\)\. Al final, el botón Nueva hoja \(New Sheet\): \+\./);
  // Sin pestañas escritas se ve solo la de la hoja. Una lista que no la incluye es un error.
  assert.deepEqual(interfaz({...excel, hoja: {...excel.hoja, pestana: 'Ventas'}}, context).zonas.find(item => item.id === 'pestanas').valor, ['Ventas']);
  assert.throws(() => interfaz({...tabs, valores: {pestanas: ['Ventas']}}, context), /«Clientes».*Pestañas de hoja.*valores\.pestanas/);
  assert.equal(interfaz({...excel, hoja: undefined}, context).zonas.find(item => item.id === 'pestanas').activa, null);
});

// google-sheets: un libro registrado con fórmulas.
const sheets = {app: 'google-sheets', resaltar: 'barra-de-formulas', valores: {'nombre-del-archivo': 'Tienda', pestanas: ['Ventas', 'Clientes']},
  hoja: {datos: 'libro@1', pestana: 'Ventas', mostrar: 'A1:C3', seleccionar: 'C2'}, descripcion: 'La celda C2 muestra 200.'};
const tienda = {...context, resources: new Map([['libro@1', workbook(JSON.stringify([{name: 'Ventas', rows: [['cantidad', 'precio', 'importe'], ['2', '100', '=A2*B2'], ['1', '300', '=A3*B3']]}]))]])};

test('interfaz · Google Sheets muestra el resultado en la celda y la fórmula en la barra de fórmulas', () => {
  const zona = (view, id) => view.zonas.find(item => item.id === id).valor;
  const view = interfaz(sheets, tienda);
  assert.equal(view.hoja.rows[1].cells[2].value, '200');
  assert.equal(zona(view, 'barra-de-formulas'), '=A2*B2');
  assert.equal(zona(view, 'cuadro-de-nombre'), 'C2');
  // La fórmula sale del libro: no es un texto de la ficha y la ruta no la lee.
  assert.ok(!lectura(view, true).includes('=A2*B2'));
  // Con un rango, el cuadro de nombre muestra el rango entero y la barra, lo que guarda su primera celda.
  const range = interfaz({...sheets, hoja: {...sheets.hoja, seleccionar: 'B2:C3'}}, tienda);
  assert.deepEqual([zona(range, 'cuadro-de-nombre'), zona(range, 'barra-de-formulas')], ['B2:C3', '100']);
  // Lo que escribe la ficha gana, también una barra de fórmulas en unos datos propios.
  const own = {...sheets, hoja: {datos: [['Precio'], [5]], mostrar: 'A1:A2', seleccionar: 'A2'}, valores: {}};
  assert.equal(zona(interfaz(own, context), 'barra-de-formulas'), '5');
  assert.equal(zona(interfaz({...own, valores: {'barra-de-formulas': '=2+3'}}, context), 'barra-de-formulas'), '=2+3');
  assert.deepEqual(zona(interfaz(own, context), 'pestanas'), ['Hoja 1']);
  // El botón de agregar hoja está antes de las pestañas, y la alternativa textual lo dice.
  const html = render('interfaz', view);
  assert.match(html, /title="Agregar hoja \(Add sheet\)">\+<\/span><span[^>]*data-active="true"[^>]*>Ventas</);
  assert.match(html, /Clientes\. Al principio, el botón Agregar hoja \(Add sheet\): \+\./);
  assert.match(visibleText(html), /Barra de fórmulas \(Formula bar\)/);
});

test('interfaz · Google Sheets: el panel Rangos con nombre', () => {
  const panel = {app: 'google-sheets-rangos-con-nombre', valores: {nombre: 'importes', rango: 'Compra!D2:D4'}, descripcion: 'El panel nombra un rango.'};
  const html = render('interfaz', interfaz(panel, context));
  assert.match(html, /Nombre \(Name\), debajo de la barra de título: importes\.[^.]*Rango \(Range\), debajo del nombre: Compra!D2:D4\.[^.]*abajo del panel: Cancelar, Listo\./);
  // Al abrirlo, los dos cuadros están vacíos y se dibujan igual.
  assert.match(render('interfaz', interfaz({app: panel.app, descripcion: 'El panel vacío.'}, context)), /data-zone="nombre"[\s\S]*data-zone="rango"/);
});

test('interfaz · Google Sheets: un menú abierto con su submenú y los cuadros Configuración y Monedas personalizadas', () => {
  const menu = {app: 'google-sheets-menu', valores: {menu: ['Archivo', 'Formato', 'Datos'], opcion: ['Número ▸'], lista: ['Automático', 'Porcentaje', 'Moneda']}, elegir: {menu: 'Formato', lista: 'Moneda'}, descripcion: 'El menú Formato con Moneda elegida.'};
  const html = render('interfaz', interfaz(menu, context));
  assert.match(html, /Barra de menús \(Menu bar\), debajo del nombre del archivo: Archivo, Formato \(elegida\), Datos\./);
  assert.match(html, /Submenú \(Submenu\), [^:]*: Automático, Porcentaje, Moneda \(elegida\)\./);
  assert.match(html, /data-column="true"/);
  const cuadro = render('interfaz', interfaz({app: 'google-sheets-configuracion', valores: {'configuracion-regional': 'España ▾'}, descripcion: 'El cuadro Configuración.'}, context));
  assert.match(cuadro, /Configuración regional \(Locale\), [^:]*: España ▾\.[\s\S]*Zona horaria \(Time zone\), [^:]*: [^.]*Ciudad de México ▾\./);
  assert.match(cuadro, /Cancelar, Guardar configuración\./);
  const monedas = render('interfaz', interfaz({app: 'google-sheets-monedas', valores: {moneda: 'peso mexicano', lista: ['Peso mexicano']}, elegir: {lista: 'Peso mexicano'}, descripcion: 'El cuadro con el peso mexicano elegido.'}, context));
  assert.match(monedas, /Moneda \(Currency\), el cuadro de texto: peso mexicano\.[^.]*Aplicar\.[^.]*Lista de monedas \(Currency list\), debajo del cuadro de texto: Peso mexicano \(elegida\)\./);
  const resumen = {app: 'google-sheets-resumen', resaltar: 'suma', valores: {suma: 'Suma: 5 ▾'}, hoja: {datos: [['2'], ['3']], mostrar: 'A1:A2', seleccionar: 'A1:A2'}, descripcion: 'Dos celdas seleccionadas.'};
  const cerrado = render('interfaz', interfaz(resumen, context));
  assert.match(cerrado, /Botón Suma \(Sum\)[^:]*: Suma: 5 ▾\./);
  assert.doesNotMatch(cerrado, /Lista de cálculos/);
  const abierto = render('interfaz', interfaz({...resumen, valores: {...resumen.valores, lista: ['Suma: 5', 'Promedio: 2.5']}, elegir: {lista: 'Promedio: 2.5'}}, context));
  assert.match(abierto, /Lista de cálculos \(Calculations\)[^:]*: Suma: 5, Promedio: 2\.5 \(elegida\)\./);
});

test('un libro registrado guarda aparte sus fórmulas y rechaza las que no sabe calcular', () => {
  const book = rows => workbook(JSON.stringify([{name: 'Hoja', rows}]));
  assert.deepEqual(book([['2', '3', '=A1*B1']]), [{name: 'Hoja', rows: [['2', '3', '6']], formulas: {C1: '=A1*B1'}}]);
  assert.deepEqual(book([['2', 'x']]), [{name: 'Hoja', rows: [['2', 'x']]}]);
  for (const formula of ['=SUM(A1:B1)', '=A1*B2', '=A1+B1']) assert.throws(() => book([['2', '3', formula]]), /fórmula.*Hoja!C1/);
});

test('interfaz · una zona inexistente enumera las válidas', () => {
  assert.throws(() => interfaz({...excel, resaltar: 'barra-formulas'}, context), /«barra-formulas».*barra-de-formulas.*cuadro-de-nombres/);
  assert.throws(() => interfaz({...excel, valores: {formula: '=1'}}, context), /«formula».*Usa/);
  assert.throws(() => interfaz({...excel, app: 'calc'}, context), /«calc».*excel/);
  assert.throws(() => interfaz({...excel, descripcion: ''}, context), /descripcion/);
});

test('interfaz · sin color, la zona resaltada lleva su nombre y la alternativa describe todas', () => {
  const html = render('interfaz', interfaz(excel, context));
  assert.match(visibleText(html), /Cuadro de nombres \(Name Box\)/);
  assert.doesNotMatch(visibleText(html), /Cinta de opciones \(Ribbon\)/);
  assert.match(html, /class="sr-only"[^>]*>.*Cinta de opciones \(Ribbon\), debajo de la barra de título/s);
  assert.match(html, /Cuadro de nombres \(Name Box\), a la izquierda de la barra de fórmulas: B2\. Resaltada\./);
  assert.match(html, /<figcaption class="sr-only">Excel con la celda B2 seleccionada/);
  // Quien ve la maqueta lee la explicación en la ficha; el pie repetido solo llena la pantalla.
  assert.doesNotMatch(visibleText(html), /Excel con la celda B2 seleccionada/);
});

test('interfaz · en celular la barra de estado tiene su fila y la cuadrícula se desplaza sin partir palabras', async () => {
  const layout = apps.get('excel').plantilla;
  assert.deepEqual(layout.slice(-2), ['pestanas pestanas', 'estado estado']);
  const html = render('interfaz', interfaz(excel, context));
  assert.match(html, /<div class="[^"]*scroll[^"]*"><table class="[^"]*grid/);
  const css = await readFile('src/content/blocks/interfaz/styles.module.css', 'utf8');
  assert.match(css, /\.grid \{[^}]*white-space: nowrap/);
  assert.doesNotMatch(css, /\.grid :is\(th, td\) \{[^}]*overflow-wrap: anywhere/);
  const pestanas = apps.get('excel').zonas.find(zone => zone.id === 'pestanas');
  assert.throws(() => checkApp({...prueba, zonas: [{...prueba.zonas[0], boton: {texto: '+', es: '', en: 'New'}}, ...prueba.zonas.slice(1)]}), /botón/);
  assert.deepEqual(pestanas.boton, {texto: '+', es: 'Nueva hoja', en: 'New Sheet'});
});

test('interfaz · dos apariencias comparten el contrato y el lector común', () => {
  for (const app of apps.values()) assert.doesNotThrow(() => checkApp(app), app.id);
  const registry = new Map([['prueba', prueba]]);
  const own = interfaz({app: 'prueba', resaltar: ['panel'], valores: {panel: ['Uno', 'Dos']},
    hoja: {datos: [['A'], [1]], mostrar: 'A1:A2', seleccionar: 'A2:A2'}, descripcion: 'Una aplicación de prueba.'}, context, registry);
  const base = interfaz(excel, context);
  assert.deepEqual(Object.keys(own).sort(), Object.keys(base).sort());
  assert.deepEqual(Object.keys(own.zonas[0]).sort(), Object.keys(base.zonas[0]).sort());
  assert.match(visibleText(render('interfaz', own)), /Panel \(Panel\).*Uno.*Dos/);
  assert.throws(() => checkApp({...prueba, plantilla: ['menu menu', 'panel otra']}), /otra/);
  assert.throws(() => checkApp({...prueba, zonas: [...prueba.zonas, prueba.zonas[0]]}), /menu/);
});

// diagrama: contenedor, árbol o flujo.
const book = {tipo: 'contenedor', descripcion: 'Un libro contiene hojas y cada hoja contiene celdas.', nodos: [
  {id: 'caja-libro', rotulo: 'Libro'}, {id: 'caja-hoja', rotulo: 'Hoja', dentro: 'caja-libro'}, {id: 'caja-celda', rotulo: 'Celda B2', dentro: 'caja-hoja'}]};
const flow = {tipo: 'flujo', descripcion: 'El compilador convierte el código fuente en un programa que se ejecuta.', nodos: [
  {id: 'fuente', rotulo: 'hola.cbl'}, {id: 'programa', rotulo: 'Programa'}, {id: 'salida', rotulo: 'Hola, mundo'}],
  flechas: [['fuente', 'programa', 'compilar'], ['programa', 'salida', 'ejecutar']]};
const tree = {tipo: 'arbol', descripcion: 'El nivel 01 agrupa a los niveles 05.', nodos: [
  {id: 'cliente', rotulo: '01 CLIENTE'}, {id: 'nombre', rotulo: '05 NOMBRE', dentro: 'cliente'}, {id: 'saldo', rotulo: '05 SALDO', dentro: 'cliente'}]};

test('diagrama · contenedores, árbol y flujo se ordenan sin bibliotecas', () => {
  const nested = diagrama(book);
  assert.equal(nested.raices[0].rotulo, 'Libro');
  assert.equal(nested.raices[0].hijos[0].hijos[0].rotulo, 'Celda B2');
  assert.deepEqual(diagrama(flow).pasos.map(step => step.nodos.map(node => node.rotulo)), [['hola.cbl'], ['Programa'], ['Hola, mundo']]);
  assert.deepEqual(diagrama(flow).pasos[1].entradas.map(edge => edge.rotulo), ['compilar']);
  assert.equal(diagrama(tree).raices[0].hijos.length, 2);
});

test('diagrama · un nodo sin rótulo, una referencia o un ciclo se rechazan', () => {
  assert.throws(() => diagrama({...book, nodos: [...book.nodos, {id: 'vacia'}]}), /«vacia».*rótulo/);
  assert.throws(() => diagrama({...book, nodos: [{id: 'a', rotulo: 'A', dentro: 'b'}]}), /«b»/);
  assert.throws(() => diagrama({...flow, flechas: [...flow.flechas, ['salida', 'fuente', 'otra vez']]}), /ciclo/);
  assert.throws(() => diagrama({...flow, flechas: [...flow.flechas, ['fuente', 'salida', 'directo']]}), /pasos consecutivos/);
  assert.throws(() => diagrama({...book, flechas: [['caja-libro', 'caja-hoja']]}), /flechas/);
});

test('diagrama · sin color, cada rótulo y cada flecha se leen como texto', () => {
  const html = render('diagrama', diagrama(flow));
  assert.match(visibleText(html), /hola\.cbl.*compilar.*Programa.*ejecutar.*Hola, mundo/);
  assert.match(html, /class="sr-only"[^>]*>.*hola\.cbl → Programa: compilar/s);
  assert.match(html, /<figcaption class="sr-only">El compilador convierte/);
  assert.match(render('diagrama', diagrama(book)), /class="sr-only"[^>]*>.*Libro contiene Hoja/s);
});

// memoria: casillas con índice.
const word = {casillas: ['H', 'o', 'l', 'a'], grupos: [{nombre: 'texto', desde: 0, hasta: 3}], resaltar: [1], fuera: [4],
  descripcion: 'La palabra Hola ocupa cuatro casillas, de la 0 a la 3.'};

test('memoria · cada casilla tiene índice y una posición inexistente se marca', () => {
  const result = memoria(word);
  assert.deepEqual(result.casillas.map(cell => [cell.indice, cell.valor, cell.existe]), [[0, 'H', true], [1, 'o', true], [2, 'l', true], [3, 'a', true], [4, '', false]]);
  assert.equal(result.casillas[1].resaltada, true);
  assert.deepEqual(result.grupos, [{nombre: 'texto', desde: 0, hasta: 3, columna: 1, ancho: 4}]);
  assert.equal(memoria({...word, desde: 1, resaltar: [4], fuera: undefined, grupos: undefined}).casillas.at(-1).indice, 4);
});

test('memoria · resaltar fuera de las casillas indica el intervalo válido', () => {
  assert.throws(() => memoria({...word, resaltar: [7]}), /7.*0 a 4/);
  assert.throws(() => memoria({...word, grupos: [{nombre: 'texto', desde: 2, hasta: 9}]}), /«texto».*0 a 3/);
  assert.throws(() => memoria({...word, fuera: [2]}), /2/);
});

test('memoria · sin color, la casilla resaltada y la inexistente se distinguen con texto', () => {
  const html = render('memoria', memoria(word));
  assert.match(visibleText(html), /sin casilla/);
  assert.match(visibleText(html), /▲/);
  assert.match(html, /class="sr-only"[^>]*>.*<th[^>]*>Índice/s);
  assert.match(html, /<figcaption class="sr-only">La palabra Hola/);
});

// datos: tablas con una operación.
const sales = {
  tablas: [
    {nombre: 'ventas', columnas: ['producto', 'importe'], filas: [['Lápiz', 5], ['Cuaderno', 20]], resaltar: {filas: [2]}},
    {nombre: 'resultado', columnas: ['producto', 'importe'], filas: [['Cuaderno', 20]], resaltar: {columnas: ['importe']}},
  ],
  operacion: 'importe > 10', descripcion: 'El filtro conserva solo la venta de más de 10.',
};

test('datos · las tablas de entrada y salida conservan la operación', () => {
  const result = datos(sales);
  assert.equal(result.operacion, 'importe > 10');
  assert.equal(result.tablas.length, 2);
  assert.deepEqual(result.tablas[0].filas[1].map(cell => cell.resaltada), [true, true]);
  assert.deepEqual(result.tablas[1].filas[0].map(cell => cell.resaltada), [false, true]);
  assert.equal(result.tablas[1].columnas[1].resaltada, true);
  assert.equal(datos({...sales, operacion: undefined, tablas: [sales.tablas[0]]}).operacion, null);
});

test('datos · una fila de otro ancho nombra la tabla y la fila', () => {
  const wide = structuredClone(sales);
  wide.tablas[0].filas[1].push('extra');
  assert.throws(() => datos(wide), /fila 2 de «ventas».*3 valores.*2 columnas/);
  assert.throws(() => datos({...sales, operacion: undefined, tablas: [{...sales.tablas[0], resaltar: {columnas: ['precio']}}]}), /«precio»/);
  assert.throws(() => datos({...sales, tablas: [sales.tablas[0]]}), /operación.*dos tablas/);
});

test('datos · sin color, lo resaltado se marca y la operación se lee', () => {
  const html = render('datos', datos(sales));
  assert.match(html, /<mark[^>]*>Cuaderno<\/mark>/);
  assert.match(visibleText(html), /ventas.*importe > 10.*resultado/);
  assert.match(html, /<figcaption class="sr-only">El filtro conserva/);
});

// terminal: lo que escribe el lector y lo que muestra el programa.
const session = {indicador: '$', lineas: [{escribe: 'cobc -x hola.cbl'}, {escribe: './hola'}, {muestra: 'Hola, mundo'}],
  descripcion: 'Compilas hola.cbl y ejecutas el programa, que muestra un saludo.'};

test('terminal · distingue lo que se escribe de lo que se muestra', () => {
  const result = terminal(session);
  assert.deepEqual(result.lineas.map(line => [line.tipo, line.texto]), [['escribe', 'cobc -x hola.cbl'], ['escribe', './hola'], ['muestra', 'Hola, mundo']]);
  assert.equal(result.indicador, '$');
  assert.equal(terminal({...session, indicador: undefined}).indicador, '$');
});

test('terminal · una línea sin tipo indica su número', () => {
  assert.throws(() => terminal({...session, lineas: [{escribe: 'ls'}, 'archivo.txt']}), /línea 2.*escribe o muestra/);
  assert.throws(() => terminal({...session, lineas: [{escribe: 'ls', muestra: 'a'}]}), /línea 1/);
  assert.throws(() => terminal({...session, lineas: []}), /líneas/);
});

test('terminal · sin color, el indicador y la alternativa separan entrada y salida', () => {
  const html = render('terminal', terminal(session));
  assert.match(visibleText(html), /\$ cobc -x hola\.cbl \$ \.\/hola Hola, mundo/);
  assert.match(html, /class="sr-only"[^>]*>Escribes: <\/span>cobc/);
  assert.match(html, /class="sr-only"[^>]*>La terminal muestra: <\/span>Hola, mundo/);
});

test('la ruta solo lee de una maqueta lo que el lector ve como contenido', () => {
  const sheet = hoja({datos: [['Producto'], ['Lápiz']], pestana: 'Ventas', mostrar: 'A1:A2', seleccionar: 'A2:A2', descripcion: 'Una columna.'}, context);
  const text = noteText({titulo: 'Ficha', objetivo: [{tipo: 'interfaz', datos: interfaz(excel, context)}, {tipo: 'hoja', datos: sheet}],
    ejemplos: [{titulo: 'Ejemplo', contenido: [{tipo: 'diagrama', datos: diagrama(book)}], resultado: []}]}, blocks);
  assert.match(text, /Cuadro de nombres/);
  assert.match(text, /=B2\*2/);
  assert.doesNotMatch(text, /Cinta de opciones|Ribbon/);
  assert.match(text, /Lápiz/);
  assert.doesNotMatch(text, /\bA1\b/);
  assert.match(text, /Celda B2/);
  assert.doesNotMatch(text, /caja-/);
});

test('la ruta no cuenta como uso las pestañas que la aplicación dibuja siempre', () => {
  const cinta = ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Revisar'];
  const leida = extra => lectura(interfaz({app: 'excel', valores: {cinta}, descripcion: 'Excel.', ...extra}, context), true);
  // Para añadir Revisar hay que escribir la cinta entera: solo cuenta Revisar.
  assert.deepEqual(leida({}).filter(item => cinta.includes(item)), ['Revisar']);
  assert.deepEqual(leida({elegir: {cinta: 'Fórmulas'}}).filter(item => cinta.includes(item)), ['Fórmulas', 'Revisar']);
  assert.deepEqual(leida({resaltar: 'cinta'}).filter(item => cinta.includes(item)), cinta);
  // La auditoría de jerga sigue viendo todo lo que ve el lector.
  assert.deepEqual(lectura(interfaz({app: 'excel', valores: {cinta}, descripcion: 'Excel.'}, context)).filter(item => cinta.includes(item)), cinta);
});

test('hoja e interfaz · como en Excel, cada celda se alinea según lo que guarda', () => {
  for (const value of ['5', '-3.5', '1,250.00', '$1,200', '-$45.00', '(120)', '12%', '45 %', '1.2E+05', '3/1/2026', '2026-01-05', '9:30', '1/5/2026 14:30', '8:00 AM']) assert.equal(alineacion(value), undefined, value);
  for (const value of ['TRUE', 'FALSO', '#N/A', '#DIV/0!', '#¡VALOR!', '#NAME?', '#SPILL!', '#CALC!']) assert.equal(alineacion(value), 'centro', value);
  for (const value of ['Lápiz', 'C1', '=B2*2', '2026-01', '00123', 'order_id', '12 kg', '1/2/3/4', '#hashtag', 'TRUE o FALSE']) assert.equal(alineacion(value), 'texto', value);
  assert.equal(alineacion(''), undefined);
  assert.equal(alineacion('123', true), 'texto');
  const datos = [['código', 'fin'], ['A-123', '123'], ['B-12', 12]];
  const maqueta = texto => interfaz({app: 'excel', hoja: {datos, mostrar: 'A1:B3', seleccionar: 'B2', texto}, descripcion: 'Una hoja.'}, context);
  const html = render('interfaz', maqueta('B2'));
  const celdas = [...html.split('<tbody>')[1].matchAll(/<td([^>]*)>/g)].map(match => /data-align="(\w+)"/.exec(match[1])?.[1]);
  assert.deepEqual(celdas, ['texto', 'texto', 'texto', 'texto', 'texto', undefined]);
  assert.match(html, /B2 guarda su cifra como texto, así que va a la izquierda de la celda/);
  assert.match(render('interfaz', maqueta(['B2', 'B3'])), /B2 y B3 guardan sus cifras como texto, así que van a la izquierda de la celda/);
  for (const texto of ['D9', 'A2', ['B2', 'B2']]) assert.throws(() => maqueta(texto), /En hoja\.texto escribe las celdas visibles/);
  assert.match(render('hoja', hoja({datos: [['Producto', 'Precio'], ['Lápiz', 5]], pestana: 'Ventas', mostrar: 'A1:B2', seleccionar: 'B2', descripcion: 'x'}, context)),
    /data-align="texto"[^>]*>Lápiz/);
});

test('las cinco maquetas se escriben en Markdown dentro de una ficha', async () => {
  const {readSource} = await import('../scripts/content/read.mjs');
  const {parseNote} = await import('../scripts/content/parse.mjs');
  const {ficha} = await import('./fixtures/content/desde-cero.mjs');
  const fences = [
    '```interfaz\napp: excel\nresaltar: cuadro-de-nombres\nhoja:\n  datos: [[Producto, Precio], [Lápiz, 5]]\n  mostrar: A1:B2\n  seleccionar: B2\ndescripcion: Excel con B2 seleccionada.\n```',
    '```diagrama\ntipo: contenedor\nnodos:\n  - {id: libro, rotulo: Libro}\n  - {id: hoja, rotulo: Hoja, dentro: libro}\ndescripcion: El libro contiene la hoja.\n```',
    '```memoria\ncasillas: [H, o, l, a]\nfuera: [4]\ndescripcion: Cuatro casillas y una posición sin casilla.\n```',
    '```datos\ntablas:\n  - {nombre: ventas, columnas: [producto], filas: [[Lápiz]]}\ndescripcion: Una tabla con una venta.\n```',
    '```terminal\nlineas:\n  - escribe: ./hola\n  - muestra: Hola\ndescripcion: Ejecutas el programa.\n```',
  ];
  const text = ficha({titulo: 'Maquetas', orden: 10, ensena: 'maqueta', objetivo: 'Ver cada maqueta.', idea: 'Cada maqueta dibuja algo.',
    ejemplo: fences.join('\n\n'), resultado: 'Se ven las cinco.', recordar: 'Hay cinco maquetas.'});
  const note = parseNote({...readSource(text, 'maquetas.md'), id: 'a/b/c/maquetas'}, {blocks, literal: false});
  assert.deepEqual(note.ejemplos[0].contenido.map(block => block.tipo), ['interfaz', 'diagrama', 'memoria', 'datos', 'terminal']);
  assert.equal(note.ejemplos[0].contenido[0].datos.zonas.find(zone => zone.id === 'cuadro-de-nombres').valor, 'B2');
  const broken = text.replace('resaltar: cuadro-de-nombres', 'resaltar: nombre');
  assert.throws(() => parseNote({...readSource(broken, 'maquetas.md'), id: 'a/b/c/maquetas'}, {blocks, literal: false}),
    /maquetas\.md:\d+:\d+ · interfaz · Zona «nombre» desconocida/);
});

test('hoja · una celda seleccionada se escribe y se muestra sin rango', () => {
  const base = {datos: [['Pedido', 'Precio'], [101, 100], [102, 300]], pestana: 'Pedidos', mostrar: 'A1:B3', descripcion: 'Precios.'};
  for (const seleccionar of ['B3', 'B3:B3']) {
    const result = hoja({...base, seleccionar}, context);
    assert.deepEqual([result.selection, result.count, result.rows[2].cells[1].selected], ['B3', 1, true]);
    assert.match(render('hoja', result), /Celda seleccionada B3/);
  }
  assert.equal(hoja({...base, seleccionar: 'A2:B3'}, context).selection, 'A2:B3');
  assert.throws(() => hoja({...base, seleccionar: 'B4'}, context), /selección completa/);
});

test('hoja e interfaz · desde desplaza los datos y conserva la selección y los huecos', () => {
  // desde coloca los datos en otra celda, sin escribir las filas vacías de encima.
  const far = interfaz({app: 'excel', hoja: {datos: [['2100'], ['']], desde: 'B101', mostrar: 'A101:B102', seleccionar: 'B101'}, descripcion: 'Lejos.'}, context);
  assert.deepEqual(far.hoja.rows.map(row => row.cells.map(cell => cell.ref + '=' + cell.value)), [['A101=', 'B101=2100'], ['A102=', 'B102=']]);
  assert.throws(() => interfaz({app: 'excel', hoja: {datos: [['1']], desde: '101', mostrar: 'A1:A1', seleccionar: 'A1'}, descripcion: 'x'}, context), /En desde escribe la celda/);
  assert.throws(() => interfaz({app: 'excel', hoja: {datos: 'excel-ventas@1', pestana: 'Sales', desde: 'A2', mostrar: 'A1:A2', seleccionar: 'A1'}, descripcion: 'x'}, context), /quita desde/);
  const distant = {datos: [[0]], desde: 'XFD1048576', mostrar: 'XFD1048576:XFD1048576', seleccionar: 'XFD1048576'};
  assert.equal(interfaz({app: 'excel', hoja: distant, descripcion: 'Última celda.'}, context).hoja.rows[0].cells[0].value, '0');
  assert.throws(() => interfaz({app: 'excel', hoja: {...distant, mostrar: 'A1:XFD1048576'}, descripcion: 'x'}, context), /8 columnas y 12 filas/);
  const base = {datos: [[0, 1]], pestana: 'Scratch', desde: 'AA101', mostrar: 'Z100:AB101', seleccionar: 'AA101', descripcion: 'Valores.'};
  const view = hoja({...base, inmovilizar: 1}, context);
  assert.deepEqual(view.rows.map(row => row.cells.map(cell => cell.value)), [['', '', ''], ['', '', ''], ['', '0', '1']]);
  assert.equal(view.rows[2].cells[1].selected, true);
  assert.throws(() => hoja({...base, mostrar: 'Z100:AC101'}, context), /excede los datos/);
  assert.throws(() => hoja({...base, desde: 'A9999999999999999999'}, context), /En desde escribe la celda/);
});

test('hoja · las filas inmovilizadas se dibujan encima de la parte desplazada', () => {
  const datos = [['Pedido'], [101], [102], [103], [104], [105]];
  const base = {datos, pestana: 'Pedidos', mostrar: 'A5:A6', seleccionar: 'A6', descripcion: 'Pedidos desplazados.'};
  const result = hoja({...base, inmovilizar: 1}, context);
  assert.deepEqual(result.rows.map(row => [row.number, row.fija, row.cells[0].value]), [[1, true, 'Pedido'], [5, false, '104'], [6, false, '105']]);
  const html = render('hoja', result);
  assert.match(html, /<tr data-frozen-edge="true">/);
  assert.match(html, /La fila 1 está inmovilizada/);
  // Sin inmovilizar, la hoja sigue igual que antes.
  assert.deepEqual(hoja(base, context).rows.map(row => row.number), [5, 6]);
  assert.throws(() => hoja({...base, mostrar: 'A1:A6', inmovilizar: 1}, context), /empieza mostrar después de la fila 1/);
  assert.throws(() => hoja({...base, inmovilizar: 1.5}, context), /inmovilizar/);
  const {descripcion, ...grid} = base;
  const excel = interfaz({app: 'excel', hoja: {...grid, inmovilizar: 1}, descripcion: 'Excel con la fila 1 fija.'}, context);
  assert.equal(excel.hoja.inmovilizadas, 1);
  assert.match(render('interfaz', excel), /A1 Pedido, A5 104, A6 105 \(seleccionada\); la fila 1 queda inmovilizada/);
});

test('interfaz · ocultar filas deja saltos en los encabezados y en la alternativa de la cuadrícula', () => {
  const base = {datos: [['importe'], [200], [300], [600], [300], [100], [200], [300], [100]],
    desde: 'I1', mostrar: 'I1:I9', seleccionar: 'I5', tabla: 'A1:I9'};
  const vista = options => interfaz({app: 'excel', hoja: {...base, ...options}, descripcion: 'Importes visibles.'}, context);
  const result = vista({ocultas: [4, 8]});
  assert.deepEqual(result.hoja.rows.map(row => row.number), [1, 2, 3, 5, 6, 7, 9]);
  assert.equal(result.hoja.rows[3].cells[0].ref, 'I5');
  assert.equal(result.hoja.rows[3].cells[0].selected, true);
  const html = render('interfaz', result);
  assert.match(html, /Filas ocultas: 4, 8\./);
  assert.match(html, /data-hidden-before="true"><th>5<\/th>/);
  assert.match(html, /data-hidden-before="true"><th>9<\/th>/);
  assert.doesNotMatch(html, /600|I4 |I8 |<th>[48]<\/th>/);
  assert.doesNotMatch(render('interfaz', vista({})), /Filas ocultas|data-hidden-before/);
  for (const ocultas of [null, 4, '4', [0], [4.5], [4, 4], [10], ['4'], [5]]) {
    assert.throws(() => vista({ocultas}), /hoja\.ocultas/);
  }
  assert.throws(() => vista({ocultas: [4], lista: 'I4'}), /hoja\.lista/);
  assert.throws(() => vista({ocultas: [4], propuesta: 'I4'}), /hoja\.propuesta/);
  assert.throws(() => vista({mostrar: 'I3:I9', inmovilizar: 1, ocultas: [1]}), /hoja\.ocultas/);
  assert.throws(() => vista({ocultas: [4], seleccionar: 'I3:I5'}), /hoja\.ocultas/);
});

test('interfaz · el cuadro Mover o copiar muestra la lista, la casilla y los botones', () => {
  const dialog = interfaz({app: 'excel-mover-o-copiar', resaltar: ['antes-de-la-hoja', 'crear-una-copia'],
    valores: {'antes-de-la-hoja': ['Sales', 'Customers', '(mover al final)'], 'crear-una-copia': '☑ Crear una copia'},
    elegir: {'antes-de-la-hoja': 'Customers'}, descripcion: 'El cuadro Mover o copiar con la casilla marcada.'}, context);
  assert.deepEqual(dialog.zonas.map(zone => zone.id), ['barra-de-titulo', 'antes-de-la-hoja', 'crear-una-copia', 'botones']);
  const html = render('interfaz', dialog);
  assert.match(html, /Antes de la hoja \(Before sheet\), en el centro del cuadro: Sales, Customers \(elegida\), \(mover al final\)\. Resaltada\./);
  assert.match(html, /data-active="true">Customers</);
  assert.throws(() => interfaz({app: 'excel-mover-o-copiar', valores: {'antes-de-la-hoja': ['Sales']}, elegir: {'antes-de-la-hoja': 'Leads'}, descripcion: 'x'}, context),
    /«Leads» no está en la lista de valores\.antes-de-la-hoja/);
  assert.match(html, /Botones \(Buttons\), abajo del cuadro: Aceptar, Cancelar\./);
  assert.throws(() => interfaz({app: 'excel-mover-o-copiar', hoja: {datos: [['a']], mostrar: 'A1:A1', seleccionar: 'A1'}, descripcion: 'x'}, context), /no tiene cuadrícula/);
});

test('interfaz · los cuadros Pegado especial y Buscar y reemplazar muestran sus listas, cuadros y casillas', () => {
  const paste = interfaz({app: 'excel-pegado-especial', resaltar: 'pegar', valores: {pegar: ['Todo', 'Valores', 'Formatos']},
    elegir: {pegar: 'Valores'}, descripcion: 'Pegado especial con Valores elegido.'}, context);
  assert.deepEqual(paste.zonas.map(zone => zone.id), ['barra-de-titulo', 'pegar', 'transponer', 'botones']);
  const pasted = render('interfaz', paste);
  assert.match(pasted, /Pegar \(Paste\), en el centro del cuadro: Todo, Valores \(elegida\), Formatos\. Resaltada\./);
  assert.match(pasted, /Transponer \(Transpose\), debajo de la lista: ☐ Transponer\./);
  const replace = interfaz({app: 'excel-buscar-y-reemplazar', resaltar: ['buscar', 'reemplazar-con'],
    valores: {'pestanas-del-cuadro': ['Buscar', 'Reemplazar'], buscar: 'cancelled', 'reemplazar-con': 'canceled'},
    elegir: {'pestanas-del-cuadro': 'Reemplazar'}, descripcion: 'Reemplazar cancelled por canceled.'}, context);
  const replaced = render('interfaz', replace);
  // Cada cuadro de texto lleva su rótulo visible, como en Excel.
  assert.match(replaced, /Buscar:<\/span><span[^>]*>cancelled</);
  assert.match(replaced, /Reemplazar con \(Replace with\), debajo del cuadro Buscar: canceled\. Resaltada\./);
  // Las casillas solo se dibujan al desplegar Opciones >>.
  assert.match(replaced, /Botón Opciones \(Options button\), debajo de los cuadros de texto: Opciones &gt;&gt;\./);
  assert.doesNotMatch(replaced, /Coincidir/);
  const options = render('interfaz', interfaz({app: 'excel-buscar-y-reemplazar', resaltar: 'opciones',
    valores: {'boton-opciones': 'Opciones <<', opciones: ['☐ Coincidir mayúsculas y minúsculas', '☑ Coincidir con el contenido de toda la celda']}, descripcion: 'Opciones desplegadas.'}, context));
  assert.match(options, /Opciones \(Options\), [^:]+: ☐ Coincidir mayúsculas y minúsculas, ☑ Coincidir con el contenido de toda la celda\. Resaltada\./);
  // Un botón de la cinta que actúa sin lista, como Relleno rápido.
  const button = interfaz({app: 'excel-menu', resaltar: 'boton', valores: {cinta: ['Inicio', 'Datos'], boton: 'Relleno rápido'},
    elegir: {cinta: 'Datos'}, descripcion: 'El botón Relleno rápido en Datos.'}, context);
  assert.equal(button.zonas.find(zone => zone.id === 'lista').valor, null);
  assert.doesNotMatch(render('interfaz', button), /Lista desplegable/);
  // El controlador de relleno se dibuja en la última celda de la selección y se cuenta en el texto alternativo.
  const fill = interfaz({app: 'excel', hoja: {datos: [['1'], ['2'], ['']], mostrar: 'A1:A3', seleccionar: 'A1:A2', relleno: true}, descripcion: 'Dos números.'}, context);
  const filled = render('interfaz', fill);
  assert.match(filled, /data-fill-handle="true">2</);
  assert.match(filled, /el controlador de relleno, un cuadrito, está en la esquina inferior derecha de A2/);
  // La propuesta en gris de Relleno rápido se marca por celda y se dice en el texto alternativo.
  const preview = render('interfaz', interfaz({app: 'excel', hoja: {datos: [['ana'], ['luis'], ['eva']], mostrar: 'A1:A3', seleccionar: 'A2', propuesta: 'A3'}, descripcion: 'Propuesta.'}, context));
  assert.match(preview, /data-suggested="true">eva</);
  assert.match(preview, /A3 se ve en gris: es lo que Excel propone y aún no está escrito/);
  assert.throws(() => interfaz({app: 'excel', hoja: {datos: [['a'], ['b']], mostrar: 'A1:A1', seleccionar: 'A1', propuesta: 'A2'}, descripcion: 'x'}, context), /todas las celdas de hoja\.propuesta/);
  // Una tabla de Excel marca sus encabezados con el botón de filtro y alterna el tono de las filas.
  const table = interfaz({app: 'excel', hoja: {datos: [['qty', 'price'], ['2', '100'], ['1', '300'], ['3', '100'], ['', '']], mostrar: 'A1:B5', seleccionar: 'A2', tabla: 'A1:B4'}, descripcion: 'Una tabla.'}, context);
  assert.deepEqual(table.hoja.rows.map(row => row.cells[0].tabla), ['encabezado', 'banda', 'fila', 'banda', null]);
  const drawn = render('interfaz', table);
  assert.match(drawn, /data-table="encabezado">qty<span[^>]*>▾<\/span>/);
  assert.match(drawn, /A1:B4 es una tabla de Excel: su primera fila lleva los encabezados, cada uno con un botón de filtro \(▾\), y las filas alternan dos tonos/);
  assert.throws(() => interfaz({app: 'excel', hoja: {datos: [['a'], ['b']], mostrar: 'A1:A2', seleccionar: 'A1', tabla: 'C1:C2'}, descripcion: 'x'}, context), /alguna celda de hoja\.tabla/);
  assert.throws(() => interfaz({app: 'excel', hoja: {datos: [['a']], mostrar: 'A1:A1', seleccionar: 'A1', tabla: 'tSales'}, descripcion: 'x'}, context), /rango de la tabla de Excel/);
  // Una celda con su botón de lista, como el total de una tabla al seleccionarlo.
  const total = render('interfaz', interfaz({app: 'excel', hoja: {datos: [['amount'], ['200'], ['2100']], mostrar: 'A1:A3', seleccionar: 'A3', tabla: 'A1:A3', lista: 'A3'}, descripcion: 'Total.'}, context));
  assert.match(total, /data-table="fila">2100<span[^>]*>▾<\/span>/);
  assert.match(total, /A3 lleva a su derecha el botón de su lista \(▾\)/);
  assert.throws(() => interfaz({app: 'excel', hoja: {datos: [['a']], mostrar: 'A1:A1', seleccionar: 'A1', lista: 'B1'}, descripcion: 'x'}, context), /celda visible/);
  // Los cuadros de las tablas: Crear tabla y la pestaña Diseño de tabla.
  const create = render('interfaz', interfaz({app: 'excel-crear-tabla', resaltar: 'rango', valores: {rango: '=$A$1:$I$9'}, descripcion: 'Crear tabla.'}, context));
  assert.match(create, /¿Dónde están los datos de la tabla\?<\/span><span[^>]*>=\$A\$1:\$I\$9</);
  assert.match(create, /La tabla tiene encabezados \(My table has headers\), debajo del rango: ☑ La tabla tiene encabezados\./);
  const design = interfaz({app: 'excel-diseno-de-tabla', resaltar: 'nombre-de-tabla', valores: {'nombre-de-tabla': 'tSales'}, elegir: {}, descripcion: 'Diseño de tabla.'}, context);
  assert.equal(design.zonas.find(zone => zone.id === 'nombre-de-tabla').valor, 'tSales');
  assert.match(render('interfaz', design), /Opciones de estilo de tabla \(Table Style Options\), a la derecha: ☑ Fila de encabezado, ☐ Fila de totales/);
});

test('interfaz · ordenar y filtrar: el embudo, el menú del encabezado y los cuadros de Excel', () => {
  const datos = [['status', 'amount'], ['completed', '200'], ['cancelled', '600'], ['pending', '300']];
  const hoja = {datos, mostrar: 'A1:B4', seleccionar: 'A1', tabla: 'A1:B4', ocultas: [3, 4]};
  const filtered = render('interfaz', interfaz({app: 'excel', hoja: {...hoja, filtro: 'A1'}, descripcion: 'Un filtro.'}, context));
  // Solo la columna filtrada cambia su botón ▾ por un embudo, y se dice en el texto alternativo.
  assert.match(filtered, /data-table="encabezado">status<span[^>]*data-filtered="true"[^>]*><svg/);
  assert.match(filtered, /data-table="encabezado">amount<span[^>]*>▾</);
  assert.match(filtered, /el botón de A1 muestra un embudo porque esa columna tiene un filtro/);
  assert.match(filtered, /Filas ocultas: 3, 4\./);
  // Los dos tonos alternan entre las filas visibles.
  const bands = interfaz({app: 'excel', hoja: {...hoja, datos: [...datos, ['completed', '300']], mostrar: 'A1:B5', tabla: 'A1:B5'}, descripcion: 'Dos filas visibles.'}, context);
  assert.deepEqual(bands.hoja.rows.map(row => [row.number, row.cells[0].tabla]), [[1, 'encabezado'], [2, 'banda'], [5, 'fila']]);
  const both = render('interfaz', interfaz({app: 'excel', hoja: {...hoja, filtro: ['A1', 'B1']}, descripcion: 'Dos filtros.'}, context));
  assert.match(both, /los botones de A1 y B1 muestran un embudo porque esas columnas tienen un filtro/);
  for (const filtro of ['A2', 'C1', 'status']) {
    assert.throws(() => interfaz({app: 'excel', hoja: {...hoja, filtro}, descripcion: 'x'}, context), /encabezado visible de una columna de hoja\.tabla/);
  }
  // El menú solo dibuja Borrar filtro y las condiciones abiertas si la ficha los escribe.
  const menu = {app: 'excel-filtro', resaltar: 'valores', valores: {valores: ['☐ (Seleccionar todo)', '☐ cancelled', '☑ completed', '☐ pending']}, descripcion: 'Menú.'};
  const closed = render('interfaz', interfaz(menu, context));
  assert.match(closed, /Lista de valores \(List of values\), debajo, con una casilla por valor: ☐ \(Seleccionar todo\), ☐ cancelled, ☑ completed, ☐ pending\./);
  assert.doesNotMatch(closed, /Borrar filtro|Mayor o igual/);
  const submenu = render('interfaz', interfaz({...menu, valores: {condiciones: 'Filtros de número ▸', submenu: ['Es igual a…', 'Mayor o igual que…']}, elegir: {submenu: 'Mayor o igual que…'}}, context));
  assert.match(submenu, /Mayor o igual que… \(elegida\)/);
  // Los cuadros que abren esas opciones.
  const custom = {app: 'excel-autofiltro-personalizado', valores: {columna: 'amount', 'primera-condicion': ['es mayor o igual a', '200']}, descripcion: 'Condición.'};
  const one = render('interfaz', interfaz(custom, context));
  assert.match(one, /Mostrar las filas en las cuales:<\/span><span[^>]*>amount</);
  assert.doesNotMatch(one, /data-zone="segunda-condicion"/);
  assert.match(render('interfaz', interfaz({app: 'excel-diez-mejores', valores: {mostrar: ['superiores', '2', 'elementos']}, descripcion: 'Dos mejores.'}, context)),
    /Mostrar \(Show\), en el centro del cuadro: superiores, 2, elementos\./);
  const levels = {app: 'excel-ordenar', valores: {'primer-nivel': ['order_date', 'Valores de celda', 'De más antiguos a más recientes']}, descripcion: 'Un nivel.'};
  assert.doesNotMatch(render('interfaz', interfaz(levels, context)), /Luego por/);
  assert.match(render('interfaz', interfaz({...levels, valores: {...levels.valores, 'segundo-nivel': ['order_id', 'Valores de celda', 'De menor a mayor']}}, context)), /Luego por/);
  assert.match(render('interfaz', interfaz({app: 'excel-filtro-avanzado', valores: {'rango-de-la-lista': '$A$1:$A$5', 'registros-unicos': '☑ Solo registros únicos'}, descripcion: 'Únicos.'}, context)),
    /Rango de la lista:<\/span><span[^>]*>\$A\$1:\$A\$5<[\s\S]*☑ Solo registros únicos/);
  assert.match(render('interfaz', interfaz({app: 'excel-advertencia-al-ordenar', valores: {accion: ['○ Ampliar la selección', '◉ Continuar con la selección actual']}, descripcion: 'Aviso.'}, context)),
    /¿Qué desea hacer\? \(What do you want to do\?\), en el centro del aviso: ○ Ampliar la selección, ◉ Continuar con la selección actual\./);
});

test('interfaz · limpiar datos: Quitar duplicados y cada paso de Texto en columnas', () => {
  const duplicados = render('interfaz', interfaz({app: 'excel-quitar-duplicados', valores: {columnas: ['☐ lead_id', '☑ email', '☐ source']}, descripcion: 'Solo email.'}, context));
  assert.match(duplicados, /Columnas \(Columns\), en el centro, con una casilla por columna: ☐ lead_id, ☑ email, ☐ source\./);
  // El asistente dibuja solo las zonas del paso que escribe la ficha.
  const paso = {app: 'excel-texto-en-columnas', descripcion: 'Un paso.'};
  const segundo = render('interfaz', interfaz({...paso, valores: {separadores: ['☐ Coma', '☑ Otro: -'], 'vista-previa': ['C1', 'MX', 'Online']}}, context));
  assert.match(segundo, /Separadores \(Delimiters\), en el centro del paso 2: ☐ Coma, ☑ Otro: -\./);
  assert.match(segundo, /Vista previa de los datos \(Data preview\), encima de los botones: C1, MX, Online\./);
  assert.doesNotMatch(segundo, /data-zone="(tipo|formato|destino)"/);
  const tercero = render('interfaz', interfaz({...paso, valores: {formato: ['◉ General', '○ Texto'], destino: '$A$1'}}, context));
  assert.match(tercero, /Destino:<\/span><span[^>]*>\$A\$1</);
  assert.doesNotMatch(tercero, /data-zone="(tipo|separadores|vista-previa)"/);
});

test('interfaz · validar datos: el cuadro, el aviso y la lista de una celda', () => {
  // El cuadro dibuja solo las zonas de la regla y de la pestaña que escribe la ficha.
  const cuadro = {app: 'excel-validacion-de-datos', descripcion: 'Una regla.'};
  const pestanas = ['Configuración', 'Mensaje de entrada', 'Mensaje de error'];
  const lista = render('interfaz', interfaz({...cuadro, valores: {pestanas, permitir: 'Lista', origen: 'completed,cancelled,pending'}, elegir: {pestanas: 'Configuración'}}, context));
  assert.match(lista, /Pestañas del cuadro \(Dialog tabs\), debajo de la barra de título: Configuración \(elegida\), Mensaje de entrada, Mensaje de error\./);
  assert.match(lista, /Origen:<\/span><span[^>]*>completed,cancelled,pending</);
  assert.doesNotMatch(lista, /data-zone="(minimo|maximo|fecha-inicial|formula|estilo)"/);
  const limites = render('interfaz', interfaz({...cuadro, valores: {permitir: 'Número entero', datos: 'entre', minimo: '1', maximo: '100'}}, context));
  assert.match(limites, /Mínimo \(Minimum\), debajo de Datos: 1\./);
  assert.match(limites, /Máximo \(Maximum\), debajo de Mínimo: 100\./);
  const error = render('interfaz', interfaz({...cuadro, valores: {pestanas, estilo: 'Detener', titulo: 'Cantidad no válida', 'mensaje-de-error': 'De 1 a 100.'}, elegir: {pestanas: 'Mensaje de error'}}, context));
  assert.match(error, /Estilo:<\/span><span[^>]*>Detener</);
  assert.doesNotMatch(error, /data-zone="(permitir|origen)"/);
  const aviso = render('interfaz', interfaz({app: 'excel-aviso-de-validacion', valores: {mensaje: 'De 1 a 100.'}, descripcion: 'Aviso.'}, context));
  assert.match(aviso, /Botones \(Buttons\), abajo del aviso: Reintentar, Cancelar, Ayuda\./);
  const abierta = render('interfaz', interfaz({app: 'excel-lista-en-celda', valores: {celda: 'pending ▾', lista: ['completed', 'cancelled', 'pending']}, descripcion: 'Lista.'}, context));
  assert.match(abierta, /Lista desplegable \(Drop-down list\), debajo de la celda, al pulsar ▾: completed, cancelled, pending\./);
});

test('interfaz · formato condicional: colores, barras, escala, iconos y los cuadros de las reglas', () => {
  const hoja = {datos: [['amount'], ['100'], ['300'], ['600'], ['200']], mostrar: 'A1:A5', seleccionar: 'A1'};
  const draw = extra => interfaz({app: 'excel', hoja: {...hoja, ...extra}, descripcion: 'Importes.'}, context);
  // Cada celda pintada lleva su color y se nombra en el texto alternativo.
  const colores = render('interfaz', draw({formato: {rojo: ['A4'], amarillo: ['A3']}}));
  assert.match(colores, /data-format="rojo"[^>]*>600</);
  assert.match(colores, /data-format="amarillo"[^>]*>300</);
  assert.match(colores, /; con formato rojo: A4; con formato amarillo: A3\./);
  assert.throws(() => draw({formato: {azul: ['A4']}}), /Los colores son rojo, amarillo, verde/);
  assert.throws(() => draw({formato: {rojo: ['A9']}}), /todas las celdas de hoja\.formato\.rojo/);
  assert.throws(() => draw({formato: {rojo: ['A3:A4'], verde: ['A4']}}), /A4 está dos veces/);
  // La barra guarda la proporción con el mayor; los iconos cortan en el 33 % y el 67 % del camino del menor al mayor.
  const barras = draw({barras: 'A2:A5'}), iconos = draw({iconos: 'A2:A5'}), escala = draw({escala: 'A2:A5'});
  const cell = (result, field) => result.hoja.rows.slice(1).map(row => row.cells[0].dibujo[field]);
  assert.deepEqual(cell(barras, 'barra'), [16.7, 50, 100, 33.3]);
  assert.deepEqual(cell(iconos, 'icono'), ['↓', '→', '↑', '↓']);
  // La mediana de 100, 200, 300 y 600 es 250: el amarillo queda entre 200 y 300.
  assert.deepEqual(cell(escala, 'escala'), ['#f8696b', '#e9e583', '#63be7b', '#fdc07c']);
  assert.match(render('interfaz', barras), /width:16\.7%[^>]*><\/span>100[\s\S]*A2:A5 lleva barras de datos, más largas cuanto mayor es el número/);
  assert.match(render('interfaz', iconos), /flechas: A2 hacia abajo, A3 de lado, A4 hacia arriba, A5 hacia abajo/);
  assert.match(render('interfaz', escala), /background-color:#63be7b[^>]*>600[\s\S]*una escala de color, del rojo del menor al verde del mayor/);
  assert.throws(() => draw({barras: 'A1:A5'}), /rango visible con números/);
  assert.throws(() => draw({iconos: 'A2:A2'}), /números distintos/);
  // Los cuadros que crean y administran las reglas.
  const resaltar = render('interfaz', interfaz({app: 'excel-regla-para-resaltar', valores: {valor: '300'}, descripcion: 'Mayor que 300.'}, context));
  assert.match(resaltar, /Valor \(Value\), a la izquierda: 300\./);
  assert.match(resaltar, /con<\/span><span[^>]*>Relleno rojo claro con texto rojo oscuro</);
  const nueva = render('interfaz', interfaz({app: 'excel-nueva-regla-de-formato', valores: {formula: '=$G2="cancelled"'}, descripcion: 'Una fórmula.'}, context));
  assert.match(nueva, /Dar formato a los valores donde esta fórmula sea verdadera:<\/span><span[^>]*>=\$G2=&quot;cancelled&quot;</);
  const una = {app: 'excel-administrador-de-reglas', valores: {'regla-1': ['Valor de celda > 250', 'relleno amarillo'], 'rango-1': '=$I$2:$I$9'}, descripcion: 'Una regla.'};
  assert.match(render('interfaz', interfaz(una, context)), /Se aplica a \(Applies to\), a la derecha de la primera regla: =\$I\$2:\$I\$9\./);
  assert.doesNotMatch(render('interfaz', interfaz(una, context)), /data-zone="(regla-2|rango-2)"/);
  assert.match(render('interfaz', interfaz({...una, valores: {...una.valores, 'regla-2': 'Valor de celda > 500'}}, context)), /Segunda regla \(Second rule\), debajo de la primera regla: Valor de celda &gt; 500\./);
});

test('interfaz · tablas dinámicas: la cuadrícula, el panel de campos, los menús y los cuadros', () => {
  const datos = [['channel', 'Online'], ['', ''], ['Etiquetas de fila', 'Suma de amount'], ['⊟ 2026', ''], ['  ene', '600'], ['Total general', '600']];
  const draw = (rows, extra) => interfaz({app: 'excel', hoja: {datos: rows, mostrar: 'A1:B6', seleccionar: 'B1', ...extra}, descripcion: 'Un resumen.'}, context);
  const resumen = draw(datos, {dinamica: 'A3:B6', lista: 'B1'});
  // Cada celda guarda su papel, y las de fuera ninguno: los archivos generados de las demás hojas no cambian.
  assert.deepEqual(resumen.hoja.rows.map(row => row.cells.map(cell => cell.dinamica)),
    [[undefined, undefined], [undefined, undefined], ['encabezado', 'encabezado'], ['grupo', 'grupo'], ['rotulo', 'valor'], ['total', 'total']]);
  assert.deepEqual(resumen.hoja.rows.map(row => row.cells.map(cell => cell.lista)), [[false, true], [false, false], [true, false], [false, false], [false, false], [false, false]]);
  assert.equal('dinamica' in draw(datos, {}).hoja, false);
  assert.equal('dinamica' in draw(datos, {}).hoja.rows[2].cells[0], false);
  assert.match(render('interfaz', resumen), /A3:B6 es una tabla dinámica: sus encabezados y su total general van en negrita sobre un fondo azul/);
  // «Etiquetas de columna» ocupa las celdas vacías de su derecha.
  const cruce = [['Suma de amount', 'Etiquetas de columna', ''], ['Etiquetas de fila', 'Online', 'Total general'], ['completed', '800', '800'], ['Total general', '800', '800']];
  const cruzada = draw(cruce, {mostrar: 'A1:C4', seleccionar: 'A1', dinamica: 'A1:C4'});
  assert.deepEqual(cruzada.hoja.rows[0].cells.map(cell => [cell.ref, cell.ocupa]), [['A1', undefined], ['B1', 2]]);
  assert.match(render('interfaz', cruzada), /<td colSpan="2" data-pivot="encabezado"/);
  assert.throws(() => draw(datos, {dinamica: 'A3:B9'}), /todas las celdas de hoja\.dinamica/);
  assert.throws(() => draw(datos, {dinamica: 'A4:B6'}), /escribe «Etiquetas de fila»/);
  // El panel dibuja siempre las cuatro áreas, también vacías; la lista de campos, solo si se escribe.
  const panel = {app: 'excel-campos-de-tabla-dinamica', valores: {filas: 'status', valores: 'Suma de amount'}, descripcion: 'El panel de campos.'};
  const areas = render('interfaz', interfaz(panel, context));
  for (const id of ['filtros', 'columnas', 'filas', 'valores']) assert.match(areas, new RegExp(`data-zone="${id}"`));
  assert.doesNotMatch(areas, /data-zone="campos"/);
  assert.match(areas, /Filas \(Rows\), debajo de Filtros: status\./);
  // Crear una tabla dinámica y cambiar su origen comparten el cuadro: el segundo no pregunta dónde colocarla.
  const crear = render('interfaz', interfaz({app: 'excel-crear-tabla-dinamica', valores: {rango: 'tSales', destino: ['◉ Nueva hoja de cálculo', '○ Hoja de cálculo existente']}, descripcion: 'Crear.'}, context));
  assert.match(crear, /Tabla o rango \(Table\/Range\), debajo de la barra de título: tSales\./);
  assert.match(crear, /data-zone="destino"/);
  assert.doesNotMatch(render('interfaz', interfaz({app: 'excel-crear-tabla-dinamica', valores: {rango: 'tSales'}, descripcion: 'Cambiar origen.'}, context)), /data-zone="(destino|ubicacion)"/);
  const menu = render('interfaz', interfaz({app: 'excel-menu-contextual', valores: {celda: 'B4', menu: ['Copiar', 'Resumir valores por ▸'], submenu: ['Suma', 'Promedio']},
    elegir: {menu: 'Resumir valores por ▸', submenu: 'Promedio'}, descripcion: 'El menú.'}, context));
  assert.match(menu, /Segundo menú \(Submenu\), a la derecha del primero, al elegir una opción con ▸: Suma, Promedio \(elegida\)\./);
  assert.doesNotMatch(render('interfaz', interfaz({app: 'excel-menu-contextual', valores: {celda: 'B4', menu: ['Actualizar']}, descripcion: 'El menú.'}, context)), /data-zone="submenu"/);
  assert.match(render('interfaz', interfaz({app: 'excel-agrupar', valores: {por: ['✓ Meses', 'Trimestres']}, descripcion: 'Agrupar.'}, context)), /Comenzar en \(Starting at\), debajo de la barra de título: \(lo rellena Excel\)\./);
  assert.match(render('interfaz', interfaz({app: 'excel-campo-calculado', valores: {nombre: 'Commission', formula: '=amount*0.10'}, descripcion: 'Un campo.'}, context)), /Fórmula:<\/span><span[^>]*>=amount\*0\.10</);
  assert.match(render('interfaz', interfaz({app: 'excel-insertar-segmentacion', valores: {campos: ['☐ status', '☑ channel']}, descripcion: 'Campos.'}, context)), /Campos \(Fields\), en el centro, con un cuadrito por campo: ☐ status, ☑ channel\./);
  assert.match(render('interfaz', interfaz({app: 'excel-segmentacion', valores: {campo: 'channel', botones: ['Online', 'Store']}, elegir: {botones: 'Online'}, descripcion: 'Botones.'}, context)), /uno por valor: Online \(elegida\), Store\./);
  assert.match(render('interfaz', interfaz({app: 'excel-escala-de-tiempo', valores: {campo: 'order_date', periodos: ['ENE', 'FEB']}, elegir: {periodos: 'FEB'}, descripcion: 'Meses.'}, context)), /Nivel de tiempo \(Time Level\), debajo del campo: MESES ▾\.[\s\S]*ENE, FEB \(elegida\)\./);
});

test('interfaz · gráficos: los cuadros de Excel y los minigráficos dentro de las celdas', () => {
  const insertar = {app: 'excel-insertar-grafico', valores: {tipos: ['Columna', 'Línea', 'Combinado']}, elegir: {tipos: 'Combinado'}, descripcion: 'Insertar un gráfico.'};
  const cuadro = render('interfaz', interfaz(insertar, context));
  assert.match(cuadro, /Tipos de gráfico \(Chart Types\), a la izquierda del cuadro: Columna, Línea, Combinado \(elegida\)\./);
  assert.doesNotMatch(cuadro, /data-zone="(subtipo|series)"/);
  assert.match(render('interfaz', interfaz({...insertar, valores: {series: ['actual: Columna agrupada', 'rate: Línea, ☑ Eje secundario']}, elegir: undefined}, context)), /data-zone="series"/);
  const elementos = render('interfaz', interfaz({app: 'excel-elementos-de-grafico', valores: {elementos: ['☑ Ejes', '☐ Leyenda ▸'], submenu: ['Derecha', 'Inferior']}, descripcion: 'Elementos.'}, context));
  assert.match(elementos, /Elementos de gráfico \(Chart Elements\), a la derecha del gráfico seleccionado/);
  assert.match(elementos, /a la derecha de un elemento, al pulsar su flecha ▸: Derecha, Inferior\./);
  assert.match(render('interfaz', interfaz({app: 'excel-panel-de-formato', valores: {opciones: ['◉ Ancho del rango: 200']}, descripcion: 'El panel.'}, context)), /Opciones \(Options\), dentro de la sección: ◉ Ancho del rango: 200\./);
  assert.match(render('interfaz', interfaz({app: 'excel-crear-minigraficos', valores: {'rango-de-datos': 'B2:C3'}, descripcion: 'Crear.'}, context)), /Rango de datos:<\/span><span[^>]*>B2:C3</);
  // Cada minigráfico usa su propia escala o, con igual: true, la de todo el grupo.
  const datos = [['canal', 'ene', 'feb', ''], ['Online', '800', '600', ''], ['Store', '300', '400', '']];
  const hoja = minigraficos => interfaz({app: 'excel', hoja: {datos, mostrar: 'A1:D3', seleccionar: 'D2', minigraficos}, descripcion: 'Dos canales.'}, context);
  const grupo = {celdas: 'D2:D3', datos: 'B2:C3', tipo: 'linea'};
  const minis = result => result.hoja.rows.slice(1).map(row => row.cells[3].dibujo.mini).map(({min, max}) => [min, max]);
  assert.deepEqual(minis(hoja(grupo)), [[600, 800], [300, 400]]);
  assert.deepEqual(minis(hoja({...grupo, igual: true})), [[300, 800], [300, 800]]);
  const html = render('interfaz', hoja({...grupo, marcadores: true}));
  assert.match(html, /D2:D3 lleva minigráficos de líneas con los números de B2:C3, cada uno con su propia escala/);
  assert.equal(html.match(/<circle/g).length, 4);
  assert.equal('minigraficos' in hoja(undefined).hoja, false);
  assert.match(render('interfaz', hoja({...grupo, tipo: 'columna'})), /<rect/);
  assert.throws(() => hoja({...grupo, celdas: 'A2:A3'}), /cada celda está vacía/);
  assert.throws(() => hoja({...grupo, datos: 'A2:C3'}), /al menos dos números/);
  assert.throws(() => hoja({...grupo, tipo: 'barra'}), /Los tipos son linea, columna y ganancias/);
});

test('interfaz · Herramientas para análisis: activar el complemento, elegir la herramienta y rellenar Regresión', () => {
  assert.match(render('interfaz', interfaz({app: 'excel-complementos', valores: {complementos: ['☑ Herramientas para análisis', '☐ Solver']}, descripcion: 'Activar.'}, context)),
    /Complementos disponibles \(Add-ins available\), en el centro, con un cuadrito por complemento: ☑ Herramientas para análisis, ☐ Solver\./);
  assert.match(render('interfaz', interfaz({app: 'excel-analisis-de-datos', valores: {funciones: ['Media móvil', 'Regresión']}, elegir: {funciones: 'Regresión'}, descripcion: 'Elegir.'}, context)),
    /Funciones para análisis \(Analysis Tools\), en el centro, una lista: Media móvil, Regresión \(elegida\)\./);
  const cuadro = {app: 'excel-regresion', valores: {'rango-y': '$B$1:$B$6', 'rango-x': '$A$1:$A$6', rotulos: '☑ Rótulos'}, descripcion: 'Los dos rangos.'};
  const html = render('interfaz', interfaz(cuadro, context));
  assert.match(html, /Rango Y de entrada:<\/span><span[^>]*>\$B\$1:\$B\$6<[\s\S]*Rango X de entrada:<\/span><span[^>]*>\$A\$1:\$A\$6</);
  assert.match(html, /Rótulos \(Labels\), debajo de los rangos: ☑ Rótulos\./);
  assert.doesNotMatch(html, /data-zone="salida"/);
  assert.match(render('interfaz', interfaz({...cuadro, valores: {...cuadro.valores, salida: ['○ Rango de salida', '◉ En una hoja nueva']}}, context)), /data-zone="salida"/);
});

test('interfaz · análisis de hipótesis: Buscar objetivo, escenarios, Tabla de datos y Solver', () => {
  const dibuja = (app, valores, elegir) => render('interfaz', interfaz({app, ...(valores && {valores}), ...(elegir && {elegir}), descripcion: 'Un cuadro.'}, context));
  const objetivo = dibuja('excel-buscar-objetivo', {'definir-la-celda': 'B7', 'con-el-valor': '300', 'cambiando-la-celda': 'B1'});
  assert.match(objetivo, /Definir la celda:<\/span><span[^>]*>B7<[\s\S]*Con el valor:<\/span><span[^>]*>300<[\s\S]*Cambiando la celda:<\/span><span[^>]*>B1</);
  // Un campo sin escribir se dibuja vacío, como al abrir el cuadro.
  assert.match(dibuja('excel-buscar-objetivo'), /data-zone="con-el-valor"/);
  assert.match(dibuja('excel-estado-de-la-busqueda', {mensaje: 'Ha encontrado una solución.', 'valor-del-objetivo': '300', 'valor-actual': '300'}), /Valor actual \(Current value\), debajo de Valor del objetivo: 300\./);
  const administrador = dibuja('excel-administrador-de-escenarios', {escenarios: ['Base', 'Alto'], 'celdas-cambiantes': 'B1:B2'}, {escenarios: 'Alto'});
  assert.match(administrador, /Escenarios \(Scenarios\), a la izquierda, una lista: Base, Alto \(elegida\)\./);
  assert.match(administrador, /: Mostrar, Cerrar\./);
  assert.doesNotMatch(administrador, /data-zone="comentario"/);
  assert.match(dibuja('excel-agregar-escenario', {nombre: 'Base', 'celdas-cambiantes': 'B1:B2'}), /Nombre del escenario \(Scenario name\), debajo de la barra de título: Base\./);
  assert.match(dibuja('excel-valores-del-escenario', {valores: ['$B$1: 10', '$B$2: 50']}), /\$B\$1: 10, \$B\$2: 50\.[\s\S]*Aceptar, Cancelar, Agregar\./);
  assert.match(dibuja('excel-resumen-del-escenario', {'celdas-de-resultado': 'B7'}), /Tipo de informe \(Report type\)[^<]*: ◉ Resumen, ○ Informe de tabla dinámica de escenario\./);
  const tabla = dibuja('excel-tabla-de-datos', {'celda-de-entrada-columna': '$B$1'});
  assert.match(tabla, /Celda de entrada \(columna\):<\/span><span[^>]*>\$B\$1</);
  assert.match(tabla, /data-zone="celda-de-entrada-fila"/);
  const solver = dibuja('excel-solver', {objetivo: '$D$4', variables: '$B$2:$B$3', restricciones: ['$C$2 <= 40', '$B$2:$B$3 = entero'], metodo: 'Simplex LP ▾'});
  assert.match(solver, /Establecer objetivo:<\/span><span[^>]*>\$D\$4<[\s\S]*◉ Máx/);
  assert.match(solver, /Sujeto a las restricciones \(Subject to the Constraints\), en el centro, una lista: \$C\$2 (<=|&lt;=) 40, \$B\$2:\$B\$3 = entero\./);
  assert.match(dibuja('excel-agregar-restriccion', {referencia: '$C$2', restriccion: '40'}), /Relación \(Relationship\), en el centro, una lista desplegable: (<=|&lt;=) ▾\./);
  assert.match(dibuja('excel-resultados-de-solver', {mensaje: 'Solver encontró una solución.'}), /◉ Conservar solución de Solver, ○ Restaurar valores originales\./);
});

test('interfaz · importar: Guardar como, vista previa, Navegador, panel, origen, base de datos y Editor de Power Query', () => {
  const dibuja = (app, valores, elegir) => render('interfaz', interfaz({app, valores, ...(elegir && {elegir}), descripcion: 'Una maqueta de prueba.'}, context));
  const guardar = dibuja('excel-guardar-como', {carpeta: 'Documentos', 'nombre-de-archivo': 'products', tipo: 'CSV UTF-8 (delimitado por comas)'});
  assert.match(guardar, /Tipo \(Save as type\), debajo del nombre de archivo: CSV UTF-8 \(delimitado por comas\)\.[\s\S]*Guardar, Cancelar\./);
  assert.doesNotMatch(guardar, /data-zone="nueva-carpeta"/);
  const previa = {'barra-de-titulo': 'products.csv', origen: '65001: Unicode (UTF-8)', delimitador: 'Coma', 'vista-previa': ['id │ precio', 'P1 │ 100']};
  const html = dibuja('excel-importar-texto', previa);
  assert.match(html, /Delimitador \(Delimiter\), junto a Origen de archivo: Coma\./);
  assert.match(html, /Botones \(Buttons\), abajo de la ventana: Cargar, Transformar datos, Cancelar\./);
  assert.doesNotMatch(html, /data-zone="archivo-de-ejemplo"/);
  assert.match(dibuja('excel-importar-texto', {...previa, 'archivo-de-ejemplo': 'Primer archivo'}), /data-zone="archivo-de-ejemplo"/);
  assert.match(dibuja('excel-navegador', {objetos: ['tProducts', 'Products'], 'vista-previa': ['P1 …']}, {objetos: 'tProducts'}),
    /Lista de objetos \(Display Options list\), a la izquierda: tProducts \(elegida\), Products\./);
  assert.match(dibuja('excel-consultas-y-conexiones', {'pestanas-del-panel': ['Consultas', 'Conexiones'], lista: ['products · 3 filas cargadas.']}, {'pestanas-del-panel': 'Consultas'}),
    /Consultas \(elegida\), Conexiones\.[\s\S]*Lista de consultas \(Queries list\), debajo de las pestañas: products · 3 filas cargadas\./);
  assert.match(dibuja('excel-origen-de-datos', {origenes: ['products.csv'], botones: ['Cambiar origen…', 'Editar permisos…', 'Cerrar']}, {botones: 'Cambiar origen…'}), /Cambiar origen… \(elegida\), Editar permisos…, Cerrar\./);
  const sql = dibuja('excel-conectar-base-de-datos', {servidor: 'tienda-srv', 'base-de-datos': 'comercio'});
  assert.match(sql, /Servidor:<\/span><span[^>]*>tienda-srv</);
  assert.doesNotMatch(sql, /data-zone="(dsn|usuario|contrasena)"/);
  assert.match(dibuja('excel-conectar-base-de-datos', {dsn: 'tienda'}), /Nombre del origen de datos \(DSN\) \(Data source name \(DSN\)\), en el cuadro Desde ODBC: tienda\./);
});

test('interfaz · la vista previa del Editor de Power Query lleva nombres, tipos y filas numeradas', () => {
  const dibuja = (vista, extra = {}) => render('interfaz', interfaz({app: 'excel-editor-de-power-query', vista, descripcion: 'La vista previa.', ...extra}, context));
  const html = dibuja({columnas: {order_id: 'entero', order_date: 'fecha', country: 'texto', tCustomers: 'tabla'}, filas: [[101, '05/01/2026', null, 'Table'], [102, 'Error', 'Spain', 'Table']], elegir: 'country'},
    {valores: {menu: ['123 Número entero', 'ABC Texto'], pasos: ['Origen', 'Tipo cambiado'], estado: '4 columnas, 2 filas'}, elegir: {menu: 'ABC Texto'}});
  // El icono del tipo acompaña al nombre, y el nombre puede partirse tras el guion bajo para caber en un celular.
  assert.match(html, /<th><span class="type">123<\/span> order_<wbr\/>id/);
  assert.equal(html.match(/<svg viewBox="0 0 16 14"/g).length, 2);
  assert.match(html, /<th data-chosen="true"><span class="type">ABC<\/span> country/);
  assert.match(html, /<td data-type="texto" data-kind="nulo" data-chosen="true">null<\/td>/);
  assert.match(html, /<td data-type="fecha" data-kind="error">Error<\/td>/);
  assert.match(html, /<td data-type="tabla" data-kind="enlace">Table<\/td>/);
  assert.match(html, /Vista previa de los datos \(Data preview\), en el centro de la ventana: columnas order_id, de tipo Número entero; order_date, de tipo Fecha; country, de tipo Texto \(elegida\); tCustomers, de tipo Tabla; fila 1: 101, 05\/01\/2026, null, Table; fila 2: 102, Error, Spain, Table\./);
  assert.match(html, /Menú de la columna \(Column menu\)[^<]*: 123 Número entero, ABC Texto \(elegida\)\./);
  // Sin vista, la zona no se dibuja, y las zonas opcionales tampoco.
  const solo = render('interfaz', interfaz({app: 'excel-editor-de-power-query', valores: {pasos: ['Origen']}, descripcion: 'Solo los pasos.'}, context));
  assert.doesNotMatch(solo, /data-zone="(vista-previa|consultas|formula|estado|lista|menu)"/);
  assert.throws(() => dibuja({columnas: {a: 'número'}, filas: []}), /El tipo «número» de «a» no existe/);
  assert.throws(() => dibuja({columnas: {a: 'texto'}, filas: [[1, 2]]}), /La fila 1 de vista.filas necesita 1 valores/);
  assert.throws(() => dibuja({columnas: {a: 'texto'}, filas: [], elegir: 'b'}), /«b» no está en vista.columnas/);
  assert.throws(() => interfaz({app: 'excel', vista: {columnas: {a: 'texto'}, filas: []}, descripcion: 'x'}, context), /no tiene vista previa/);
});

test('interfaz · los cuadros del Editor de Power Query dibujan sus campos con el rótulo de Excel', () => {
  const dibuja = (app, valores, elegir) => render('interfaz', interfaz({app, valores, ...(elegir ? {elegir} : {}), descripcion: 'Un cuadro.'}, context));
  assert.match(dibuja('excel-tipo-con-configuracion-regional', {'tipo-de-datos': 'Fecha', 'configuracion-regional': 'Inglés (Estados Unidos)'}), /Configuración regional \(Locale\), debajo del tipo de datos: Inglés \(Estados Unidos\)\./);
  const filas = dibuja('excel-filtrar-filas', {columna: 'amount', condicion: 'es mayor o igual que', 'clase-de-valor': 'Parámetro ▾', valor: 'minimo'});
  assert.match(filas, /Conservar las filas donde:<\/span><span[^>]*>amount</);
  assert.match(filas, /Valor \(Value\), a la derecha del botón: minimo\./);
  assert.doesNotMatch(filas, /data-zone="lista"/);
  assert.match(dibuja('excel-columna-personalizada', {nombre: 'neto', formula: '= [a] - [b]', 'columnas-disponibles': ['a', 'b']}), /Fórmula de columna personalizada \(Custom column formula\), debajo del nombre: = \[a\] - \[b\]\./);
  const condicional = dibuja('excel-columna-condicional', {nombre: 'talla', 'clausula-1': ['kilos', 'es mayor que', '10', 'grande'], 'de-lo-contrario': 'normal'});
  assert.match(condicional, /De lo contrario \(Else\), debajo de todas las cláusulas: normal\./);
  assert.doesNotMatch(condicional, /data-zone="clausula-2"/);
  assert.match(dibuja('excel-reemplazar-valores', {'valor-que-buscar': 'null', 'reemplazar-con': 'sin país'}), /Valor que buscar \(Value To Find\)[^<]*: null\./);
  const grupo = dibuja('excel-agrupar-por', {agrupacion: 'status', nombre: 'ventas', operacion: 'Suma', columna: 'amount'});
  assert.match(grupo, /Operación \(Operation\), a la derecha del nombre: Suma\./);
  assert.doesNotMatch(grupo, /data-zone="(segunda-agregacion|agregar-agregacion)"/);
  assert.match(dibuja('excel-combinar-consultas', {'primera-tabla': ['order_id', 'customer_id'], 'segunda-tabla': ['customer_id', 'name'], 'tipo-de-combinacion': 'Interna'},
    {'primera-tabla': 'customer_id', 'segunda-tabla': 'customer_id'}), /Primera tabla \(First table\), debajo de la barra de título: order_id, customer_id \(elegida\)\./);
  assert.match(dibuja('excel-anexar', {'primera-tabla': 'enero', 'segunda-tabla': 'febrero'}), /Cantidad de tablas \(Number of tables\)[^<]*: ◉ Dos tablas, ○ Tres o más tablas\./);
  assert.doesNotMatch(dibuja('excel-columna-dinamica', {'columna-de-valores': 'amount'}), /data-zone="funcion"/);
  assert.match(dibuja('excel-editor-avanzado', {consulta: 'ventas', codigo: ['let', '    Origen = 1', 'in', '    Origen']}), /<span class="item">    Origen = 1<\/span>/);
  assert.match(dibuja('excel-administrar-parametros', {lista: ['minimo'], nombre: 'minimo', tipo: 'Número decimal', 'valor-actual': '200'}), /Valor actual \(Current Value\)[^<]*: 200\./);
  assert.match(dibuja('excel-importar-datos', {como: ['◉ Tabla', '○ Crear solo conexión'], donde: ['◉ Nueva hoja de cálculo']}), /¿Dónde desea situar los datos\?/);
});

test('interfaz · con un rango, el cuadro de nombres de Excel muestra la celda activa', () => {
  const excel = interfaz({app: 'excel', hoja: {datos: [['Importe'], [200], [300]], mostrar: 'A1:A3', seleccionar: 'A2:A3'}, descripcion: 'Dos importes.'}, context);
  assert.equal(excel.zonas.find(zone => zone.id === 'cuadro-de-nombres').valor, 'A2');
  const html = render('interfaz', excel);
  assert.match(html, /<td data-selected="true" data-active-cell="true">200<\/td>/);
  assert.match(html, /<td data-selected="true">300<\/td>/);
});

test('interfaz · un botón de la cinta muestra su lista abierta y lo elegido', () => {
  const menu = interfaz({app: 'excel-menu', resaltar: ['boton', 'lista'],
    valores: {cinta: ['Archivo', 'Inicio', 'Vista'], boton: 'General ▾', lista: ['General', 'Moneda', 'Porcentaje']},
    elegir: {cinta: 'Inicio', lista: 'Moneda'}, descripcion: 'La lista de formatos de número con Moneda elegida.'}, context);
  const html = render('interfaz', menu);
  assert.match(html, /Cinta de opciones \(Ribbon\), debajo de la barra de título: Archivo, Inicio \(elegida\), Vista\./);
  assert.match(html, /Lista desplegable \(Drop-down list\), debajo del botón, al pulsarlo: General, Moneda \(elegida\), Porcentaje\. Resaltada\./);
  assert.match(html, /data-column="true"/);
});

test('texto · una fórmula corta en código no se parte en dos líneas', () => {
  assert.deepEqual(pieces('=(Sales!I2+Sales!I3)*90%'), [{text: '=(Sales!I2+Sales!I3)*90%', keep: true}]);
  assert.deepEqual(pieces('Main-Class: x'), [{text: 'Main-Class:', keep: true}, {text: ' ', keep: false}, {text: 'x', keep: false}]);
  // Lo que no es fórmula ni lleva guion sigue partiéndose donde haga falta.
  assert.deepEqual(pieces('Sales!I2:I5'), [{text: 'Sales!I2:I5', keep: false}]);
});

test('interfaz · la ventana de Power Pivot dibuja las tablas del modelo y las líneas que las relacionan', () => {
  const dibuja = (modelo, extra = {}) => render('interfaz', interfaz({app: 'excel-power-pivot', modelo, descripcion: 'El diagrama.', ...extra}, context));
  const tablas = {tCustomers: ['customer_id', 'country'], tSales: ['order_id', 'customer_id', 'product_id'], tProducts: ['product_id', 'category']};
  const relaciones = [['tSales.product_id', 'tProducts.product_id'], ['tSales.customer_id', 'tCustomers.customer_id']];
  const html = dibuja({tablas, relaciones}, {resaltar: 'diagrama', valores: {boton: 'Vista de diagrama'}});
  // La tabla central es la de las relaciones, y las demás siguen el orden de sus columnas para que las líneas no se crucen.
  assert.deepEqual([...html.matchAll(/class="name"[^>]*>(\w+)</g)].map(match => match[1]), ['tSales', 'tCustomers', 'tProducts']);
  assert.equal(html.match(/class="link"/g).length, 2);
  assert.equal(html.match(/class="pointer"/g).length, 2);
  assert.deepEqual([...html.matchAll(/data-key="true"[^>]*>(\w+)</g)].map(match => match[1]), ['customer_id', 'product_id', 'customer_id', 'product_id']);
  assert.match(html, /Vista de diagrama \(Diagram View\), en el centro de la ventana: tabla tCustomers, con customer_id y country; .*; una línea une product_id de tSales, con un asterisco \(\*\), y product_id de tProducts, con un 1; .*\. Resaltada\./);
  assert.doesNotMatch(html, /data-zone="(datos|lista|tablas)"/);
  // Sin relaciones, las tablas quedan separadas.
  assert.doesNotMatch(dibuja({tablas}), /class="link"/);
  // La ruta lee los nombres que escribió el autor.
  assert.ok(lectura(interfaz({app: 'excel-power-pivot', modelo: {tablas}, descripcion: 'x'}, context)).includes('country'));
  assert.throws(() => dibuja({tablas, relaciones: [['tSales.id', 'tProducts.product_id']]}), /«tSales\.id» no es una columna de modelo\.tablas/);
  assert.throws(() => dibuja({tablas, relaciones: [relaciones[0], ['tCustomers.country', 'tSales.order_id']]}), /salen de la misma tabla/);
  assert.throws(() => dibuja({tablas, relaciones: [relaciones[0], relaciones[0]]}), /una sola vez/);
  assert.throws(() => dibuja({tablas: {a: []}}), /de una a seis columnas para «a»/);
  assert.throws(() => interfaz({app: 'excel', modelo: {tablas}, descripcion: 'x'}, context), /no tiene diagrama/);
});

test('interfaz · en el diagrama ninguna caja se sale ni tapa a otra, y cada línea acaba en su columna o en el borde de su tabla', () => {
  const columnas = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
  for (const n of [0, 1, 2, 3, 4]) {
    const otras = Array.from({length: n}, (_, i) => ({nombre: `d${i}`, columnas: ['id', 'x', 'y'].slice(0, 1 + i % 3)}));
    const dibujo = trazar({tablas: [{nombre: 'h', columnas}, ...otras], relaciones: otras.map((item, i) => ({de: {tabla: 'h', columna: columnas[4 - i]}, a: {tabla: item.nombre, columna: 'id'}}))});
    assert.equal(dibujo.lineas.length, n);
    for (const [i, box] of dibujo.cajas.entries()) {
      assert.ok(box.x >= 0 && box.x + dibujo.caja <= dibujo.ancho && box.y >= 0 && box.y + box.alto <= dibujo.alto, `${n}: ${box.nombre}`);
      for (const other of dibujo.cajas.slice(i + 1)) {
        assert.ok(box.x + dibujo.caja <= other.x || other.x + dibujo.caja <= box.x || box.y + box.alto <= other.y || other.y + other.alto <= box.y, `${n}: ${box.nombre} y ${other.nombre}`);
      }
    }
    for (const line of dibujo.lineas) {
      const [, x, y] = /^M([\d.]+) ([\d.]+)H/.exec(line.trazo);
      const central = dibujo.cajas[0];
      assert.ok([central.x, central.x + dibujo.caja].includes(Number(x)) && central.columnas.some(column => column.clave && column.y + dibujo.fila / 2 === Number(y)), line.trazo);
    }
  }
});

test('interfaz · Power Pivot en vista de datos no lleva iconos de tipo, y sus cuadros usan los rótulos de Excel', () => {
  const html = render('interfaz', interfaz({app: 'excel-power-pivot', vista: {columnas: {customer_id: 'texto', orders: 'entero'}, filas: [['C1', 3], ['C2', 2]]},
    valores: {tablas: ['tSales', 'tCustomers']}, elegir: {tablas: 'tCustomers'}, descripcion: 'Los datos.'}, context));
  assert.doesNotMatch(html, /class="type"|de tipo/);
  assert.match(html, /Vista de datos \(Data View\), en el centro de la ventana: columnas customer_id; orders; fila 1: C1, 3; fila 2: C2, 2\./);
  assert.match(html, /Pestañas de las tablas \(Table tabs\), debajo de los datos: tSales, tCustomers \(elegida\)\./);
  const dibuja = (app, valores, elegir) => render('interfaz', interfaz({app, valores, ...(elegir ? {elegir} : {}), descripcion: 'Un cuadro.'}, context));
  assert.match(dibuja('excel-crear-relacion', {tabla: 'tSales', columna: 'customer_id', 'tabla-relacionada': 'tCustomers', 'columna-relacionada': 'customer_id'}),
    /Columna relacionada \(principal\) \(Related Column \(Primary\)\), a la derecha de la tabla relacionada: customer_id\./);
  assert.match(dibuja('excel-administrar-relaciones', {estado: ['Activo'], tabla: ['tSales (customer_id)'], 'tabla-relacionada': ['tCustomers (customer_id)']}),
    /Tabla de búsqueda relacionada \(Related Lookup Table\), en la tercera columna de la lista: tCustomers \(customer_id\)\./);
  assert.match(dibuja('excel-configuracion-de-campo-de-valor', {resumir: ['Suma', 'Recuento distinto']}, {resumir: 'Recuento distinto'}),
    /Resumir campo de valor por \(Summarize value field by\), en el centro del cuadro: Suma, Recuento distinto \(elegida\)\./);
  // Las pestañas del panel de campos solo salen con un modelo de datos.
  assert.doesNotMatch(dibuja('excel-campos-de-tabla-dinamica', {campos: ['☐ status']}), /data-zone="pestanas-del-panel"/);
  assert.match(dibuja('excel-campos-de-tabla-dinamica', {'pestanas-del-panel': ['Activo', 'Todos'], campos: ['☐ status']}, {'pestanas-del-panel': 'Todos'}), /Pestañas del panel \(Pane tabs\)[^<]*: Activo, Todos \(elegida\)\./);
  assert.doesNotMatch(dibuja('excel-crear-tabla-dinamica', {destino: ['◉ Nueva hoja de cálculo']}), /data-zone="rango"/);
});

test('interfaz · las medidas de DAX se escriben en el área de cálculo de Power Pivot o en el cuadro Medida', () => {
  const vista = {columnas: {order_id: 'entero', amount: 'entero'}, filas: [[101, 200], [102, 300]]};
  const html = render('interfaz', interfaz({app: 'excel-power-pivot', vista, resaltar: ['barra-de-formulas', 'area-de-calculo'],
    valores: {'barra-de-formulas': 'ImporteTotal := SUM(tSales[amount])', 'area-de-calculo': ['ImporteTotal: 500', 'Unidades: 3'], tablas: ['tSales']},
    elegir: {'area-de-calculo': 'ImporteTotal: 500'}, descripcion: 'Una medida.'}, context));
  // De arriba abajo, como en Excel: la barra, los datos, las medidas y las pestañas de las tablas.
  assert.deepEqual([...html.matchAll(/data-zone="([\w-]+)"/g)].map(match => match[1]), ['barra-de-titulo', 'cinta', 'barra-de-formulas', 'datos', 'area-de-calculo', 'tablas']);
  assert.match(html, /Barra de fórmulas \(Formula Bar\), debajo de la cinta, encima de los datos: ImporteTotal := SUM\(tSales\[amount\]\)\. Resaltada\./);
  assert.match(html, /Área de cálculo \(Calculation Area\), debajo de los datos: ImporteTotal: 500 \(elegida\), Unidades: 3\. Resaltada\./);
  const cuadro = valores => render('interfaz', interfaz({app: 'excel-medida', valores, resaltar: 'formula', descripcion: 'El cuadro.'}, context));
  const medida = cuadro({tabla: 'tSales', nombre: 'Unidades', formula: '=SUM(tSales[quantity])', mensaje: 'No hay errores en la fórmula.'});
  assert.match(medida, /Nombre de medida \(Measure name\), debajo de Nombre de tabla: Unidades\./);
  assert.match(medida, /Mensaje \(Message\), debajo de la fórmula, al comprobarla: No hay errores en la fórmula\./);
  assert.doesNotMatch(cuadro({tabla: 'tSales'}), /data-zone="(mensaje|categoria|descripcion)"/);
});

test('interfaz · un dashboard junta tarjetas con la cifra en grande, botones y un gráfico de verdad', () => {
  const grafica = {tipo: 'columnas', titulo: 'Vendido cada día', categorias: ['lunes', 'martes'], series: {vendido: [40, 60]}, descripcion: 'Dos columnas. Lunes 40 y martes 60.'};
  const dibuja = extra => render('interfaz', interfaz({app: 'excel-tablero', descripcion: 'Un dashboard.', ...extra}, context));
  const html = dibuja({valores: {titulo: 'Panadería', 'tarjeta-1': ['Vendido', '100', 'Meta: 80'], segmentacion: ['Norte', 'Sur']}, elegir: {segmentacion: 'Norte'}, grafica, resaltar: 'tarjeta-1'});
  // De arriba abajo, y solo las piezas que escribe el autor.
  assert.deepEqual([...html.matchAll(/data-zone="([\w-]+)"/g)].map(match => match[1]), ['titulo', 'tarjeta-1', 'segmentacion', 'grafico']);
  assert.match(html, /<span class="content" data-column="true" data-card="true"><span class="item">Vendido<\/span><span class="item">100<\/span>/);
  assert.match(html, /<figure class="figure" data-content-chart="columnas">/);
  // Quien no ve la maqueta recibe las cifras de la tarjeta y la descripción del gráfico.
  assert.match(html, /Primera tarjeta \(First card\), debajo del título, a la izquierda: Vendido, 100, Meta: 80\. Resaltada\./);
  assert.match(html, /Gráfico \(Chart\), debajo de las tarjetas: Vendido cada día\. Dos columnas\. Lunes 40 y martes 60\.<\/li>/);
  const barras = interfaz({app: 'excel-tablero', grafica: {tipo: 'barras', titulo: 'Ventas', valores: [['Norte', 700], ['Sur', 1050]]}, descripcion: 'x'}, context);
  assert.match(render('interfaz', barras), /Gráfico \(Chart\)[^<]*: Ventas, con Norte 700 y Sur 1050\./);
  // La ruta lee los nombres que se ven en el gráfico.
  assert.ok(lectura(interfaz({app: 'excel-tablero', grafica, descripcion: 'x'}, context)).includes('Vendido cada día'));
  assert.throws(() => dibuja({valores: {'tarjeta-1': 'Vendido'}}), /En valores\.tarjeta-1 escribe una lista: el nombre de la cifra, la cifra/);
  assert.throws(() => dibuja({grafica: {...grafica, descripcion: undefined}}), /descripcion/);
  assert.throws(() => interfaz({app: 'excel', grafica, descripcion: 'x'}, context), /no tiene gráfico/);
  assert.throws(() => interfaz({app: 'dos', descripcion: 'x'}, context, new Map([['dos', {id: 'dos', nombre: 'Dos', acento: '#000000', columnas: '1fr', plantilla: ['a', 'b'],
    zonas: ['a', 'b'].map(id => ({id, es: id, en: id, donde: 'arriba', area: id, grafico: true}))}]])), /una sola zona con gráfico/);
});

test('interfaz · la tarjeta de KPI nombra sus partes y Conexiones de informe lista las tablas dinámicas', () => {
  const dibuja = (app, valores, extra = {}) => render('interfaz', interfaz({app, valores, descripcion: 'Un cuadro.', ...extra}, context));
  const tarjeta = dibuja('excel-tarjeta', {nombre: 'Pasos de hoy', cifra: '8800', meta: 'Meta: 8000', diferencia: '+10 %'}, {resaltar: ['cifra', 'meta']});
  assert.match(tarjeta, /Cifra \(Value\), en el centro, en grande: 8800\. Resaltada\./);
  assert.match(tarjeta, /Diferencia \(Variance\), abajo a la derecha: \+10 %\./);
  assert.match(dibuja('excel-conexiones-de-informe', {nombre: ['☑ Por estado', '☐ Por producto'], hoja: ['Resumen', 'Resumen']}),
    /Nombre \(Name\), en la primera columna de la lista, con un cuadrito por tabla dinámica: ☑ Por estado, ☐ Por producto\./);
  assert.match(dibuja('excel-mover-grafico', {hoja: 'Resumen ▾'}), /Lista de hojas \(Sheet list\), a la derecha de Objeto en: Resumen ▾\./);
});

test('interfaz · la hoja dibuja triángulos verdes de aviso y flechas de rastreo por tramos', () => {
  const datos = [['horas', 'precio', 'importe'], [2, 20, 40], [1, 20, 20], ['', '', 60]];
  const maqueta = extra => interfaz({app: 'excel', hoja: {datos, mostrar: 'A1:C4', seleccionar: 'C4', ...extra}, descripcion: 'Una hoja.'}, context);
  const html = render('interfaz', maqueta({avisos: ['C3'], flechas: [['A2', 'C2'], ['B2', 'C2'], ['C2:C3', 'C4']]}));
  assert.equal(html.match(/<span class="flag">/g).length, 1);
  const celda = (fila, columna) => [...[...html.matchAll(/<tr[^>]*><th>\d+<\/th>(.*?)<\/tr>/g)][fila - 1][1].matchAll(/<td[^>]*>(.*?)<\/td>/g)][columna - 1][1];
  const tramos = texto => [...texto.matchAll(/data-axis="(\w+)" data-part="(\w+)"/g)].map(match => match[1] + ' ' + match[2]);
  // A2 empieza la flecha, B2 la deja pasar y empieza la suya, y C2 recibe la punta una sola vez y empieza la que baja al total.
  assert.deepEqual(tramos(celda(2, 1)), ['fila inicio']);
  assert.deepEqual(tramos(celda(2, 2)), ['fila paso', 'fila inicio']);
  assert.deepEqual(tramos(celda(2, 3)), ['fila punta', 'columna inicio']);
  assert.deepEqual(tramos(celda(3, 3)), ['columna paso']);
  assert.deepEqual(tramos(celda(4, 3)), ['columna punta']);
  // El rango lleva un marco abierto entre sus celdas.
  assert.match(celda(2, 3), /data-sides="arriba izquierda derecha"/);
  assert.match(celda(3, 3), /data-sides="abajo izquierda derecha"/);
  assert.match(html, /C3 lleva un triángulo verde en la esquina superior izquierda; una flecha azul va de A2 a C2; una flecha azul va de B2 a C2; una flecha azul va de C2:C3, dentro de un marco, a C4\./);
  assert.doesNotMatch(render('interfaz', maqueta({})), /class="(flag|trace|region)"|triángulo|flecha/);
  for (const flechas of [[], [['A2']], [['A2', 'B3']], [['C2', 'A2']], [['C4', 'C2']], [['A2', 'D2']], [['C2:C5', 'C4']], [['C2:C4', 'C4']], 'A2']) {
    assert.throws(() => maqueta({flechas}), /En hoja\.flechas escribe pares/);
  }
  assert.throws(() => maqueta({avisos: ['D9']}), /En hoja\.avisos escribe las celdas visibles/);
  assert.throws(() => maqueta({avisos: ['C3', 'C3']}), /sin repetir/);
});

test('interfaz · revisar fórmulas: Evaluar fórmula, Comprobación de errores y un aviso', () => {
  const dibuja = (app, valores, elegir) => render('interfaz', interfaz({app, valores, ...(elegir ? {elegir} : {}), descripcion: 'Un cuadro.'}, context));
  const evaluar = dibuja('excel-evaluar-formula', {referencia: 'Factura!$D$9', evaluacion: ['=140+', '14/2']}, {evaluacion: '14/2'});
  assert.match(evaluar, /Evaluación:<\/span><span class="item">=140\+<\/span><span class="item" data-active="true">14\/2<\/span>/);
  assert.match(evaluar, /Botones \(Buttons\), abajo del cuadro: Evaluar, Paso a paso para entrar, Paso a paso para salir, Cerrar\./);
  const errores = dibuja('excel-comprobacion-de-errores', {celda: ['Error en la celda D4', '=B4*C3'], explicacion: 'Fórmula incoherente.', acciones: ['Copiar fórmula de arriba', 'Omitir error']});
  assert.match(errores, /Celda marcada \(Error in cell\), a la izquierda, con su fórmula debajo: Error en la celda D4, =B4\*C3\./);
  assert.match(errores, /Anterior, Siguiente\./);
  assert.match(dibuja('excel-aviso', {mensaje: 'Hay una referencia circular.'}), /Mensaje \(Message\), en el centro del aviso: Hay una referencia circular\.[\s\S]*Aceptar, Ayuda\./);
});

test('interfaz · la hoja marca los comentarios y la celda que otra persona tiene seleccionada', () => {
  const datos = [['gasto', 'importe'], ['cabaña', 180], ['gasolina', 60]];
  const maqueta = extra => interfaz({app: 'excel', hoja: {datos, mostrar: 'A1:B3', seleccionar: 'B2', ...extra}, descripcion: 'Una hoja.'}, context);
  const html = render('interfaz', maqueta({comentarios: ['B2'], personas: {Leo: 'B3', Eva: 'A3'}}));
  assert.equal(html.match(/<span class="comment">/g).length, 1);
  assert.match(html, /<td[^>]*data-person="true"[^>]*>[^]*?<span class="person">Leo<\/span>/);
  assert.match(html, /B2 lleva en la esquina superior derecha la marca de un comentario; Leo tiene seleccionada B3 en su pantalla; Eva tiene seleccionada A3 en su pantalla\./);
  assert.match(render('interfaz', maqueta({comentarios: ['B2', 'B3']})), /B2 y B3 llevan en la esquina superior derecha la marca de un comentario\./);
  assert.doesNotMatch(render('interfaz', maqueta({})), /class="(comment|person)"|data-person|comentario|en su pantalla/);
  for (const comentarios of [['D9'], ['B2', 'B2']]) assert.throws(() => maqueta({comentarios}), /En hoja\.comentarios escribe las celdas visibles/);
  for (const personas of [{}, ['Leo'], 'Leo']) assert.throws(() => maqueta({personas}), /En hoja\.personas escribe la celda que tiene seleccionada cada persona/);
  for (const personas of [{Leo: 'D9'}, {Ana: 'B3', Leo: 'B3'}]) assert.throws(() => maqueta({personas}), /En hoja\.personas\.Leo escribe una celda visible que no tenga otra persona/);
});

test('interfaz · apagar pone en gris las opciones que no se pueden usar', () => {
  const menu = ['Insertar…', 'Eliminar', 'Seleccionar todas las hojas'];
  const maqueta = (apagar, extra = {}) => interfaz({app: 'excel-menu-contextual', valores: {elemento: 'la pestaña Gastos', menu}, apagar, descripcion: 'Un menú.', ...extra}, context);
  const html = render('interfaz', maqueta({menu: ['Insertar…', 'Eliminar']}));
  assert.equal(html.match(/data-off="true"/g).length, 2);
  assert.match(html, /Insertar… \(en gris\), Eliminar \(en gris\), Seleccionar todas las hojas\./);
  assert.throws(() => maqueta(['menu']), /Escribe en apagar un mapa de zona/);
  assert.throws(() => maqueta({menu: []}), /En apagar/);
  assert.throws(() => maqueta({menu: ['Cambiar color']}), /En apagar, «Cambiar color» no está en la lista de valores\.menu/);
  assert.throws(() => maqueta({menu: ['Eliminar']}, {elegir: {menu: 'Eliminar'}}), /«Eliminar» no está en la lista de valores\.menu o es el elemento elegido/);
});

test('interfaz · proteger, compartir y vincular: cada cuadro nombra sus partes', () => {
  const dibuja = (app, valores, extra = {}) => render('interfaz', interfaz({app, valores, descripcion: 'Un cuadro.', ...extra}, context));
  assert.match(dibuja('excel-formato-de-celdas', {opciones: ['☐ Bloqueada', '☐ Oculta']}), /Número, Alineación, Fuente, Borde, Relleno, Proteger\.[^]*☐ Bloqueada, ☐ Oculta\./);
  const hoja = dibuja('excel-proteger-hoja', {permisos: ['☑ Seleccionar celdas bloqueadas']});
  assert.match(hoja, /Contraseña para desproteger la hoja:/);
  assert.match(hoja, /☑ Proteger hoja y contenido de celdas bloqueadas/);
  assert.match(hoja, /☑ Seleccionar celdas bloqueadas/);
  assert.match(dibuja('excel-proteger-estructura', {}), /Proteger estructura y ventanas[^]*☑ Estructura, ☐ Ventanas\./);
  assert.match(dibuja('excel-contrasena', {}), /Cifrar documento[^]*Contraseña:/);
  assert.match(dibuja('excel-contrasena', {'barra-de-titulo': 'Contraseña', mensaje: 'El libro está protegido.'}), /Mensaje \(Message\), debajo de la barra de título: El libro está protegido\./);
  assert.match(dibuja('excel-informacion', {libro: 'viaje', boton: 'Proteger libro', lista: ['Cifrar con contraseña']}, {elegir: {'menu-archivo': 'Información'}, valores: {'menu-archivo': ['Abrir', 'Información'], libro: 'viaje', boton: 'Proteger libro', lista: ['Cifrar con contraseña']}}),
    /Lista del botón \(Button list\), debajo del botón, al pulsarlo: Cifrar con contraseña\./);
  assert.match(dibuja('excel-compartir', {personas: 'Leo', permiso: ['Puede editar', 'Puede ver']}, {elegir: {permiso: 'Puede ver'}}), /Puede editar, Puede ver \(elegida\)\.[^]*Copiar vínculo, Enviar\./);
  const comentario = dibuja('excel-comentario', {celda: 'C4', conversacion: ['Ana: ¿Son 84?', 'Eva: Sí']});
  assert.match(comentario, /Conversación \(Conversation\), en el centro de la tarjeta: Ana: ¿Son 84\?, Eva: Sí\./);
  assert.doesNotMatch(comentario, /Más acciones|Cuadro de respuesta/);
  assert.match(dibuja('excel-historial-de-versiones', {versiones: ['18:40 · Eva', '18:05 · Leo'], acciones: ['Abrir versión']}), /Lista de versiones \(Versions list\)[^<]*: 18:40 · Eva, 18:05 · Leo\./);
  assert.match(dibuja('excel-vinculos-de-libro', {libros: ['viaje.xlsx'], menu: ['Cambiar origen', 'Romper vínculos']}), /Libros de origen \(Source workbooks\), en la lista del panel: viaje\.xlsx\.[^]*Cambiar origen, Romper vínculos\./);
});

test('interfaz · macros: los cuadros, la barra de mensajes, el editor de VBA y los formularios nombran sus partes', () => {
  const dibuja = (app, valores, extra = {}) => render('interfaz', interfaz({app, valores, descripcion: 'Un cuadro.', ...extra}, context));
  const grabar = dibuja('excel-grabar-macro', {nombre: 'FormatearTitulo'});
  assert.match(grabar, /Nombre de la macro \(Macro name\), en la primera casilla: FormatearTitulo\./);
  assert.match(grabar, /CTRL\+\.[^]*Este libro\.[^]*Aceptar, Cancelar\./);
  assert.match(dibuja('excel-macro', {nombre: 'FormatearTitulo', lista: ['EscribirIndicador', 'FormatearTitulo']}, {elegir: {lista: 'FormatearTitulo'}}),
    /EscribirIndicador, FormatearTitulo \(elegida\)\.[^]*Ejecutar, Paso a paso, Modificar/);
  assert.match(dibuja('excel-barra-de-mensajes', {mensaje: 'Las macros se han deshabilitado.', boton: 'Habilitar contenido'}),
    /Barra de mensajes \(Message Bar\)[^<]*: Las macros se han deshabilitado\.[^]*: Habilitar contenido\./);
  const editor = dibuja('excel-editor-de-vba', {proyecto: ['Microsoft Excel Objetos', '  Hoja1 (Panel)'], codigo: ['Sub Hola()', '    Range("A1").Select', 'End Sub']});
  assert.match(editor, /<span class="[^"]*item[^"]*">    Range\(&quot;A1&quot;\)\.Select<\/span>/);
  assert.doesNotMatch(editor, /Lista del menú|Cuadro Objeto|Cuadro Procedimiento/);
  assert.match(dibuja('excel-editor-de-vba', {objeto: 'Workbook', procedimiento: 'Open', codigo: ['End Sub']}), /Cuadro Objeto \(Object box\)[^<]*: Workbook\.[^]*Cuadro Procedimiento \(Procedure box\)[^<]*: Open\./);
  assert.match(dibuja('excel-disenador-de-formularios', {formulario: ['Etiqueta', 'Botón'], elegido: 'CommandButton1', propiedades: ['(Name): CommandButton1', 'Caption: Guardar']}),
    /Cuadro de herramientas \(Toolbox\)[^<]*: Etiqueta, Cuadro de texto, Botón de comando\.[^]*Caption: Guardar\./);
  assert.match(dibuja('excel-formulario', {etiqueta: '¿Quién revisó?', 'cuadro-de-texto': 'Ana', boton: ['Guardar']}), /¿Quién revisó\?\.[^]*: Ana\.[^]*: Guardar\./);
});

test('interfaz · Office Scripts y Power Automate: los paneles, el editor de código y los flujos nombran sus partes', () => {
  const dibuja = (app, valores, extra = {}) => render('interfaz', interfaz({app, valores, descripcion: 'Un cuadro.', ...extra}, context));
  assert.match(dibuja('excel-grabar-acciones', {acciones: ['Escribir en A1', 'Negrita en A1']}), /Acciones grabadas \(Recorded actions\)[^<]*: Escribir en A1, Negrita en A1\.[^]*: Detener\./);
  assert.match(dibuja('excel-script', {nombre: 'Preparar informe'}), /Nombre del script \(Script name\)[^<]*: Preparar informe\.[^]*Ejecutar, Editar\./);
  const editor = dibuja('excel-editor-de-codigo', {nombre: 'Preparar informe', codigo: ['function main(workbook: ExcelScript.Workbook) {', '  let hoja = 1;', '}']});
  assert.match(editor, /<span class="[^"]*item[^"]*">  let hoja = 1;<\/span>/);
  assert.match(editor, /Ejecutar, Guardar script\./);
  assert.doesNotMatch(editor, /Pestañas del editor|Mensaje \(Message\)/);
  assert.match(dibuja('excel-editor-de-codigo', {codigo: ['}'], 'pestanas-del-editor': ['Problemas', 'Salida'], mensaje: 'Line 4'}, {elegir: {'pestanas-del-editor': 'Salida'}}), /Problemas, Salida \(elegida\)\.[^]*Mensaje \(Message\)[^<]*: Line 4\./);
  const boton = dibuja('power-automate-crear-flujo', {'nombre-de-flujo': 'Informe', desencadenadores: ['Desencadenar manualmente un flujo']});
  assert.match(boton, /instantáneo[^]*Nombre de flujo:[^]*Desencadenar manualmente un flujo\./);
  assert.doesNotMatch(boton, /A partir de|Repetir cada|En estos días/);
  assert.match(dibuja('power-automate-crear-flujo', {'repetir-cada': '1 semana', 'en-estos-dias': 'lunes'}), /Repetir cada \(Repeat every\)[^<]*: 1 semana\.[^]*En estos días \(On these days\)[^<]*: lunes\./);
  const flujo = dibuja('power-automate-flujo', {'nombre-de-flujo': 'Informe', desencadenador: 'Periodicidad', acciones: ['Ejecutar script']});
  assert.match(flujo, /Desencadenador \(Trigger\)[^<]*: Periodicidad\.[^]*Acciones \(Actions\)[^<]*: Ejecutar script\./);
  assert.doesNotMatch(flujo, /Estado de la prueba/);
  assert.match(dibuja('power-automate-ejecutar-script', {archivo: '/ventas-nube.xlsx', script: 'Preparar informe'}), /OneDrive para la Empresa\.[^]*: \/ventas-nube\.xlsx\.[^]*: Preparar informe\./);
  assert.match(dibuja('power-automate-periodicidad', {'zona-horaria': '(UTC-05:00) Bogotá', 'hora-de-inicio': '2026-03-01T08:00:00', 'a-estas-horas': '8'}), /Zona horaria \(Time zone\)[^<]*: \(UTC-05:00\) Bogotá\.[^]*Hora de inicio \(Start time\)[^<]*: 2026-03-01T08:00:00\.[^]*A estas horas \(At these hours\)[^<]*: 8\./);
});

test('interfaz · la cuadrícula pone celdas en negrita y en cursiva', () => {
  const maqueta = letra => interfaz({app: 'excel', hoja: {datos: [['Ventas', ''], ['Total', 2100]], mostrar: 'A1:B2', seleccionar: 'A1', letra}, descripcion: 'Una hoja.'}, context);
  const html = render('interfaz', maqueta({negrita: ['A1', 'A2'], cursiva: ['A1']}));
  assert.equal(html.match(/data-bold="true"/g).length, 2);
  assert.equal(html.match(/data-italic="true"/g).length, 1);
  assert.match(html, /; en negrita: A1 y A2; en cursiva: A1\./);
  for (const letra of [{}, [], {tachado: ['A1']}, 'A1']) assert.throws(() => maqueta(letra), /En hoja\.letra escribe las celdas de cada tipo de letra/);
  for (const refs of [['B1'], ['A9'], ['A1', 'A1']]) assert.throws(() => maqueta({negrita: refs}), /En hoja\.letra\.negrita escribe celdas visibles con texto/);
});
