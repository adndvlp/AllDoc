import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readContent} from '../scripts/content/validate.mjs';
import {listContent} from '../scripts/content/list.mjs';

const sample=await readContent('plantillas/contenido');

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
