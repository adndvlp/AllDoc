import {expect,test} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
import {RECENTS_KEY} from '../../src/lib/personal-library';

const stage=process.env.ALLDOC_MIGRATION_PASS;
const state='tmp/transition-profile/';
const snapshot=state+'draft.json';
test.skip(!stage,'El recorrido se ejecuta sobre la compilación anterior, la nueva y la restaurada.');
test.use({storageState:stage && stage!=='before' ? snapshot : undefined});

test('Excel conserva el favorito, el reciente, el borrador y las fórmulas',async ({page,context})=>{
  test.setTimeout(65_000);
  const id='analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion';
  const url='/apuntes/'+id;
  if (stage!=='before') {
    await page.goto('/',{waitUntil:'networkidle'});
    expect(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)!).items[0].conceptId,RECENTS_KEY)).toBe(id);
  }
  await page.goto(url,{waitUntil:'networkidle'});
  if (stage==='before') await page.getByRole('button',{name:'Guardar en favoritos',exact:true}).click();
  await expect(page.getByRole('button',{name:'Quitar de favoritos',exact:true})).toBeVisible();
  await expect(page.locator('[data-content-sheet] td[data-selected]')).toHaveCount(8);
  await page.getByRole('button',{name:'Practicar Excel',exact:true}).click();
  const cell=(key:string)=>page.locator('[data-excel-cell="'+key+'"]');
  await expect(cell('Scratch!A1')).toBeVisible({timeout:30000});
  const input=page.getByRole('textbox',{name:'Valor o fórmula'});
  if (stage==='before') {
    await cell('Scratch!B2').click();
    await input.fill('=12+30');
    await input.press('Enter');
  }
  await expect(cell('Scratch!B2')).toHaveText('42');
  await cell('Scratch!B2').click();
  await expect(input).toHaveValue('=12+30');
  await expect(page.getByText('Guardado local',{exact:true})).toBeVisible();
  if (stage==='before') {
    await mkdir(state,{recursive:true});
    await context.storageState({path:snapshot,indexedDB:true});
  }
  await page.goto('/apuntes/analisis-de-datos/excel/agregaciones/sum',{waitUntil:'networkidle'});
  await page.getByRole('button',{name:'Probar este ejemplo: Sumar pedidos'}).click();
  await expect(cell('Scratch!A1')).toHaveText('2100',{timeout:20000});
  await expect(cell('Scratch!B2')).toHaveText('42');
  await page.goto(url,{waitUntil:'networkidle'});
  await page.locator('.pagination-nav__link--next').click();
  await expect(page).toHaveURL(/tipos-de-datos-y-formatos$/);
  await page.locator('.pagination-nav__link--prev').click();
  await expect(page).toHaveURL(url);
});
