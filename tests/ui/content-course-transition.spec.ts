import {expect,test} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
import {RECENTS_KEY} from '../../src/lib/personal-library';

const stage=process.env.ALLDOC_MIGRATION_PASS;
const state='tmp/transition-profile/';
test.skip(!stage,'Comparar la compilación anterior, la migrada y su reversión en el mismo origen.');

const cases=[
  {tool:'powerbi',path:'visuales-basicos/definicion',title:'Visuales básicos',label:'Tecnologia'},
  {tool:'tableau',path:'graficos-basicos/definicion',title:'Gráficos básicos',label:'Sur'},
  {tool:'google-sheets',path:'arrays-y-expansion/arrayformula',title:'ARRAYFORMULA',label:''},
  {tool:'power-query',path:'power-query-y-etl/definicion',title:'Power Query y ETL',label:''},
  {tool:'dbt',path:'fundamentos-de-dbt/definicion',title:'Fundamentos de dbt',label:''},
  {tool:'alteryx',path:'workflows-y-entorno/definicion',title:'Workflows y entorno',label:''},
  {tool:'pyspark',path:'spark-session/definicion',title:'SparkSession',label:''},
  {tool:'airflow',path:'orquestacion/definicion',title:'Orquestación y DAGs',label:''},
  {tool:'databricks',path:'arquitectura-y-fundamentos/definicion',title:'Arquitectura y fundamentos',label:''},
  {tool:'snowflake',path:'arquitectura/definicion',title:'Arquitectura',label:''},
];

for(const {tool,path,title,label} of cases) test.describe(tool,()=>{
  const snapshot=state+tool+'.json';
  test.use({storageState:stage && stage!=='before' ? snapshot : undefined});
  test('conserva identidad, datos y navegación',async ({page,context})=>{
    test.setTimeout(60000);
    const id='analisis-de-datos/'+tool+'/'+path;
    const url='/apuntes/'+id;
    if(stage!=='before'){
      await page.goto('/',{waitUntil:'networkidle'});
      expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).items[0].conceptId,RECENTS_KEY)).toBe(id);
    }
    await page.goto(url,{waitUntil:'networkidle'});
    await expect(page.getByRole('heading',{level:1})).toHaveText(title);
    if(stage==='before') await page.getByRole('button',{name:'Guardar en favoritos',exact:true}).click();
    await expect(page.getByRole('button',{name:'Quitar de favoritos',exact:true})).toBeVisible();
    await expect(page.locator('article a[download]').first()).toHaveAttribute('href',new RegExp('/practice/'+tool+'/'));
    if(tool!=='google-sheets'){
      if(label) await expect(page.locator(`[data-bar="${label}"]`)).toBeVisible();
      await expect(page.locator('[data-practice-trigger]')).toHaveCount(0);
    }else{
      await page.getByRole('button',{name:'Practicar Google Sheets',exact:true}).click();
      const cell=(key:string)=>page.locator(`[data-excel-cell="Practica!${key}"]`);
      await expect(cell('B2')).toBeVisible({timeout:25000});
      const input=page.getByRole('textbox',{name:'Valor o fórmula'});
      await cell('B2').click();
      if(stage==='before'){
        await input.fill('=3*9');
        await input.press('Enter');
      }
      await expect(cell('B2')).toHaveText('27');
      await cell('B2').click();
      await expect(input).toHaveValue('=3*9');
      await expect(page.getByText('Guardado local',{exact:true})).toBeVisible();
      await page.goto(url,{waitUntil:'networkidle'});
      await page.getByRole('button',{name:'Probar este ejemplo: Calcular importes en bloque'}).click();
      await expect(cell('A8')).toHaveText('300',{timeout:25000});
      await expect(cell('B2')).toHaveText('27');
      await expect(page.getByText('Guardado local',{exact:true})).toBeVisible();
      await page.goto(url,{waitUntil:'networkidle'});
    }
    if(stage==='before'){
      await mkdir(state,{recursive:true});
      await context.storageState({path:snapshot,indexedDB:true});
    }
    const next=page.locator('.pagination-nav__link--next');
    const target=await next.getAttribute('href');
    await next.click();
    await expect(page).toHaveURL(target!);
    await page.locator('.pagination-nav__link--prev').click();
    await expect(page).toHaveURL(url);
  });
});
