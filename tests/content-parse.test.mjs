import assert from 'node:assert/strict';
import test from 'node:test';
import {readTree,readSource} from '../scripts/content/read.mjs';
import {discoverBlocks,parseNote} from '../scripts/content/parse.mjs';

const blocks = await discoverBlocks(undefined,{requireViews:false});
const sample = (await readTree('tests/fixtures/content/v1')).files.find(f => f.kind === 'note');
const parse = (text, extra = {}) => parseNote({...readSource('---\ntitulo: Doble\norden: 10\n---\n'+text,'doble.md'), id: 'a/b/c/doble'}, {blocks,...extra});
const body = [
  '## Qué aprenderás\nCalcular un doble.',
  '## Para qué sirve\nEvita contar dos veces.',
  '## Idea intuitiva\nEl **doble** de [tres](a/b/c/definicion) es seis.',
  '## Definición precisa\nEs la suma de un número consigo mismo.',
  '## Ejemplo\nVALOR\n### Resultado\n6',
  '## Comprueba\n¿Cuál es el doble de cuatro?\n### Respuesta\nOcho.',
  '## Error frecuente\nSumar dos en lugar de repetir.',
  '## Para recordar\nSuma.',
  '## Ejercicio\n¿Cuál es el doble de cinco?\n### Solución\nDiez.',
].join('\n');
const legacyBody = '## Explicación\nEl doble de tres es seis.\n## Ejemplo [1]\nVALOR\n### Resultado\n6\n## Para recordar\nSuma.';
const without = name => body.replace(new RegExp('## '+name+'\\n[^]*?(?=\\n## |$)'),'');

test('la plantilla contiene una maqueta accesible y un ejemplo con identidad propia', () => {
  const card = parseNote(sample,{blocks});
  assert.equal(card.ejemplos[0].id, sample.id+'/ejemplo');
  const boxes=card.ejemplos[0].contenido.find(b => b.tipo === 'diagrama');
  assert.deepEqual(boxes.datos.raices.map(box => [box.rotulo, box.hijos.length]), [['Primera caja', 3], ['Segunda caja', 3]]);
  assert.match(boxes.datos.descripcion, /fichas 1 a 3.*fichas 4 a 6/);
});

test('el contrato desde cero reparte cada sección y sus respuestas plegables', () => {
  const note = parse(body.replace('VALOR','Tres y tres.')+'\n## Si vienes de otra herramienta\nEs igual.');
  for (const key of ['objetivo','proposito','idea','definicion','comprueba','respuesta','error','recordar','ejercicio','solucion']) {
    assert.ok(note[key]?.length, key);
  }
  assert.equal(note.idea[0].tipo,'texto');
  assert.equal(note.respuesta[0].datos[0].value,'Ocho.');
  assert.equal(note.solucion[0].datos[0].value,'Diez.');
  assert.deepEqual(note.comparacion,{titulo:'Si vienes de otra herramienta',contenido:[{tipo:'texto',datos:[{type:'text',value:'Es igual.'}]}]});
  assert.equal(note.explicacion,undefined);
});

test('cada sección obligatoria falta con archivo, línea y nombre', () => {
  for (const name of ['Qué aprenderás','Para qué sirve','Idea intuitiva','Definición precisa','Comprueba','Error frecuente','Para recordar','Ejercicio']) {
    assert.throws(()=>parse(without(name).replace('VALOR','Tres.')),new RegExp('doble\\.md:\\d+:\\d+.*'+name),name);
  }
  assert.throws(()=>parse(body.replace('VALOR','Tres.').replace('### Respuesta\nOcho.','')),/doble\.md:\d+:\d+.*Respuesta/);
  assert.throws(()=>parse(body.replace('VALOR','Tres.').replace('### Solución\nDiez.','')),/doble\.md:\d+:\d+.*Solución/);
});

