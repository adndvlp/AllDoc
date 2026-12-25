import {readFileSync} from 'node:fs';
import {expect, test, type Page} from '@playwright/test';

// Revisión de las fichas publicadas en celular y laptop (specs/contenido/07-didactica.md §9, paso 5).
// scripts/content/visual-scope.mjs escribe la lista. Sin ella, esta suite no tiene nada que revisar.
type Practica = {id: string; codigo: string; salida: string};
type Ficha = {id: string; titulo: string; nota: string; ejemplos: string[]; practica: Practica[] | null};
const list = process.env.ALLDOC_FICHAS;
const fichas: Ficha[] = list ? JSON.parse(readFileSync(list, 'utf8')).fichas : [];

function watch(page: Page) {
  const errors: string[] = [], engine: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {if (message.type() === 'error') errors.push(message.text());});
  page.on('response', response => {if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());});
  page.on('request', request => {
    if (/\.wasm(?:$|\?)|\/frame\.html|\/practice\/.*\/datos\./.test(request.url())) engine.push(request.url());
  });
  return {errors, engine};
}

async function open(page: Page, ficha: Ficha) {
  const response = await page.goto('/apuntes/' + ficha.id, {waitUntil: 'load'});
  expect(response?.status(), 'La página responde').toBe(200);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const note = page.locator(`[data-content-note="${ficha.nota}"]`);
  await expect(note).toBeVisible();
  return note;
}

if (!fichas.length) test('fichas publicadas', () => {
  test.skip(true, 'Indica en ALLDOC_FICHAS la lista de scripts/content/visual-scope.mjs.');
});

