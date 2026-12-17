import {openSqlGroup, openCatalogSqlGroup} from './sql-tree-helpers';
import {test, expect, type Page} from '@playwright/test';
import {chooseHeaderArea, expectSelectedHeaderArea} from './header-helpers';
import {catalog,getTopics} from '../../src/content/catalog';

const dataArea=catalog.find(area=>area.id==='analisis-de-datos')!;
const dataTopics=getTopics('analisis-de-datos');
const disclosureCount=dataArea.items.filter(node=>node.kind==='group').length+
  dataTopics.reduce((n,topic)=>n+1+(topic.sections?.length ?? 0),0);
async function checkAreaContents(page:Page,id:string) {
  const area=catalog.find(candidate=>candidate.id===id)!;
  const empty=library(page).getByText('Sin apuntes todavía',{exact:true});
  if (area.items.length) {
    await expect(library(page).locator(':scope > ul > li')).toHaveCount(area.items.length);
    await expect(library(page).locator('details[open]')).toHaveCount(0);
  } else {
    await expect(empty).toBeVisible();
    await expect(library(page).getByRole('link')).toHaveCount(0);
    await expect(library(page).locator('details')).toHaveCount(0);
  }
}

const library = (page: Page) => page.locator('[data-catalog]');
const item = (page: Page, id: string) => library(page).locator(`[data-catalog-item="${id}"] > details`);
const sqlTopic = (page: Page) => item(page, 'sql').locator(':scope > summary');
const search = (page: Page) => page.locator('[data-search-surface="inline"]').getByRole('searchbox');
async function go(page: Page, route = '/') {
  await page.goto(route, {waitUntil: 'networkidle'});
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
}
async function noOverflow(page: Page) {
  expect(await page.evaluate(() => Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) > innerWidth + 1)).toBe(false);
  expect(await library(page).evaluate((element) => element.scrollWidth > element.clientWidth + 1)).toBe(false);
}

test('portada: catálogo completo contraído, despliegues independientes y navegación directa a un concepto', async ({page}) => {
  await go(page);
  await expect(library(page)).toHaveAttribute('data-catalog', 'analisis-de-datos');
  await expect(page.locator('[data-personal-shortcuts]')).toHaveCount(0);
  await expect(library(page).locator('details')).toHaveCount(disclosureCount);
  await expect(library(page).locator('details[open]')).toHaveCount(0);
  expect(await library(page).locator(':scope > ul > li > details > summary').evaluateAll((summaries) =>
    summaries.map((summary) => summary.getAttribute('aria-label')))).toEqual(dataArea.items.map(node=>node.label));
  await expect(sqlTopic(page)).toContainText('153 conceptos');
  expect(await library(page).locator('[data-topic-icon]:not([data-icon-kind="group"])').evaluateAll((icons) => icons.map((icon) => icon.getAttribute('data-topic-icon')))).toEqual([
    'Excel', 'Google Sheets', 'Power Query', 'SQL', 'Pandas', 'openpyxl', 'NumPy', 'SciPy', 'Matplotlib', 'Seaborn',
    'SQLAlchemy', 'sqlite3', 'mysql-connector-python', 'psycopg', 'requests', 'httpx', 'json', 'R', 'Power BI', 'Tableau',
    'dbt', 'Alteryx', 'Apache Spark (PySpark)', 'Apache Airflow', 'Databricks', 'Snowflake',
  ]);
  await sqlTopic(page).focus();
  await page.keyboard.press('Enter');
  await expect(item(page, 'sql')).toHaveAttribute('open', '');
  await library(page).getByLabel('Tablas y archivos', {exact: true}).click();
  await library(page).getByLabel('Pandas', {exact: true}).click();
  await expect(item(page, 'sql')).toHaveAttribute('open', '');
  const pandas = item(page, 'pandas');
  await expect(pandas.locator('[data-pandas-group]')).toHaveCount(33);
  await pandas.getByLabel('Series y DataFrame', {exact: true}).click();
  await expect(pandas.getByRole('link', {name: 'DataFrame', exact: true})).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
  expect(await page.evaluate(() => localStorage.getItem('alldoc-recents-v1'))).toBeNull();
  await noOverflow(page);
  await library(page).locator('img[data-topic-icon]').evaluateAll((images) => Promise.all(images.map((image) => (image as HTMLImageElement).decode())));
  await expect(page).toHaveScreenshot('catalogo.png');
  await item(page, 'hojas-de-calculo').locator(':scope > summary').click();
  await item(page, 'google-sheets').getByLabel('Google Sheets', {exact: true}).click();
  await expect(item(page, 'google-sheets').locator('[data-google-sheets-group]')).toHaveCount(dataTopics.find(t=>t.id==='google-sheets')!.sections!.length);
  await expect(page).toHaveURL(/\/$/);
  const where = await openCatalogSqlGroup(page, 'WHERE');
  await where.getByRole('link', {name: 'Definición', exact: true}).click();
  await expect(page).toHaveURL(/\/sql\/where$/);
  await expect(page.getByRole('heading', {name: 'WHERE', exact: true})).toBeVisible();
  if (page.viewportSize()!.width <= 996) await page.locator('.navbar__toggle').click();
  const sidebar = page.viewportSize()!.width <= 996
    ? page.locator('.navbar-sidebar .theme-doc-sidebar-menu')
    : page.locator('.theme-doc-sidebar-container .theme-doc-sidebar-menu');
  await expect(sidebar.getByRole('button', {name: 'SQL', exact: true})).toHaveAttribute('aria-expanded', 'true');
  await expect(sidebar.getByRole('button', {name: 'WHERE', exact: true})).toHaveAttribute('aria-expanded', 'true');
  if (page.viewportSize()!.width <= 996) await page.getByRole('button', {name: 'Cerrar barra de lateral', exact: true}).click();
  await expect(page.locator('.navbar')).not.toHaveClass(/navbar-sidebar--show/);
});

