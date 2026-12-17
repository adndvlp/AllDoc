import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readContent} from '../scripts/content/validate.mjs';
import {listContent} from '../scripts/content/list.mjs';

const sample=await readContent('plantillas/contenido');

test('la revisión identifica cada ejemplo de solo texto y reconoce bloques dentro de listas',()=>{
  const [note]=sample.catalog.notes;
  const original=sample.bodies.get(note.id);
  const first=original.ejemplos[0];
  const key='aritmetica/dobles';
  assert.match(listContent(sample,key,'review'),/^0 de 1/);
  const text={tipo:'texto',datos:[{type:'text',value:'Suma los dos precios.'}]};
  const list=block=>({tipo:'lista',datos:{items:[[block]],start:1}});
  const body={...original,ejemplos:[first,
    {id:note.id+'/solo',contenido:[list(text)],resultado:first.contenido},
    {id:note.id+'/visual',contenido:[list({tipo:'diagrama',datos:{}})]},
  ]};
  const revised={...sample,bodies:new Map([[note.id,body]])};
  assert.match(listContent(revised,'','review'),/1\/1 · matematicas\/aritmetica/);
  assert.match(listContent(revised,'aritmetica','review'),/1\/1 · matematicas\/aritmetica\/dobles/);
  const report=listContent(revised,key,'review');
  assert.match(report,/definicion\.md · Ejemplo \[solo\]/);
  assert.doesNotMatch(report,/\[visual\]/);
  const legacy={...sample,cards:new Map([[note.id,{examples:[
    {id:'curso/1',code:'print(1)'},{id:'curso/2',code:'',blocks:[{tipo:'hoja'}]},
    {id:'curso/3',steps:['Primero','Después']},
  ]}]])};
  assert.match(listContent(legacy,key,'review'),/definicion\.md · Ejemplo \[3\]$/);
  assert.match(listContent(sample,'sql','review'),/No hay fichas Markdown/);
});
test('las consultas orientan desde el área, aunque aún no tenga tecnologías',()=>{
  const areas=listContent(sample);
  assert.match(areas,/ia · IA/);
  assert.match(areas,/_area\.md.*orden: 60/);
  assert.match(listContent(sample,'ia'),/content\/ia\/[\s\S]*_technology\.md.*orden: 10/);
  assert.match(listContent(sample,'matematicas'),/_technology\.md.*orden: 20/);
  assert.match(listContent(sample,'aritmetica'),/_group\.md.*orden: 20/);
  assert.match(listContent(sample,'sql'),/_group\.md.*orden: 10/);
  assert.match(listContent(sample,'sql/select'),/definicion.*todas-las-columnas/);
});

test('el orden sugerido respeta el límite para enteros seguros',()=>{
  const notes=sample.catalog.notes.map(note=>({...note,orden:Number.MAX_SAFE_INTEGER}));
  const group=listContent({...sample,catalog:{...sample.catalog,notes}},'aritmetica/dobles');
  assert.doesNotMatch(group,/orden: 90071992547410/);
  assert.match(group,/Reordena/);
});

test('la consulta devuelve la ruta de autoría y un orden disponible sin leer los generados',()=>{
  assert.match(listContent(sample),/matematicas\/aritmetica/);
  assert.match(listContent(sample,'aritmetica'),/matematicas\/aritmetica\/dobles/);
  const group=listContent(sample,'aritmetica/dobles');
  assert.match(group,/content\/matematicas\/aritmetica\/dobles\//);
  assert.match(group,/orden: 20/);
  assert.match(group,/definicion\.md/);
  assert.match(group,/Solo lectura/);
  assert.throws(()=>listContent(sample,'aritmetica/inventado'),/No se encontró/);
});

test('la consulta reconoce un grupo histórico y evita recomendar la ubicación secundaria de SQL',()=>{
  const result=listContent(sample,'sql/select');
  assert.match(result,/content\/analisis-de-datos\/sql\/select\//);
  assert.doesNotMatch(result,/lenguajes\/sql/);
  assert.match(result,/sql probar/);
  assert.match(result,/orden: 10/);
  assert.match(listContent(sample,'lenguajes/rust/hola-mundo'),/Solo lectura/);
  const previous=sample.catalog.technologies[0];
  const duplicates={...sample,catalog:{...sample.catalog,technologies:[...sample.catalog.technologies,
    {...previous,areaId:'ia'}]}};
  assert.throws(()=>listContent(duplicates,'aritmetica'),/Indica el área/);
});
