import assert from 'node:assert/strict';
import test from 'node:test';
import {readTree} from '../scripts/content/read.mjs';
import {validate, definitions} from '../scripts/content/validate.mjs';
import {legacy} from '../src/content/legacy/index.ts';

const defs = await definitions({requireViews:false});
const input = await readTree('tests/fixtures/content/v1');
const original = input.files.at(-1);
const run = files => validate({files,errors:[]},legacy,defs);

test('el grafo de prerrequisitos informa ciclos y referencias ausentes a la vez', () => {
  const other = original.id.replace('definicion','precios');
  const a = {...original,body:original.body.replace('¿',''),meta:{...original.meta,requiere:[other,'sin/ficha']}};
  const b = {...original,id:other,meta:{...original.meta,orden:20,requiere:[a.id]}};
  const result = run([...input.files.slice(0,-1),a,b]);
  const errors = result.errors.join('\n');
  assert.match(errors,/definicion.*precios.*definicion/);
  assert.match(errors,/sin\/ficha/);
  assert.ok(result.warnings.length);
});

test('los errores nombran la línea, la regla y el campo que debe corregirse', () => {
  for (const [change, expected] of [
    [{ordne:2},/definicion.md:3:1.*ordne.*orden/], [{orden:0},/orden/], [{practica:'otra'},/practica/],
    [{busqueda:1},/busqueda/],[{titulo:'Diferente'},/título/],
  ]) {
    const item = structuredClone(original);
    Object.assign(item.meta,change);
    if (change.ordne) item.fields.ordne = item.fields.orden;
    assert.match(run([...input.files.slice(0,-1),item]).errors.join('\n'),expected);
  }
  const invalid = structuredClone(input.files);
  invalid[1].meta.practica = 'inventado';
  assert.match(run(invalid).errors.join('\n'), /_technology\.md.*inventado/);
  assert.match(run([...input.files,original]).errors.join('\n'), /duplicad/);
  assert.match(run(input.files.slice(0,-1)).errors.join('\n'), /definicion/);
});

test('admite referencias al catálogo anterior y exige práctica para probar', () => {
  const files = structuredClone(input.files);
  const note = files.at(-1);
  note.meta.requiere = ['analisis-de-datos/sql/between'];
  note.body += '\n\n[Otra ubicación](/apuntes/lenguajes/sql/select)';
  assert.deepEqual(run(files).errors, []);
  note.body = note.body.replace('### Resultado', '```python probar\nprint(6)\n```\n### Resultado');
  assert.match(run(files).errors.join('\n'), /probar/);
});

test('un proveedor registrado declara su lenguaje sin editar el lector de Markdown',async()=>{
  const files=structuredClone(input.files);
  files[1].meta.practica='otro';
  const note=files.at(-1);
  note.body=note.body.replace('### Resultado','```lua probar\nprint(6)\n```\n### Resultado');
  const preset={language:'lua',enabled:true,bind:()=>({registration:{profile:{id:'id-lua'}}})};
  const custom=await definitions({presets:new Map([['otro',preset]])});
  const result=validate({files,errors:[]},legacy,custom);
  assert.deepEqual(result.errors,[]);
  assert.equal(result.bodies.get(note.id).ejemplos[0].contenido.at(-1).datos.language,'lua');
  await assert.rejects(definitions({presets:new Map([['otro',{...preset,language:'tabla'}]])}),/tabla/);
});

test('el contrato desde cero exige concepto, términos y referencia oficial',()=>{
  assert.deepEqual(run(input.files).errors,[]);
  const result=run(input.files);
  assert.equal(result.catalog.notes.at(-1).descripcion,'El doble de una cantidad es lo que obtienes al juntar esa cantidad con otra igual.');
  assert.equal(result.bodies.get(original.id).referencia,'https://dle.rae.es/doble');
  assert.deepEqual(result.bodies.get(original.id).terminos,['doble','dobles']);
  for (const [change, expected] of [
    [{ensena:undefined},/definicion\.md.*ensena/], [{ensena:'Doble Cantidad'},/ensena/],
    [{terminos:undefined},/terminos/], [{terminos:[]},/terminos/], [{terminos:['doble','doble']},/terminos/],
    [{referencia:undefined},/referencia/], [{referencia:'http://dle.rae.es/doble'},/referencia/],
    [{referencia:'https://usuario:clave@dle.rae.es/doble'},/referencia/],
    [{anticipa:'suma'},/anticipa/], [{anticipa:['Suma']},/anticipa/],
  ]) {
    const item = structuredClone(original);
    Object.assign(item.meta,change);
    for (const [key,value] of Object.entries(change)) if (value===undefined) delete item.meta[key];
    assert.match(run([...input.files.slice(0,-1),item]).errors.join('\n'),expected,JSON.stringify(change));
  }
  const item = structuredClone(original);
  item.meta.anticipa=['suma'];
  assert.deepEqual(run([...input.files.slice(0,-1),item]).errors,[]);
  assert.deepEqual(run([...input.files.slice(0,-1),item]).bodies.get(item.id).anticipa,['suma']);
});

test('la ausencia de un apoyo previsto solo genera un aviso en la ficha marcada',()=>{
  const requested=new Map([[original.id,'hoja']]);
  const result=validate(input,legacy,{...defs,visualReviews:requested});
  assert.deepEqual(result.errors,[]);
  assert.equal(result.warnings.length,1);
  assert.match(result.warnings[0],/definicion.*hoja/);
  requested.set(original.id,'diagrama');
  assert.deepEqual(validate(input,legacy,{...defs,visualReviews:requested}).warnings,[]);
});