test('cambiar área conserva URL, búsqueda y accesos globales; contrae el catálogo y no persiste selección', async ({page}) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem('alldoc-favorites-v1')) {
      localStorage.setItem('alldoc-favorites-v1', JSON.stringify({version: 1, conceptIds: ['analisis-de-datos/sql/select']}));
      localStorage.setItem('alldoc-recents-v1', JSON.stringify({version: 1, items: [{conceptId: 'analisis-de-datos/sql/where', visitedAt: 100}]}));
    }
  });
  await go(page);
  const before = await page.evaluate(() => ({recents: localStorage.getItem('alldoc-recents-v1'), favorites: localStorage.getItem('alldoc-favorites-v1')}));
  await sqlTopic(page).click();
  await search(page).fill('filtrar en SQL');
  await chooseHeaderArea(page, 'Desarrollo web');
  await expect(page).toHaveURL(/\/$/);
  await expect(search(page)).toHaveValue('filtrar en SQL');
  await expect(page.locator('[data-search-surface="inline"]').getByRole('link').filter({has: page.getByText('WHERE',{exact:true})})).toContainText('WHERE');
  await expectSelectedHeaderArea(page, 'Desarrollo web');
  await page.getByRole('button', {name: 'Limpiar búsqueda', exact: true}).click();
  await expect(library(page)).toHaveAttribute('data-catalog', 'desarrollo-web');
  await checkAreaContents(page,'desarrollo-web');
  await expect(page.getByRole('region', {name: 'Favoritos', exact: true}).getByRole('link')).toContainText('SELECT');
  await expect(page.getByRole('region', {name: 'Recientes', exact: true}).getByRole('link').filter({has: page.getByText('WHERE',{exact:true})})).toContainText('WHERE');
  await chooseHeaderArea(page, 'Análisis de datos');
  await expect(library(page).locator('details[open]')).toHaveCount(0);
  await chooseHeaderArea(page, 'IA');
  await page.reload({waitUntil: 'networkidle'});
  await expect(library(page)).toHaveAttribute('data-catalog', 'analisis-de-datos');
  expect(await page.evaluate(() => ({recents: localStorage.getItem('alldoc-recents-v1'), favorites: localStorage.getItem('alldoc-favorites-v1')}))).toEqual(before);
  await chooseHeaderArea(page, 'IA');
  await expectSelectedHeaderArea(page, 'IA');
  await expect(page.locator('.navbar')).not.toHaveClass(/navbar-sidebar--show/);
  await expect(library(page)).toHaveAttribute('data-catalog', 'ia');
  await expect(page).toHaveURL(/\/$/);
});

