import {expect,test} from '@playwright/test';
test.skip(process.env.ALLDOC_COURSE_FIXTURE!=='1','Se ejecuta con los ejemplos de fixture.mjs --courses.');

for (const [tool,group,sheet] of [
  ['excel','libro-hojas-y-celdas','Scratch'],
  ['google-sheets','celdas-y-rangos','Practica'],
  ['powerbi','visuales-basicos',''],
  ['tableau','graficos-basicos',''],
  ['pandas','series-y-dataframe',''],
  ['r','entorno-y-paquetes',''],
  ['mysql-connector-python','instalacion-y-db-api',''],
]) test('una ficha normal hereda los recursos de '+tool,async ({page})=>{
  const url='/apuntes/analisis-de-datos/'+tool+'/'+group;
  await page.goto(url+'/definicion',{waitUntil:'networkidle'});
  await page.locator('.pagination-nav__link--next').click();
  await expect(page).toHaveURL(url+'/dos-precios');
  await expect(page.getByRole('heading',{level:1})).toHaveText('El doble de un precio');
  const link=page.locator('[data-content-note] a[download]').first();
  await expect(link).toHaveAttribute('href',new RegExp('^/practice/'+tool+'/'));
  if (sheet) {
    if (tool==='google-sheets') await expect(page.locator('[data-content-sheet="Ventas"] [data-selected]')).toHaveCount(2);
    await page.locator('[data-practice-example]').click();
    await expect(page.locator(`[data-excel-cell="${sheet}!A1"]`)).toHaveText('30',{timeout:20000});
  } else if (tool==='pandas' || tool==='r') {
    await expect(link).toHaveAttribute('href','/practice/'+tool+'/datos.'+(tool==='pandas'?'py':'R'));
    await page.locator('[data-practice-example]').click();
    await expect(page.locator('dialog[data-practice-panel] .cm-content')).toContainText('print(15 + 15)');
  } else {
    await expect(page.locator('[data-practice-example], [data-practice-trigger]')).toHaveCount(0);
    await page.getByText(/^Preparar (el modelo|los datos|tu entorno) de/).click();
    await expect(link).toBeVisible();
  }
});
