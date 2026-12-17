import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,readFile,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {rehearse,differences} from '../scripts/content/migrate.mjs';
import {apply,hash,withManifest} from '../scripts/content/files.mjs';
import {mkdir} from 'node:fs/promises';
import JSZip from 'jszip';

test('solo se adopta una página comprobada por el generador anterior',async t=>{
  const root=await mkdtemp(join(tmpdir(),'alldoc-transferencia-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const folder='docs/analisis-de-datos/excel/libro-hojas-y-celdas';
  const page=folder+'/definicion.mdx';
  const target=join(root,page);
  await mkdir(join(root,folder),{recursive:true});
  await writeFile(target,'anterior');
  const plan=withManifest(new Map([[page,'nueva']]));
  await assert.rejects(apply(plan,root),/ajeno/);
  await assert.rejects(apply(plan,root,{transfer:new Map([[page,hash('otra')]])}),/modificado/);
  assert.equal(await readFile(target,'utf8'),'anterior');
  await apply(plan,root,{transfer:new Map([[page,hash('anterior')]])});
  assert.equal(await readFile(target,'utf8'),'nueva');
});

test('el ensayo convierte un grupo y localiza pérdidas por ficha sin publicar',async t=>{
  const root=await mkdtemp(join(tmpdir(),'alldoc-migracion-'));
  t.after(()=>rm(root,{recursive:true,force:true}));
  const {before,after,changes}=await rehearse('excel',{root,group:'libro-hojas-y-celdas'});
  assert.deepEqual(changes,[]);
  assert.equal(after.groups.length,1);
  const children=after.groups[0].children;
  children[0].body.examples[0].id='distinto';
  delete children[1].body.examples[0].blocks;
  children[2].body.examples[0].code='=SUM(A1:A2)';
  const errors=differences(before,after);
  assert.equal(errors.length,3);
  assert.match(errors[0],/definicion.*id/);
  assert.match(errors[1],/rangos-y-seleccion.*blocks/);
  assert.match(errors[2],/tipos-de-datos-y-formatos.*code/);
});
for (const tool of ['excel','powerbi','tableau','google-sheets',
  'power-query','dbt','alteryx','pyspark','airflow','databricks','snowflake',
  'pandas','openpyxl','numpy','scipy','matplotlib','seaborn','sqlalchemy','sqlite3','mysql-connector-python','psycopg','requests','httpx','json','r']) {
  test(tool+' conserva todas las fichas, pasos, ejemplos, descargas y datos',async t=>{
    const root=await mkdtemp(join(tmpdir(),'alldoc-migracion-'));
    t.after(()=>rm(root,{recursive:true,force:true}));
    const result=await rehearse(tool,{root});
    assert.deepEqual(result.changes.slice(0,5),[]);
    assert.ok(result.after.groups.length>1);
    if (tool==='airflow' || tool==='databricks') {
      const [group,file] = tool==='airflow'
        ? ['pipeline-ventas','dag_resumen_ventas.py']
        : ['ingesta-de-datos','preparar-archivos.py'];
      const path=join(root,'content/analisis-de-datos',tool,group,'definicion.md');
      const source=await readFile(path,'utf8');
      await writeFile(path,source.replace('```python\n','```python\n# solo para la prueba\n'));
      const updated=await result.read();
      const zip=await JSZip.loadAsync(updated.downloads[tool+'-laboratorio.zip'],{checkCRC32:true});
      assert.match(await zip.file(tool+'-laboratorio/'+file).async('string'),/# solo para la prueba/);
      await writeFile(path,source.replace('Ejemplo [1]','Ejemplo [otro]'));
      await assert.rejects(result.read(),/definicion\.md.*ejemplo/);
    }
    if (tool==='google-sheets') {
      assert.deepEqual(JSON.parse(result.after.bootstrap).map(sheet=>sheet.name),['Ventas','Clientes','Productos','Practica']);
      const examples=result.after.groups.flatMap(g=>g.children).flatMap(c=>c.body.examples);
      assert.equal(examples.filter(e=>!e.external && e.language==='excel-formula').length,159);
      assert.ok(examples.filter(e=>e.id.startsWith('google-sheets/query/')).every(e=>e.external));
    }
    if (tool==='excel') {
      const sample=result.after.groups.find(g=>g.key==='agregaciones').children.flatMap(c=>c.body.examples)
        .find(item=>item.code.startsWith('=SUM('));
      assert.ok(sample);
      sample.code='';
      assert.match(differences(result.before,result.after)[0],/agregaciones.*code/);
      const book=JSON.parse(result.after.bootstrap);
      assert.equal(book.length,6);
      const path=join(root,'specs/excel.md');
      const text=await readFile(path,'utf8');
      await writeFile(path,text.replace('**Sales**','**Ausente**'));
      await assert.rejects(result.read(),/Excel|hojas|Sales/);
    }
  });
}
