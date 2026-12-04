import {expect, test, type Page} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import JSZip from 'jszip';
import {expectSelectedHeaderArea, goHome} from './header-helpers';

const definition = '/apuntes/lenguajes/c/punteros/definicion';
const indirection = '/apuntes/lenguajes/c/punteros/indireccion';

async function go(page: Page, path: string) {
  await page.goto(path);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
}

test('c: catálogo cerrado, ruta directa y receta local de Indirección', async ({page}) => {
  await go(page, '/apuntes/lenguajes');
  const topic = page.locator('[data-catalog-item="c"]');
  const group = topic.locator('[data-c-group="punteros"]');
  await expect(topic.locator('details[open]')).toHaveCount(0);
  await topic.locator(':scope > details > summary').press('Enter');
  await expect(group.locator('details')).not.toHaveAttribute('open');
  await group.getByLabel('Punteros', {exact: true}).press('Space');
  await expect(group.getByRole('link').first()).toHaveAccessibleName('Definición');
  await group.getByRole('link', {name: 'Indirección *', exact: true}).click();
  await expect(page).toHaveURL(indirection);
  await go(page, indirection);
  await expectSelectedHeaderArea(page, 'Lenguajes');
  await expect(page.getByRole('heading', {level: 1, name: 'Indirección *', exact: true})).toBeVisible();

  const toggle = page.locator('.navbar__toggle');
  const compact = await toggle.isVisible();
  if (compact) await toggle.click();
  const sidebar = page.locator(compact ? '.navbar-sidebar .theme-doc-sidebar-menu' : '.theme-doc-sidebar-container .theme-doc-sidebar-menu');
  await expect(sidebar.getByRole('button', {name: 'C', exact: true})).toHaveAttribute('aria-expanded', 'true');
  await expect(sidebar.getByRole('button', {name: 'Punteros', exact: true})).toHaveAttribute('aria-expanded', 'true');
  await expect(sidebar.getByRole('button', {name: 'Rust', exact: true})).toHaveAttribute('aria-expanded', 'false');
  await expect(sidebar.getByRole('link', {name: 'Indirección *', exact: true})).toHaveAttribute('aria-current', 'page');
  if (compact) await page.keyboard.press('Escape');

  const note = page.locator('[data-c-concept]');
  await expect(note.locator('.theme-code-block').getByText('main.c', {exact: true})).toBeVisible();
  await note.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(note.locator('pre').filter({hasText: '-std=c17'})).toBeVisible();
  await note.getByText('Ver salida esperada', {exact: true}).click();
  const result = note.getByRole('region', {name: /^Resultado de/});
  await expect(result).toContainText('Código de salida 0');
  await expect(result.locator('pre')).toContainText('7');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
  await note.getByRole('navigation', {name: 'Apuntes relacionados'}).getByRole('link', {name: 'Punteros', exact: true}).click();
  await expect(page).toHaveURL(definition);
});

test('c: busca por sintaxis y conserva favoritos y recientes al recargar', async ({page}) => {
  await go(page, '/');
  const search = page.locator('[data-search-surface="inline"]');
  const input = search.getByRole('searchbox');
  for (const query of ['desreferencia', '*']) {
    await input.fill(query);
    await expect(search.getByRole('link').first()).toHaveAttribute('href', indirection);
    await expect(search.locator(`a[href="${indirection}"]`)).toHaveCount(1);
  }
  await search.getByRole('link').first().click();
  await expect(page).toHaveURL(indirection);
  await page.getByRole('button', {name: 'Guardar en favoritos', exact: true}).click();
  await page.reload();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos', exact: true})).toHaveAttribute('aria-pressed', 'true');
  await goHome(page);
  for (const name of ['Favoritos', 'Recientes']) {
    const links = page.getByRole('region', {name, exact: true}).getByRole('link');
    await expect(links).toHaveCount(1);
    await expect(links).toHaveAttribute('href', indirection);
  }
});

