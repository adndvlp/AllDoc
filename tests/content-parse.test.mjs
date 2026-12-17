import assert from 'node:assert/strict';
import test from 'node:test';
import {readTree,readSource} from '../scripts/content/read.mjs';
import {discoverBlocks,parseNote} from '../scripts/content/parse.mjs';

const blocks = await discoverBlocks(undefined,{requireViews:false});
const sample = (await readTree('tests/fixtures/content/v1')).files.find(f => f.kind === 'note');
const parse = (text, extra = {}) => parseNote({...readSource('---\ntitulo: Doble\norden: 10\n---\n'+text,'doble.md'), id: 'a/b/c/doble'}, {blocks,...extra});
const body = '## Explicación\nEl **doble** de [tres](a/b/c/definicion) es seis.\n## Ejemplo\nVALOR\n### Resultado\n6\n## Para recordar\nSuma.';

test('la plantilla contiene una tabla accesible y un ejemplo con identidad propia', () => {
  const card = parseNote(sample,{blocks});
  assert.equal(card.ejemplos[0].id, sample.id+'/ejemplo');
  const table=card.ejemplos[0].contenido.find(b => b.tipo === 'tabla');
  assert.equal(table.datos.rows.length, 2);
  assert.equal(table.datos.head.length,2);
});

test('distingue encabezados de código y admite listas y varios ejemplos', () => {
  const code = '## Resultado\nprint({"valor": "<b>"})';
  const note = parse(body.replace('VALOR','```python probar\n'+code+'\n```').replace('## Ejemplo','## Ejemplo [uno]')
    .replace('## Para recordar','## Ejemplo [dos]\n1. Dos\n2. Tres\n### Resultado\nBien\n## Para recordar'));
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
    const last=body+'\n\n'+fence+'text\nfin';
    assert.throws(()=>parse(last),/doble\.md:\d+:\d+.*Cierra/);
    assert.throws(()=>parse(last+'\n'+fence.slice(1)),/Cierra/);
    assert.equal(parse(last+'\n'+fence).recordar.at(-1).datos.code,'fin');
  }
});

test('cada botón de práctica lleva el título visible de su propio ejemplo',()=>{
  const card=parse(body.replace('## Ejemplo','## Ejemplo [suma] · Sumar tres')
    .replace('VALOR','```python probar\nprint(3+3)\n```'));
  assert.equal(card.ejemplos[0].contenido[0].datos.exampleTitle,'Sumar tres');
});
