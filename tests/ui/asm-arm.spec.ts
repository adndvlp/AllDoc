import {expect, test} from '@playwright/test';
import {codeFileTitle} from './code-file-title';
import {readFile} from 'node:fs/promises';
import {expectSelectedHeaderArea} from './header-helpers';

const path = '/apuntes/lenguajes/asm-arm/aritmetica/add';
const literalPath = '/apuntes/lenguajes/asm-arm/direccionamiento/direcciones-literales';
const projectPath = '/apuntes/lenguajes/asm-arm/proyectos/proyecto-vector';

test('asm arm: catálogo, receta A32 y búsqueda de la pseudoinstrucción ldr =', async ({page}) => {
  await page.goto('/apuntes/lenguajes');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const topic = page.locator('[data-catalog="lenguajes"] [data-catalog-item="asm-arm"]');
  await expect(topic.locator('details[open]')).toHaveCount(0);
  await topic.getByLabel('ASM ARM', {exact: true}).click();
  await expect(topic.locator('[data-asm-arm-group] > details > summary')).toHaveText([
    /Arquitectura ARM/, /Representación de datos/, /Sintaxis y estructura/, /Registros y estado/, /Aritmética entera/,
    /Lógica y bits/, /Memoria y direccionamiento/, /Datos y estructuras/, /Control de flujo/,
    /Subrutinas/, /Pila y marcos/, /ABI de 32 bits e interoperabilidad/, /Herramientas y depuración/, /Organización de proyectos/,
    /QtARMSim/, /Linux ARM EABI/,
    /AArch64: registros e instrucciones/, /AArch64: memoria y ABI/, /Linux AArch64/, /Bare metal y Cortex-M3/, /Raspberry Pi BCM2835/,
    /Arduino Due ATSAM3X8E/, /Extensiones y rendimiento/,
  ]);
  await topic.getByLabel('Aritmética entera', {exact: true}).click();
  await expect(topic.getByRole('link').first()).toHaveAccessibleName('Definición');
  await topic.getByRole('link', {name: 'ADD y ADDS', exact: true}).click();
  await expect(page).toHaveURL(path);
  await page.reload();
  await expectSelectedHeaderArea(page, 'Lenguajes');
  await expect(page.getByRole('heading', {name: 'ADD y ADDS', exact: true})).toBeVisible();

  const note = page.locator('[data-asm-arm-concept]');
  await expect(note.locator('pre').first()).toContainText('add r0, r0, #5');
  const a32 = note.locator('[data-asm-arm-example="Sumar dos enteros"]');
  await a32.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(a32.locator('pre').filter({hasText: 'qemu-arm -cpu arm1176'})).toBeVisible();
  await a32.getByText('Ver estado esperado', {exact: true}).click();
  await expect(a32.getByRole('region')).toContainText('estado 12');
  await expect(a32.getByRole('region')).toContainText('estado 16');
  const thumb = note.locator('[data-asm-arm-example="Sumar dos enteros en Cortex-M0"]');
  await thumb.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(thumb.locator('pre').filter({hasText: 'arm-none-eabi-as -mcpu=cortex-m0'})).toBeVisible();
  await expect(note.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('ldr =');
  await search.locator(`a[href="${literalPath}"]`).click();
  await expect(page).toHaveURL(literalPath);
  await expect(page.getByRole('heading', {name: 'ADR y LDR =expresión', exact: true})).toBeVisible();
});

test('asm arm: búsqueda de AArch64, entero exacto y proyecto ARM64 local', async ({page}) => {
  const root = '/apuntes/lenguajes/asm-arm';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('arm64');
  await expect(search.locator(`a[href="${root}/aarch64/definicion"]`)).toBeVisible();
  await search.getByRole('searchbox').fill('b.eq');
  await search.locator(`a[href="${root}/aarch64/saltos-a64"]`).click();
  await expect(page.getByRole('heading', {name: 'B.cond, CBZ/CBNZ y TBZ/TBNZ', exact: true})).toBeVisible();
  await expect(page.locator('[data-asm-arm-example] pre').first()).toContainText('b.eq .Ldatos');

  await page.goto(root + '/aapcs64/c-a64');
  const precise = page.locator('[data-asm-arm-example]');
  await precise.getByText('Ver salida esperada', {exact: true}).click();
  await expect(precise.getByRole('region')).toContainText('9007199254741005');
  await expect(precise.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);

  await page.goto(root + '/linux-aarch64/proyecto-a64');
  const project = page.locator('[data-asm-arm-example="Construir y probar la biblioteca AArch64"]');
  await project.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(project.getByRole('link', {name: 'Descargar proyecto ZIP'})).toHaveAttribute('href', '/practice/asm-arm/estadisticas-a64.zip');
  await expect(project.locator('pre').filter({hasText: 'make build && make test'})).toBeVisible();
  await expect(project.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('asm arm: proyecto ASM+C con archivos, descarga y salida esperada', async ({page}) => {
  await page.goto(projectPath);
  await expect(page.getByRole('heading', {name: 'Biblioteca de estadísticas ASM+C', exact: true})).toBeVisible();
  const example = page.locator('[data-asm-arm-example="Construir y probar la biblioteca"]');
  for (const filename of ['arranque.s', 'main.c', 'estadisticas.s', 'verificar-abi.s', 'Makefile']) {
    await expect(codeFileTitle(example, filename)).toBeVisible();
  }
  await example.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const download = example.getByRole('link', {name: 'Descargar proyecto ZIP'});
  await expect(download).toHaveAttribute('href', '/practice/asm-arm/estadisticas-a32.zip');
  const [archive] = await Promise.all([page.waitForEvent('download'), download.click()]);
  expect(archive.suggestedFilename()).toBe('estadisticas-a32.zip');
  expect((await readFile(await archive.path())).subarray(0, 4).toString('hex')).toBe('504b0304');
  await expect(example.locator('pre').filter({hasText: 'make build && make test'})).toBeVisible();
  await example.getByText('Ver salida esperada', {exact: true}).click();
  await expect(example.getByRole('region')).toContainText('La salida es 12 y el estado es 0');
  await expect(example.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
});

test('asm arm: Cortex-M3 conecta el mapa de memoria con el proyecto descargable', async ({page}) => {
  const root = '/apuntes/lenguajes/asm-arm/bare-metal';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('cortex-m3 linker script');
  await search.locator(`a[href="${root}/linker-script"]`).click();
  await expect(page.getByRole('heading', {name: 'Linker script y mapa de memoria', exact: true})).toBeVisible();
  await page.getByRole('navigation', {name: 'Apuntes relacionados'}).getByRole('link', {name: 'Arranque sin OS'}).click();
  await expect(page).toHaveURL(root + '/arranque');
  const project = page.locator('[data-asm-arm-example="Construir y arrancar el firmware Cortex-M3"]');
  for (const filename of ['reset.s', 'ejercicio.s', 'memoria.ld', 'Makefile']) {
    await expect(codeFileTitle(project, filename)).toBeVisible();
  }
  await project.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const download = project.getByRole('link', {name: 'Descargar proyecto ZIP'});
  const [archive] = await Promise.all([page.waitForEvent('download'), download.click()]);
  expect(archive.suggestedFilename()).toBe('arranque-cortex-m3.zip');
  expect((await readFile(await archive.path())).subarray(0, 4).toString('hex')).toBe('504b0304');
  await expect(project.locator('pre').filter({hasText: 'target remote 127.0.0.1:3333'})).toBeVisible();
  await project.getByText('Ver estado esperado', {exact: true}).click();
  await expect(project.getByRole('region')).toContainText('0x20010000');
  await expect(project.getByRole('region')).toContainText('resultado=12');
  await expect(project.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('asm arm: Raspberry Pi Zero enlaza el mapa y descarga el proyecto con cableado e imagen', async ({page}) => {
  const root = '/apuntes/lenguajes/asm-arm/raspberry-pi';
  await page.goto(root + '/placa');
  await expect(page.getByRole('heading', {name: 'Modelo de placa y direcciones', exact: true})).toBeVisible();
  await expect(page.locator('[data-asm-arm-example] pre').first()).toContainText('0x20200000, 0x20003000, 0x2000b200');
  await page.getByRole('navigation', {name: 'Apuntes relacionados'}).getByRole('link', {name: 'Proyecto LED temporizado'}).click();
  await expect(page).toHaveURL(root + '/proyecto-led');
  const project = page.locator('[data-asm-arm-example="Construir el proyecto Raspberry Pi Zero"]');
  for (const filename of ['start.s', 'gpio.s', 'timer.s', 'memory.ld', 'Makefile', 'config.txt', 'README.md']) {
    await expect(codeFileTitle(project, filename)).toBeVisible();
  }
  await expect(project.locator('pre').filter({hasText: 'pin 11'})).toContainText('GPIO27, pin 13');
  await project.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const [archive] = await Promise.all([
    page.waitForEvent('download'), project.getByRole('link', {name: 'Descargar proyecto ZIP'}).click(),
  ]);
  expect(archive.suggestedFilename()).toBe('raspi-bcm2835.zip');
  expect((await readFile(await archive.path())).subarray(0, 4).toString('hex')).toBe('504b0304');
  await project.getByText('Ver estado esperado', {exact: true}).click();
  await expect(project.getByRole('region')).toContainText('en el siguiente tick');
  await expect(project.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('asm arm: Arduino Due conecta IRQ13 con el firmware y descarga sus seis archivos', async ({page}) => {
  const root = '/apuntes/lenguajes/asm-arm/arduino-due';
  await page.goto(root + '/nvic');
  await expect(page.getByRole('heading', {name: 'NVIC y prioridades', exact: true})).toBeVisible();
  await expect(page.locator('[data-asm-arm-example] pre').first()).toContainText('0xe000e40d');
  await page.getByRole('navigation', {name: 'Apuntes relacionados'}).getByRole('link', {name: 'Proyecto pulsador y LED'}).click();
  await expect(page).toHaveURL(root + '/proyecto-due');
  const project = page.locator('[data-asm-arm-example="Construir el proyecto de Arduino Due"]');
  for (const filename of ['start.s', 'pio.s', 'systick.s', 'memory.ld', 'Makefile', 'README.md']) {
    await expect(codeFileTitle(project, filename)).toBeVisible();
  }
  await expect(project.locator('pre').filter({hasText: 'bossac --port'})).toContainText('D7 / PC23');
  await project.getByText('Ejecutar en tu entorno', {exact: true}).click();
  const [archive] = await Promise.all([
    page.waitForEvent('download'), project.getByRole('link', {name: 'Descargar proyecto ZIP'}).click(),
  ]);
  expect(archive.suggestedFilename()).toBe('arduino-due.zip');
  expect((await readFile(await archive.path())).subarray(0, 4).toString('hex')).toBe('504b0304');
  await project.getByText('Ver estado esperado', {exact: true}).click();
  await expect(project.getByRole('region')).toContainText('pausa y apaga el LED');
  await expect(project.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('asm arm: NEON muestra cuatro carriles comprobados y enlaza la medición local', async ({page}) => {
  const root = '/apuntes/lenguajes/asm-arm/extensiones';
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('simd neon carriles');
  await search.locator(`a[href="${root}/neon"]`).click();
  const example = page.locator('[data-asm-arm-example]');
  await expect(example.locator('pre').first()).toContainText('add v2.4s, v0.4s, v1.4s');
  await example.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(example.locator('pre').filter({hasText: 'qemu-aarch64 -cpu cortex-a53'})).toBeVisible();
  await example.getByText('Ver estado esperado', {exact: true}).click();
  await expect(example.getByRole('region')).toContainText('[11, 22, 33, 44]');
  await expect(example.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
  await page.getByRole('navigation', {name: 'Apuntes relacionados'}).getByRole('link', {name: 'Medición y límites del simulador'}).click();
  await expect(page).toHaveURL(root + '/rendimiento');
  await expect(page.locator('[data-asm-arm-concept]')).toContainText('ciclos de un procesador físico');
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});

test('asm arm: el LCD de QtARMSim y read de Linux conservan recetas locales distintas', async ({page}) => {
  await page.goto('/apuntes/lenguajes/asm-arm/qtarmsim/lcd-virtual');
  const note = page.locator('[data-asm-arm-concept]');
  await expect(page.getByRole('heading', {name: 'Consola LCD virtual', exact: true})).toBeVisible();
  await expect(note.locator('pre').first()).toContainText('bl printString');
  await note.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(note.locator('pre').filter({hasText: 'qtarmsim'})).toBeVisible();
  await note.getByText('Ver salida esperada', {exact: true}).click();
  await expect(note.getByRole('region')).toContainText('cuarta columna de la segunda fila');
  await expect(note.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);

  await page.goto('/apuntes/lenguajes/asm-arm/linux-arm/read');
  await expect(page.getByRole('heading', {name: 'read', exact: true})).toBeVisible();
  await expect(note.locator('pre').first()).toContainText('svc #0');
  await note.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(note.locator('pre').filter({hasText: "printf 'ARM\\n' | qemu-arm"})).toBeVisible();
  await note.getByText('Ver salida esperada', {exact: true}).click();
  await expect(note.getByRole('region')).toContainText('Con EOF inmediato, stdout es vacío');
  await expect(note.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
  await expect(page.locator('iframe[data-practice-runtime]')).toHaveCount(0);
});
