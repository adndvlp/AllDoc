import {expect,test} from '@playwright/test';
import {openPracticeRegion,practiceResults} from './practice-helpers';

test.skip(process.env.ALLDOC_EXTENSIONS_FIXTURE!=='1','Requiere la muestra de fixture.mjs --extensions.');

test('SQL da a un Markdown sus dos ubicaciones y el mismo borrador SQLite',async({page})=>{
  test.setTimeout(70_000);
  const primary='/apuntes/analisis-de-datos/sql/select/dos-precios';
  const second='/apuntes/lenguajes/sql/select/dos-precios';
  await page.goto(primary,{waitUntil:'networkidle'});
  await expect(page.getByRole('heading',{level:1})).toHaveText('El doble de un precio');
  await page.getByRole('button',{name:'Guardar en favoritos',exact:true}).click();
  await page.locator('[data-practice-example]').click();
  const panel=page.locator('dialog[data-practice-panel]');
  const editor=panel.getByRole('textbox',{name:'Código SQL'});
  await expect(editor).toHaveText('SELECT 15+15 AS total;');
  await panel.getByRole('button',{name:'Ejecutar',exact:true}).click();
  await openPracticeRegion(page,'results');
  await expect(practiceResults(page).getByRole('cell',{name:'30',exact:true})).toBeVisible();
  await expect(page.getByText('Guardado local',{exact:true})).toBeVisible();
  await page.goto(second,{waitUntil:'networkidle'});
  await expect(page.getByRole('button',{name:'Quitar de favoritos',exact:true})).toBeVisible();
  await expect(page.locator('.pagination-nav__link--prev')).toHaveAttribute('href','/apuntes/lenguajes/sql/comentarios');
  await expect(page.locator('.pagination-nav__link--next')).toHaveAttribute('href','/apuntes/lenguajes/sql/limit');
  await page.locator('[data-practice-trigger]').click();
  await expect(editor).toHaveText('SELECT 15+15 AS total;');
});

test('una ficha en Rust muestra una hoja y una gráfica sin habilitar una receta de compilación',async({page})=>{
  const path='/apuntes/lenguajes/rust/hola-mundo/dos-precios';
  await page.goto(path,{waitUntil:'networkidle'});
  await expect(page.getByRole('heading',{level:1})).toHaveText('Comparar dos cantidades');
  await expect(page.locator('[data-content-note] figure')).toHaveCount(2);
  await expect(page.locator('[data-content-sheet="Ventas"] [data-selected]')).toHaveText(['Seleccionada, 6','Seleccionada, 4']);
  await expect(page.locator('[data-practice-trigger], [data-practice-example]')).toHaveCount(0);
  await page.locator('.pagination-nav__link--prev').click();
  await expect(page).toHaveURL(/\/rust\/hola-mundo\/proyecto-cargo$/);
});
