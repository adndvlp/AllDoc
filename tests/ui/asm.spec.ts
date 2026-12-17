import {expect, test} from '@playwright/test';
import {codeFileTitle} from './code-file-title';
import {readFile} from 'node:fs/promises';
import {expectSelectedHeaderArea} from './header-helpers';

const movPath = '/apuntes/lenguajes/asm/transferencia/mov';
const helloPath = '/apuntes/lenguajes/asm/herramientas/primer-programa';
const leaPath = '/apuntes/lenguajes/asm/transferencia/lea';
const subregistersPath = '/apuntes/lenguajes/asm/registros/subregistros';
const idivPath = '/apuntes/lenguajes/asm/aritmetica/idiv';
const carryRotatePath = '/apuntes/lenguajes/asm/bits/rcl-rcr';
const signedJumpPath = '/apuntes/lenguajes/asm/control/jcc-signo';
const recursionPath = '/apuntes/lenguajes/asm/pila/recursion';
const matrixPath = '/apuntes/lenguajes/asm/estructuras/matrices';
const overlapPath = '/apuntes/lenguajes/asm/cadenas/solapamiento';
const linuxIoPath = '/apuntes/lenguajes/asm/entrada-salida';
const abiPath = '/apuntes/lenguajes/asm/abi';
const modulesPath = '/apuntes/lenguajes/asm/modulos/bibliotecas';