test('rechaza secciones del formato heredado, desordenadas o generadas', () => {
  const ok = body.replace('VALOR','Tres.');
  assert.throws(()=>parse(ok.replace('## Idea intuitiva','## Explicación')),/Explicación/);
  assert.throws(()=>parse(ok.replace('## Qué aprenderás\nCalcular un doble.\n','## Qué aprenderás\nCalcular un doble.\n## Antes de empezar\nNada.\n')),
    /doble\.md:\d+:\d+.*Antes de empezar.*genera/);
  const moved = without('Para recordar').replace('## Comprueba','## Para recordar\nSuma.\n## Comprueba');
  assert.throws(()=>parse(moved),/fuera de orden/);
  assert.throws(()=>parse(ok.replace('El **doble**','```text\nseis\n```\n\nEl **doble**')),/idea intuitiva con un párrafo/);
  assert.throws(()=>parse(ok+'\n## Si vienes de C\nA.\n## Si vienes de Java\nB.'),/repetido/);
});

test('las fichas de cursos convertidos conservan su formato histórico', () => {
  const note = parse(legacyBody.replace('VALOR','Tres.'),{literal:true});
  assert.equal(note.explicacion[0].tipo,'texto');
  assert.equal(note.ejemplos[0].id,'a/b/c/doble/1');
  assert.throws(()=>parse(body.replace('VALOR','Tres.'),{literal:true}),/Qué aprenderás|Para qué sirve/);
});

test('distingue encabezados de código y admite listas y varios ejemplos', () => {
  const code = '## Resultado\nprint({"valor": "<b>"})';
  const note = parse(body.replace('VALOR','```python probar\n'+code+'\n```').replace('## Ejemplo','## Ejemplo [uno]')
    .replace('## Comprueba','## Ejemplo [dos]\n1. Dos\n2. Tres\n### Resultado\nBien\n## Comprueba'));
  assert.equal(note.ejemplos[0].contenido[0].datos.code,code);
  assert.equal(note.ejemplos[0].contenido[0].datos.probar,true);
  assert.equal(note.ejemplos[1].contenido[0].tipo,'lista');
  assert.equal(note.ejemplos[1].id,'a/b/c/doble/dos');
});

test('señala entradas incorrectas y conserva HTML literal en una cerca', () => {
  for (const content of ['```desconocido\nabc\n```','<div>Hola</div>', '{alert(1)}','import x from "a"',
    '[salto](javascript:alert)','|a|b|\n|---|---|\n|uno|','### Resultado','```text probar ahora\nabc\n```']) {
    assert.throws(()=>parse(body.replace('VALOR', content)), /doble.md:\d+:\d+/);
  }
  assert.equal(parse(body.replace('VALOR','```html\n<div />\n```')).ejemplos[0].contenido[0].datos.code,'<div />');
  assert.throws(()=>parse(body.replace('### Resultado','')),/Resultado/);
  assert.throws(()=>parse(body.replace('VALOR','## Ejemplo\nAlgo')),/Ejemplo/);
});

test('un bloque externo al lector entra por el registro', () => {
  const custom = new Map(blocks);
  custom.set('prueba', {validate: raw => ({value:raw.mensaje})});
  assert.equal(parse(body.replace('VALOR','```prueba\nmensaje: uno\n```'),{blocks:custom}).ejemplos[0].contenido[0].datos.value,'uno');
});

test('una cerca sin cerrar indica dónde empezó y no consume el final de la ficha',()=>{
  for (const fence of ['```','~~~~']) {
    const last=body.replace('VALOR','Tres.')+'\n\n'+fence+'text\nfin';
    assert.throws(()=>parse(last),/doble\.md:\d+:\d+.*Cierra/);
    assert.throws(()=>parse(last+'\n'+fence.slice(1)),/Cierra/);
    assert.equal(parse(last+'\n'+fence).solucion.at(-1).datos.code,'fin');
  }
});

test('cada botón de práctica lleva el título visible de su propio ejemplo',()=>{
  const card=parse(body.replace('## Ejemplo','## Ejemplo [suma] · Sumar tres')
    .replace('VALOR','```python probar\nprint(3+3)\n```'));
  assert.equal(card.ejemplos[0].contenido[0].datos.exampleTitle,'Sumar tres');
});