test('c: el bloque A deja elegir un grupo y distingue diagnóstico de ejecución', async ({page}) => {
  await go(page, '/apuntes/lenguajes');
  const topic = page.locator('[data-catalog-item="c"]');
  await expect(topic.locator('[data-c-group]')).toHaveCount(23);
  await topic.locator(':scope > details > summary').press('Enter');
  const introduction = topic.locator('[data-c-group="introduccion"]');
  await expect(introduction.locator('details')).not.toHaveAttribute('open');
  await introduction.getByLabel('Introducción', {exact: true}).press('Space');
  await expect(introduction.getByRole('link').first()).toHaveAccessibleName('Definición');
  await introduction.getByRole('link', {name: 'Identificadores y palabras clave', exact: true}).click();
  await expect(page).toHaveURL('/apuntes/lenguajes/c/introduccion/identificadores');

  const note = page.locator('[data-c-concept]');
  await note.getByText('Ver diagnóstico esperado', {exact: true}).click();
  const result = note.getByRole('region', {name: 'Resultado de Identificadores y palabras clave: Detectar un identificador sin declarar'});
  await expect(result).toContainText('Error de compilación');
  await expect(result).toContainText('main.c, línea 2');
  await expect(result).toContainText('no_declarada');
  await expect(result).not.toContainText('Código de salida');
  await expect(note.getByText('Ver salida esperada', {exact: true})).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('c: entrada del bloque B desde el catálogo y comandos reproducibles con stdin', async ({page}) => {
  await go(page, '/apuntes/lenguajes');
  const topic = page.locator('[data-catalog-item="c"]');
  await topic.locator(':scope > details > summary').press('Enter');
  const input = topic.locator('[data-c-group="entrada-estandar"]');
  await input.getByLabel('Entrada y validación', {exact: true}).press('Space');
  await expect(input.getByRole('link').first()).toHaveAccessibleName('Definición');
  await input.getByRole('link', {name: 'fgets', exact: true}).click();
  await expect(page).toHaveURL('/apuntes/lenguajes/c/entrada-estandar/fgets');
  const note = page.locator('[data-c-concept]');
  await note.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(note.locator('pre').filter({hasText: '-std=c17'})).toContainText('hola | ./programa');
  await note.getByText('Ver salida esperada', {exact: true}).click();
  await expect(note.getByRole('region', {name: /^Resultado de/})).toContainText('Línea: hola');
  await expect(page.getByRole('button', {name: 'Practicar C'})).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('c: archivo binario descargable y bytes esperados con práctica diferida', async ({page}) => {
  await go(page, '/apuntes/lenguajes/c/archivos/fread-fwrite');
  const note = page.locator('[data-c-concept]');
  await note.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const trigger = note.getByRole('link', {name: 'Descargar datos/medidas.bin'});
  const [download] = await Promise.all([page.waitForEvent('download'), trigger.click()]);
  expect(download.suggestedFilename()).toBe('medidas.bin');
  expect([...await readFile(await download.path())]).toEqual([0, 15, 1, 44]);
  await note.getByText('Ver salida esperada', {exact: true}).click();
  const result = note.getByRole('region', {name: /^Resultado de/});
  await expect(result).toContainText('Copiados: 4');
  await expect(result).toContainText('copia.bin → 00 0f 01 2c');
  await expect(page.getByRole('button', {name: 'Practicar C'})).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('c: tabla hash en el catálogo, colisiones y práctica diferida', async ({page}) => {
  await go(page, '/apuntes/lenguajes');
  const topic = page.locator('[data-catalog-item="c"]');
  await topic.locator(':scope > details > summary').press('Enter');
  const structures = topic.locator('[data-c-group="estructuras-datos"]');
  await expect(structures.locator('details')).not.toHaveAttribute('open');
  await structures.getByLabel('Estructuras de datos', {exact: true}).press('Space');
  await expect(structures.getByRole('link').first()).toHaveAccessibleName('Definición');
  await structures.getByRole('link', {name: 'Tabla hash', exact: true}).click();
  await expect(page).toHaveURL('/apuntes/lenguajes/c/estructuras-datos/tabla-hash');

  const note = page.locator('[data-c-concept]');
  await note.getByText('Ver salida esperada', {exact: true}).click();
  const output = note.getByRole('region', {name: /^Resultado de/});
  await expect(output).toContainText('6: 12');
  await expect(output).toContainText('Ausente: sí');
  await expect(output).toContainText('Llena: sí');
  await expect(note.getByRole('button', {name: 'Probar este ejemplo: Resolver colisiones y detectar una tabla llena'})).toBeVisible();
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('c: proyecto Make descargable y error de enlace en el lector', async ({page}) => {
  await go(page, '/apuntes/lenguajes/c/compilacion-proyectos/make');
  const note = page.locator('[data-c-concept]');
  await note.getByText('Ejecutar en tu entorno', {exact: true}).press('Enter');
  await note.locator('summary').filter({hasText: /^Makefile$/}).press('Enter');
  await expect(note.locator('pre').filter({hasText: '%.o: %.c subtotal.h'})).toContainText('test: programa');
  const [download] = await Promise.all([page.waitForEvent('download'),
    note.getByRole('link', {name: 'Descargar proyecto ZIP'}).click()]);
  expect(download.suggestedFilename()).toBe('probar-proyecto-con-make.zip');
  const archive = await JSZip.loadAsync(await readFile(await download.path()));
  const directory = 'probar-proyecto-con-make/';
  expect(archive.file(directory + 'subtotal.h')).toBeTruthy();
  expect(archive.file(directory + 'subtotal.c')).toBeTruthy();
  expect(await archive.file(directory + 'Makefile')?.async('string')).toContain('%.o: %.c subtotal.h');

  await go(page, '/apuntes/lenguajes/c/depuracion/errores-enlace');
  const failing = page.locator('[data-c-example="Reproducir un símbolo ausente al enlazar"]');
  await failing.getByText('Ver diagnóstico esperado', {exact: true}).press('Enter');
  const result = failing.getByRole('region', {name: /^Resultado de/});
  await expect(result).toContainText('Error de enlace');
  await expect(result).toContainText('subtotal');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('c: inventario modular con fuentes y datos en un solo ZIP', async ({page}) => {
  await go(page, '/apuntes/lenguajes/c/proyectos-practicos/inventario-persistente');
  const note = page.locator('[data-c-concept]');
  await note.getByText('Ejecutar en tu entorno', {exact: true}).press('Enter');
  await expect(note.getByText('El ZIP incluye los datos de entrada.')).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent('download'),
    note.getByRole('link', {name: 'Descargar proyecto ZIP'}).click()]);
  expect(download.suggestedFilename()).toBe('inventario.zip');
  const zip = await JSZip.loadAsync(await readFile(await download.path()));
  expect(await zip.file('inventario/datos/invalido.txt')?.async('string')).toBe('101;Cuaderno;-1;2500\n');
  expect(zip.file('inventario/src/main.c')).toBeTruthy();
  expect(zip.file('inventario/tests/test_inventario.c')).toBeTruthy();
  await note.getByText('Ver salida esperada', {exact: true}).press('Enter');
  const result = note.getByRole('region', {name: /^Resultado de/});
  await expect(result).toContainText('total_centavos=34000');
  await expect(result).toContainText('build/resultado.txt');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('c: C23 indica el modo local y _Generic se puede practicar', async ({page}) => {
  const modern = '/apuntes/lenguajes/c/c-moderno/';
  await go(page, modern + 'generic');
  await expect(page.getByRole('button', {name: 'Probar este ejemplo: Elegir una etiqueta a partir del tipo'})).toBeVisible();

  await go(page, modern + 'c23-atributos-embed');
  const note = page.locator('[data-c-concept]');
  await note.getByText('Ejecutar en tu entorno', {exact: true}).press('Enter');
  await expect(note.locator('pre').filter({hasText: '-std=c23'})).toBeVisible();
  await expect(note.getByRole('link', {name: 'Descargar datos/medidas.bin'})).toBeVisible();
  await expect(note.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});
