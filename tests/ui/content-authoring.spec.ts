import {test,expect} from '@playwright/test';
import {RECENTS_KEY} from '../../src/lib/personal-library';

test.skip(process.env.ALLDOC_CONTENT_FIXTURE !== '1','Se ejecuta con la plantilla de autoría en un árbol aislado.');
const id = 'matematicas/aritmetica/dobles/definicion';
const path = '/apuntes/' + id;

test('un área nueva llega a portada, búsqueda, paginación, favoritos y recientes',async ({page}) => {
  const resources: string[] = [];
  page.on('request',request => resources.push(request.url()));
  await page.goto('/',{waitUntil:'networkidle'});
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated','true');
  expect(resources.filter(url => /notes-v1|\.wasm|practice-session/.test(url))).toEqual([]);
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('doble de una cantidad');
  const result = search.locator(`a[href="${path}"]`);
  await expect(result).toHaveCount(1);
  await result.click();
  await expect(page).toHaveURL(path);
  await expect(page.getByRole('heading',{level:1})).toHaveText('El doble de una cantidad');
  await expect(page.getByRole('cell',{name:'Primera'})).toBeVisible();
  await expect(page.locator('[data-content-result]').getByText(/seis fichas/)).toBeVisible();
  await expect(page.getByRole('heading',{level:2,name:'Idea intuitiva'})).toBeVisible();
  await expect(page.getByRole('link',{name:'dle.rae.es'})).toHaveAttribute('href','https://dle.rae.es/doble');
  const details = page.locator('[data-content-note] details').first();
  await expect(details.getByText(/Diez/)).toBeHidden();
  await details.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(details.getByText(/Diez/)).toBeVisible();
  await page.getByRole('button',{name:'Guardar en favoritos',exact:true}).click();
  await page.reload({waitUntil:'networkidle'});
  await expect(page.getByRole('button',{name:'Quitar de favoritos',exact:true})).toBeVisible();
  expect(await page.evaluate(key => JSON.parse(localStorage.getItem(key)!).items[0].conceptId, RECENTS_KEY)).toBe(id);
  await page.locator('.pagination-nav__link--next').click();
  await expect(page.locator('article pre').first()).toContainText('<output>3 + 3</output>');
  await expect(page.locator('article output')).toHaveCount(0);
  await expect(page.getByRole('button',{name:/Practicar/})).toHaveCount(0);
  await page.locator('.pagination-nav__link--prev').click();
  await expect(page).toHaveURL(path);
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await page.goto('/apuntes/matematicas',{waitUntil:'networkidle'});
  await expect(page.getByRole('heading',{level:1})).toHaveText('Matemáticas');
  await page.locator('summary[aria-label="Aritmética"]').click();
  await page.locator('summary[aria-label="El doble de una cantidad"]').click();
  await expect(page.locator(`[data-catalog] a[href="${path}"]`)).toBeVisible();
});

test('el documento se lee sin JavaScript', async ({browser,baseURL}) => {
  const page=await browser.newPage({javaScriptEnabled:false,baseURL});
  try {
    await page.goto(path);
    await expect(page.getByRole('table')).toBeVisible();
    await expect(page.locator('[data-content-result]')).toContainText('seis fichas');
    await expect(page.locator('[data-content-note] details summary')).toHaveText(['Ver respuesta','Ver solución']);
  } finally { await page.close(); }
});