for (const ficha of fichas) {
  test('lectura: ' + ficha.id, async ({page}, info) => {
    test.setTimeout(60_000);
    const {errors, engine} = watch(page);
    const note = await open(page, ficha);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('article h1').first()).toHaveText(ficha.titulo);
    expect(await note.locator('[data-content-example]').evaluateAll(items =>
      items.map(item => item.getAttribute('data-content-example'))), 'Ejemplos').toEqual(ficha.ejemplos);
    const before = await note.locator('nav[aria-label="Antes de empezar"] a').allInnerTexts();
    expect(new Set(before).size, '«Antes de empezar» no repite enlaces').toBe(before.length);
    const captions = await note.locator('figure figcaption').allTextContents();
    expect(captions.filter(text => text.trim().length <= 15), 'Figuras sin una descripción completa').toEqual([]);
    if (ficha.practica) expect(await note.locator('button[data-practice-example]').evaluateAll(items =>
      items.map(item => item.getAttribute('data-practice-example'))), 'Ejemplos con práctica').toEqual(ficha.practica.map(({id}) => id));

    await expect(note.locator('.theme-code-block.language-text').getByRole('button'), 'Un resultado se mira, no se copia').toHaveCount(0);

    // La respuesta y la solución se abren antes de medir: también forman parte de la lectura.
    // «Ejecutar en tu entorno», que añade la receta de un lenguaje, queda cerrado: lo revisan las pruebas de su curso.
    for (const label of ['Ver respuesta', 'Ver solución']) {
      const answer = note.locator('details', {has: page.locator('summary', {hasText: label})});
      await expect(answer).toHaveCount(1);
      await answer.locator('summary').click();
      await expect(answer).toHaveAttribute('open');
    }
    const layout = await note.evaluate(async element => {
      await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
      const root = document.documentElement;
      const panel = element.closest('[data-scroll-panel="content"]')!;
      const label = (item: Element) => item.tagName.toLowerCase() + ' «' + (item.textContent ?? '').trim().slice(0, 60) + '»';
      const shown = (item: Element) => item instanceof HTMLElement && item.clientWidth > 0 && !item.closest('.sr-only');
      const clipped = [...element.querySelectorAll('*')].filter(item => shown(item) && item.scrollWidth > item.clientWidth + 1
        && /auto|scroll|hidden|clip/.test(getComputedStyle(item).overflowX))
        .map(item => label(item) + ' +' + (item.scrollWidth - item.clientWidth) + ' px');
      const outside = [...element.querySelectorAll('figure, details, pre, h2, h3, p, li, button, nav')].filter(item => {
        const box = item.getBoundingClientRect();
        return shown(item) && (box.left < -1 || box.right > root.clientWidth + 1);
      }).map(label);
      panel.scrollTo({top: panel.scrollHeight, behavior: 'instant'});
      const practice = document.querySelector('[data-practice-trigger]')?.getBoundingClientRect();
      const next = document.querySelector('.pagination-nav__link--next')?.getBoundingClientRect();
      const covered = Boolean(practice && next && next.right > practice.left && next.left < practice.right
        && next.bottom > practice.top && next.top < practice.bottom);
      panel.scrollTo({top: 0, behavior: 'instant'});
      return {clipped, outside, covered, figures: element.querySelectorAll('figure').length,
        excess: Math.max(root.scrollWidth - root.clientWidth, panel.scrollWidth - panel.clientWidth),
        height: root.clientHeight + panel.scrollHeight - panel.clientHeight};
    });

    // La captura se guarda aunque una medida falle, para poder ver qué pasó.
    const size = page.viewportSize()!;
    await page.setViewportSize({width: size.width, height: layout.height + 2});
    await page.screenshot({path: 'test-results/capturas/' + info.project.name + '/' + ficha.id + '.png', animations: 'disabled'});
    await page.setViewportSize(size);
    console.log([info.project.name, ficha.id, layout.height + ' px de alto', 'imágenes ' + layout.figures,
      'ejemplos ' + ficha.ejemplos.length, 'cortes ' + layout.clipped.length, 'fuera ' + layout.outside.length].join(' · '));

    expect.soft(layout.clipped, 'Contenido cortado o con desplazamiento horizontal').toEqual([]);
    expect.soft(layout.outside, 'Elementos fuera de la pantalla').toEqual([]);
    expect.soft(layout.excess, 'La página no es más ancha que la pantalla').toBeLessThanOrEqual(1);
    expect.soft(layout.covered, 'El botón de práctica no tapa «Siguiente»').toBe(false);
    expect.soft(engine, 'Leer la ficha no descarga la práctica').toEqual([]);
    expect(errors, 'Errores de la página').toEqual([]);
  });

  for (const {id, codigo, salida} of ficha.practica ?? []) test('práctica: ' + id, async ({page}, info) => {
    test.setTimeout(90_000);
    const {errors, engine} = watch(page);
    const note = await open(page, ficha);
    await note.locator(`button[data-practice-example="${id}"]`).click();
    const book = page.getByRole('dialog').locator('[data-excel-workbook]');
    await expect(book).toBeVisible({timeout: 20_000});
    const formulas = codigo.split('\n');
    // La práctica abre su hoja de trabajo: Scratch en Excel, Practica en Google Sheets.
    // Cada fórmula ocupa la columna A cada diez filas y su resultado puede extenderse desde ahí.
    const results = () => book.locator('[data-excel-cell]').evaluateAll((cells, count) => {
      const values = new Map(cells.map(cell => [cell.getAttribute('data-excel-cell')!.split('!').at(-1)!, cell.textContent ?? '']));
      const width = Math.max(...[...values.keys()].map(key => key.charCodeAt(0) - 64)), height = values.size / width;
      return Array.from({length: count}, (_, index) => {
        const first = 1 + index * 10, last = count === 1 ? height : first + 9;
        const rows = Array.from({length: last - first + 1}, (_, y) => Array.from({length: width}, (_, x) =>
          values.get(String.fromCharCode(65 + x) + (first + y)) ?? '').join('\t').replace(/\t+$/, ''));
        while (rows.length > 1 && rows.at(-1) === '') rows.pop();
        return rows.join('\n');
      }).join('\n');
    }, formulas.length);
    await expect.poll(results, {message: 'Resultado en la hoja', timeout: 30_000}).toBe(salida);
    for (const [index, formula] of formulas.entries()) {
      await book.locator(`[data-excel-cell$="!A${1 + index * 10}"]`).click();
      await expect(book.getByRole('textbox', {name: 'Valor o fórmula', exact: true})).toHaveValue(formula);
    }
    expect(engine.length, 'La práctica descarga el motor al abrirse').toBeGreaterThan(0);
    expect(errors, 'Errores de la página').toEqual([]);
    console.log([info.project.name, id, 'práctica', JSON.stringify(salida)].join(' · '));
  });
}