test('páginas de área: mismo catálogo, sidebar independiente y áreas vacías sin contenido ficticio', async ({page}) => {
  await go(page, '/apuntes/analisis-de-datos');
  await expect(library(page).locator('details')).toHaveCount(disclosureCount);
  await expect(library(page).locator('details[open]')).toHaveCount(0);
  await sqlTopic(page).click();
  await expect(item(page, 'sql').getByRole('link')).toHaveCount(0);
  await expect(item(page, 'sql').locator('a')).toHaveCount(153);
  await noOverflow(page);
  await expect(page).toHaveScreenshot('area.png');
  if (page.viewportSize()!.width > 996) await expect(page.locator('.theme-doc-sidebar-container').getByRole('button', {name: 'SQL', exact: true})).toHaveAttribute('aria-expanded', 'false');
  for (const [areaId, title] of [['desarrollo-web', 'Desarrollo web'], ['ia', 'IA']]) {
    await chooseHeaderArea(page, title);
    await expect(page).toHaveURL(new RegExp(`/apuntes/${areaId}$`));
    await expect(page.getByRole('heading', {level: 1, name: title, exact: true})).toHaveCount(1);
    await expect(library(page)).toHaveAttribute('data-catalog', areaId);
    await checkAreaContents(page,areaId);
    await noOverflow(page);
  }
});

test('buscar y limpiar conserva despliegues; el catálogo no crea otro panel de scroll', async ({page}) => {
  await go(page);
  await sqlTopic(page).click();
  await library(page).getByLabel('Conexiones SQL', {exact: true}).click();
  await library(page).getByLabel('mysql-connector-python', {exact: true}).click();
  await search(page).fill('ordenar');
  await expect(library(page)).not.toBeVisible();
  await page.getByRole('button', {name: 'Limpiar búsqueda', exact: true}).click();
  for (const name of ['sql', 'conexiones-sql', 'mysql-connector-python']) await expect(item(page, name)).toHaveAttribute('open', '');
  expect(await library(page).evaluate((element) => ({overflow: getComputedStyle(element).overflowY, scrolls: element.scrollHeight > element.clientHeight + 1}))).toEqual({overflow: 'visible', scrolls: false});
  await noOverflow(page);
  await sqlTopic(page).focus();
  await page.keyboard.press('Space');
  await expect(item(page, 'sql')).not.toHaveAttribute('open');
  await expect(item(page, 'conexiones-sql')).toHaveAttribute('open', '');
});

test('URL directa de WHERE y recarga abren solo SQL y sus categorías padre', async ({page}) => {
  await go(page, '/apuntes/analisis-de-datos/sql/where');
  for (let pass = 0; pass < 2; pass++) {
    if (pass) {
      await page.reload({waitUntil: 'networkidle'});
      await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
    }
    const compact = page.viewportSize()!.width <= 996;
    if (compact) await page.locator('.navbar__toggle').click();
    const menu = page.locator(compact ? '.navbar-sidebar .theme-doc-sidebar-menu' : '.theme-doc-sidebar-container .theme-doc-sidebar-menu');
    await expect(menu.getByRole('button', {name: 'SQL', exact: true})).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('button', {name: 'WHERE', exact: true})).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('button', {name: 'SELECT', exact: true})).toHaveAttribute('aria-expanded', 'false');
    await expect(menu.locator('[aria-expanded="true"]')).toHaveCount(2);
    for (const label of ['Tablas y archivos', 'Cálculo científico', 'Visualización', 'Conexiones SQL', 'Peticiones y formatos']) {
      await expect(menu.getByRole('button', {name: label, exact: true})).toHaveAttribute('aria-expanded', 'false');
    }
    if (compact) await page.getByRole('button', {name: 'Cerrar barra de lateral', exact: true}).click();
    await expect(page).toHaveURL(/\/sql\/where$/);
  }
});
