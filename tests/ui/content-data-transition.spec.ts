import {expect,test} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
import {RECENTS_KEY} from '../../src/lib/personal-library';

const stage=process.env.ALLDOC_MIGRATION_PASS;
const state='tmp/transition-profile/';
test.skip(!stage,'Se usa con el mismo perfil y origen antes y después de la conversión.');

const courses=[
  ['pandas','series-y-dataframe',true],
  ['openpyxl','workbook',true],
  ['numpy','ndarray-y-fundamentos',true],
  ['scipy','entorno',true],
  ['matplotlib','fundamentos',true],
  ['seaborn','introduccion',true],
  ['sqlalchemy','sqlalchemy-arquitectura',true],
  ['sqlite3','conexion-a-sqlite',true],
  ['mysql-connector-python','instalacion-y-db-api',false],
  ['psycopg','instalacion-y-compatibilidad',false],
  ['requests','http-y-apis',true],
  ['httpx','fundamentos-http',true],
  ['json','formato-json',true],
  ['r','entorno-y-paquetes',true],
] as const;

for (const [tool,group,local] of courses) test.describe(tool,()=>{
  const snapshot=state+tool+'.json';
  test.use({storageState:stage && stage!=='before' ? snapshot : undefined});
  test('mantiene la ficha, los datos y el acceso a la práctica',async({page,context})=>{
    test.setTimeout(85000);
    const id=`analisis-de-datos/${tool}/${group}/definicion`;
    const url='/apuntes/'+id;
    if(stage!=='before'){
      await page.goto('/',{waitUntil:'networkidle'});
      expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).items[0].conceptId,RECENTS_KEY)).toBe(id);
    }
    await page.goto(url,{waitUntil:'networkidle'});
    if(stage==='before') await page.getByRole('button',{name:'Guardar en favoritos',exact:true}).click();
    await expect(page.getByRole('button',{name:'Quitar de favoritos',exact:true})).toBeVisible();
    await expect(page.locator('article a[download]').first()).toHaveAttribute('href',new RegExp('/practice/'+tool+'/'));
    const trigger=page.locator('[data-practice-trigger]');
    if(local){
      const draft=`print(42) # ${tool}`;
      const action=page.locator('[data-practice-example]').first();
      await expect(action).toBeVisible();
      const editor=page.locator('dialog[data-practice-panel] .cm-content');
      if(stage==='before') await action.click();
      else await trigger.click();
      await expect(editor).toBeVisible({timeout:35000});
      if(stage==='before'){
        await expect(editor).not.toBeEmpty();
        await editor.fill(draft);
      }
      await expect(editor).toHaveText(draft);
      await expect(page.getByText('Guardado local',{exact:true})).toBeVisible({timeout:12000});
      await page.goto(url,{waitUntil:'networkidle'});
    }else{
      await expect(trigger).toHaveCount(0);
    }
    if(stage==='before'){
      await mkdir(state,{recursive:true});
      await context.storageState({path:snapshot,indexedDB:true});
    }
    const next=page.locator('.pagination-nav__link--next');
    const path=await next.getAttribute('href');
    await next.click();
    await expect(page).toHaveURL(path!);
    await page.locator('.pagination-nav__link--prev').click();
    await expect(page).toHaveURL(url);
  });
});