test('asm: catálogo, búsqueda MOV y receta local con estado de salida', async ({page}) => {
  await page.goto('/apuntes/lenguajes');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const topic = page.locator('[data-catalog-item="asm"]');
  await expect(topic.locator('details[open]')).toHaveCount(0);
  await topic.getByLabel('ASM x86/x64', {exact: true}).click();
  const group = topic.locator('[data-asm-group="transferencia"]');
  await group.getByLabel('Transferencia y direccionamiento', {exact: true}).click();
  await expect(group.getByRole('link').first()).toHaveAccessibleName('Definición');
  await group.getByRole('link', {name: 'MOV', exact: true}).click();
  await expect(page).toHaveURL(movPath);

  await page.goto(movPath);
  await expectSelectedHeaderArea(page, 'Lenguajes');
  await expect(page.getByRole('heading', {name: 'MOV', exact: true})).toBeVisible();
  const article = page.locator('[data-asm-concept]');
  const eax = article.locator('[data-asm-example="Escritura de EAX en modo de 64 bits"]');
  await expect(eax.locator('.theme-code-block').getByText('main.asm', {exact: true})).toBeVisible();
  await eax.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(eax.locator('pre').filter({hasText: 'nasm -f elf64'})).toBeVisible();
  await eax.getByText('Ver estado esperado', {exact: true}).click();
  await expect(eax.getByRole('region')).toContainText('Estado de salida 42');
  await expect(article.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('mov');
  const result = search.locator(`a[href="${movPath}"]`);
  await expect(result).toBeVisible();
  await result.click();
  await expect(page).toHaveURL(movPath);
});

test('asm: iniciación ordenada y primer programa con comandos, salida y entorno', async ({page}) => {
  await page.goto('/apuntes/lenguajes');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const topic = page.locator('[data-catalog-item="asm"]');
  await topic.getByLabel('ASM x86/x64', {exact: true}).click();
  await expect(topic.locator('[data-asm-group] > details > summary')).toHaveText([
    /Fundamentos/, /Herramientas/, /Sintaxis/, /Registros y flags/, /Datos y memoria/, /Transferencia y direccionamiento/,
    /Aritmética entera/, /Operaciones de bits/,
    /Comparaciones y control de flujo/, /Pila y subrutinas/,
    /Arreglos y estructuras/, /Cadenas y bloques de memoria/,
    /Entrada\/salida Linux/,
    /ABI e interoperabilidad con C/, /Preprocesador y módulos/, /Punto flotante/, /SIMD y capacidades/,
    /Dialectos y plataformas/, /Sistema y diagnóstico avanzado/, /Ejercicios integradores/,
  ]);
  await expect(topic.locator('[data-asm-group] > details[open]')).toHaveCount(0);
  const tools = topic.locator('[data-asm-group="herramientas"]');
  await tools.getByLabel('Herramientas', {exact: true}).press('Enter');
  await expect(tools.getByRole('link').first()).toHaveAccessibleName('Definición');
  await tools.getByRole('link', {name: 'Primer programa', exact: true}).click();
  await expect(page).toHaveURL(helloPath);

  await page.goto(helloPath);
  await expectSelectedHeaderArea(page, 'Lenguajes');
  await expect(page.getByRole('heading', {name: 'Primer programa', exact: true})).toBeVisible();
  const article = page.locator('[data-asm-concept]');
  await expect(article.locator('.language-nasm pre')).toContainText("db 'Hola, ASM', 10");
  await article.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(article.getByText('NASM · GNU ld · Linux x86-64 (ELF64)', {exact: false})).toBeVisible();
  await expect(article.locator('pre').filter({hasText: 'nasm -f elf64'})).toContainText('ld -m elf_x86_64');
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('estado de salida 0');

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('hola mundo asm');
  await search.getByRole('link', {name: /Primer programa/}).click();
  await expect(page).toHaveURL(helloPath);
});

test('asm: estadísticas muestra informes normal y vacío y el ZIP C+ASM', async ({page}) => {
  await page.goto('/apuntes/lenguajes/asm/ejercicios/estadisticas');
  await expect(page.getByRole('heading', {name: 'Estadísticas de un vector', exact: true})).toBeVisible();
  const note = page.locator('[data-asm-concept]');
  const report = note.locator('[data-asm-example="Generar el informe en Linux x86-64"]');
  await report.getByText('Ver salida esperada', {exact: true}).click();
  await expect(report.getByRole('region')).toContainText('n=6 sum=19 min=-7 max=12');
  await expect(report.getByRole('region')).toContainText('n=0 sum=0 min=NA max=NA');
  const project = note.locator('[data-asm-example="Validar la estructura de estadísticas desde C"]');
  await expect(codeFileTitle(project, 'main.c')).toBeVisible();
  await project.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(project.getByRole('link', {name: 'Descargar proyecto ZIP'})).toHaveAttribute('href', '/practice/asm/estadisticas-c-asm.zip');
  await expect(report.getByRole('button', {name: 'Probar este ejemplo: Generar el informe en Linux x86-64', exact: true})).toBeVisible();
  await expect(project.getByRole('button', {name: /Probar este ejemplo/})).toHaveCount(0);
});

test('asm: MASM y códigos de E/S muestran perfiles y recetas de inspección', async ({page}) => {
  await page.goto('/apuntes/lenguajes/asm/dialectos/masm');
  await expect(page.getByRole('heading', {name: 'MASM', exact: true})).toBeVisible();
  const note = page.locator('[data-asm-concept]');
  await note.getByText('Inspeccionar en tu entorno', {exact: true}).click();
  await expect(note.locator('details[open]').getByText(/Developer Command Prompt x64/)).toBeVisible();
  await expect(note.locator('pre').filter({hasText: 'ml64 /nologo'})).toContainText('dumpbin /headers /symbols');
  await note.getByText('Ver inspección esperada', {exact: true}).click();
  await expect(note.getByRole('region')).toContainText('COFF AMD64');
  await expect(note.getByRole('button', {name: 'Probar este ejemplo'})).toHaveCount(0);

  await page.goto('/apuntes/lenguajes/asm/sistema/in-out');
  await expect(page.getByRole('heading', {name: 'IN y OUT', exact: true})).toBeVisible();
  await note.getByText('Inspeccionar en tu entorno', {exact: true}).click();
  await expect(note.locator('pre').filter({hasText: 'objdump -d'})).toBeVisible();
  await expect(note.getByText('Ejecutar en tu entorno', {exact: true})).toHaveCount(0);
});

test('asm: NaN desordenado y ruta de XGETBV con las comprobaciones de CPU y SO', async ({page}) => {
  const avxPath = '/apuntes/lenguajes/asm/simd/xgetbv';
  await page.goto('/apuntes/lenguajes/asm/flotante/comparar-sse');
  await expect(page.getByRole('heading', {name: 'UCOMISS y UCOMISD', exact: true})).toBeVisible();
  const note = page.locator('[data-asm-concept]');
  await note.getByText('Ver estado esperado', {exact: true}).click();
  await expect(note.getByRole('region')).toContainText('PF=ZF=CF=1');

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('XGETBV');
  await search.locator(`a[href="${avxPath}"]`).click();
  await expect(page).toHaveURL(avxPath);
  await expect(page.getByRole('heading', {name: 'XGETBV y requisitos del SO', exact: true})).toBeVisible();
  await expect(note.locator('.language-nasm pre')).toContainText('cmp eax, 6');
  await expect(note.getByRole('button', {name: 'Probar este ejemplo'})).toHaveCount(0);
});

test('asm: proyecto de módulos con rutas de archivos y descarga local', async ({page}) => {
  await page.goto(modulesPath);
  await expect(page.getByRole('heading', {name: 'Bibliotecas y Makefile', exact: true})).toBeVisible();
  const example = page.locator('[data-asm-example="Construir la biblioteca y ejecutar su prueba"]');
  for (const file of ['main.asm', 'lib/math.asm', 'include/constants.inc', 'Makefile']) {
    await expect(codeFileTitle(example, file)).toBeVisible();
  }
  await example.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(example.locator('pre').filter({hasText: 'make build && make test'})).toBeVisible();
  const download = example.getByRole('link', {name: 'Descargar proyecto ZIP'});
  await expect(download).toHaveAttribute('href', '/practice/asm/modulos-x64.zip');
  const [archive] = await Promise.all([page.waitForEvent('download'), download.click()]);
  expect(archive.suggestedFilename()).toBe('modulos-x64.zip');
  expect((await readFile(await archive.path())).subarray(0, 4).toString('hex')).toBe('504b0304');
  await example.getByText('Ver estado esperado', {exact: true}).click();
  await expect(example.getByRole('region')).toContainText('termina con estado 12');
  await expect(example.getByRole('button', {name: 'Probar este ejemplo'})).toHaveCount(0);
});

test('asm: LEA distingue dirección y lectura, MOV muestra el diagnóstico y se encuentran subregistros', async ({page}) => {
  await page.goto(leaPath);
  await expect(page.getByRole('heading', {name: 'LEA', exact: true})).toBeVisible();
  const article = page.locator('[data-asm-concept]');
  const program = article.locator('.language-nasm pre');
  await expect(program).toContainText('lea rax, [rbx + 4]');
  await expect(program).toContainText('mov ecx, [rax]');
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('07 00 00 00 2a 00 00 00');

  await page.goto(movPath);
  const invalid = article.locator('[data-asm-example="Intentar una copia directa entre dos ubicaciones de memoria"]');
  await invalid.getByText('Ver diagnóstico de ensamblado esperado', {exact: true}).click();
  await expect(invalid.getByRole('region')).toContainText('dos operandos explícitos de memoria');
  await expect(article.locator('[data-asm-example="Copiar el dword mediante un registro"] .language-nasm pre'))
    .toContainText('mov [rax], ecx');

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('subregistros asm');
  await search.locator(`a[href="${subregistersPath}"]`).click();
  await expect(page).toHaveURL(subregistersPath);
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('RAX = 0x000000000000002a');
});

test('asm: IDIV distingue cociente, resto y excepciones, y el buscador encuentra RCL', async ({page}) => {
  await page.goto(idivPath);
  await expect(page.getByRole('heading', {name: 'IDIV', exact: true})).toBeVisible();
  const article = page.locator('[data-asm-concept]');
  const signed = article.locator('[data-asm-example="Dividir -17 entre 5"]');
  await expect(signed.locator('.language-nasm pre')).toContainText('cdq');
  await signed.getByText('Ver salida esperada', {exact: true}).click();
  await expect(signed.getByRole('region')).toContainText('Cociente -3 y resto -2');

  for (const title of ['Observar la excepción de divisor cero', 'Observar la excepción de cociente fuera de rango']) {
    const fault = article.locator(`[data-asm-example="${title}"]`);
    await fault.getByText('Ver error de ejecución esperado', {exact: true}).click();
    await expect(fault.getByRole('region')).toContainText('SIGFPE');
  }

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('rotación con acarreo');
  await search.locator(`a[href="${carryRotatePath}"]`).click();
  await expect(page).toHaveURL(carryRotatePath);
  await expect(article.locator('.language-nasm pre')).toContainText('rcl al, 1');
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('AL = 0x00');
  await expect(article.getByRole('region')).toContainText('AL = 0x80');
});

test('asm: saltos con y sin signo y factorial con caso base y retorno equilibrado', async ({page}) => {
  await page.goto(signedJumpPath);
  await expect(page.getByRole('heading', {name: 'Jcc con signo', exact: true})).toBeVisible();
  const article = page.locator('[data-asm-concept]');
  const assembly = article.locator('.language-nasm pre');
  await expect(assembly).toContainText('jl .menor_con_signo');
  await expect(assembly).toContainText('ja .mayor_sin_signo');
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('menor con signo y mayor sin signo');

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('factorial asm');
  await search.locator(`a[href="${recursionPath}"]`).click();
  await expect(page).toHaveURL(recursionPath);
  await expect(assembly).toContainText('jbe .base');
  await article.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(article.locator('pre').filter({hasText: 'gdb -q'})).toContainText('p/d ($rsp - $r12)');
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('0! = 1');
  await expect(article.getByRole('region')).toContainText('5! = 120');
  await expect(article.getByRole('region')).toContainText('RSP - R12 = 0');
});

test('asm: matrices y copia con solapamiento muestran desplazamientos, bytes y dirección', async ({page}) => {
  await page.goto(matrixPath);
  await expect(page.getByRole('heading', {name: 'Matrices', exact: true})).toBeVisible();
  const article = page.locator('[data-asm-concept]');
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('20 bytes');
  await expect(article.getByRole('region')).toContainText('[1][2] = 6');

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('copia con solapamiento');
  await search.locator(`a[href="${overlapPath}"]`).click();
  await expect(page).toHaveURL(overlapPath);
  const backwards = article.locator('[data-asm-example="Copiar hacia un destino posterior"]');
  await expect(backwards.locator('.language-nasm pre')).toContainText('std');
  await expect(backwards.locator('.language-nasm pre')).toContainText('cld');
  await backwards.getByText('Ver salida esperada', {exact: true}).click();
  await expect(backwards.getByRole('region')).toContainText('41 41 42 43 44');
  await expect(backwards.getByRole('region')).toContainText('DF = 0');
});

test('asm: entrada/salida separa la receta ELF32 y muestra el caso de EOF', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('int 0x80 elf32');
  const intPath = linuxIoPath + '/int-80';
  await search.locator(`a[href="${intPath}"]`).click();
  await expect(page).toHaveURL(intPath);

  const article = page.locator('[data-asm-concept]');
  await expect(article.locator('.language-nasm pre')).toContainText('bits 32');
  await expect(article.locator('.language-nasm pre')).toContainText('int 0x80');
  await article.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(article.getByText('Linux i386 (ELF32)', {exact: false})).toBeVisible();
  await expect(article.locator('pre').filter({hasText: 'nasm -f elf32'})).toContainText('ld -m elf_i386');
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('Hola, ASM');

  await page.goto(linuxIoPath + '/read');
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('ABC');
  await expect(article.getByRole('region')).toContainText('EOF');
});

test('asm: interoperabilidad muestra los archivos de C y NASM y la preparación con GCC', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const search = page.locator('[data-search-surface="inline"]');
  await search.getByRole('searchbox').fill('funciones asm desde c');
  const sumPath = abiPath + '/asm-desde-c';
  await search.locator(`a[href="${sumPath}"]`).click();
  await expect(page).toHaveURL(sumPath);
  const article = page.locator('[data-asm-concept]');
  await expect(article.locator('.theme-code-block').getByText('sum.asm', {exact: true})).toBeVisible();
  await expect(article.locator('.theme-code-block').getByText('main.c', {exact: true})).toBeVisible();
  await expect(article.locator('.language-c pre')).toContainText('sum_i32(NULL, 0)');
  await article.getByText('Ejecutar en tu entorno', {exact: true}).click();
  await expect(article.locator('.language-bash pre')).toContainText('main.c sum.o -o main');
  await article.getByText('Ver salida esperada', {exact: true}).click();
  await expect(article.getByRole('region')).toContainText('ancho=2147483648');
});
