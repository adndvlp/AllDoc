# ASM x86/x64 · Punto 2. Fundamentos, Herramientas y Sintaxis

Se añadieron 23 fichas en el orden del [SDD](../asm-sdd.md#2-temario-y-dependencias). Fundamentos y Herramientas aportan ocho fichas cada uno. Sintaxis aporta siete. El primer programa se busca como `hola mundo asm` y su ruta canónica es `/apuntes/lenguajes/asm/herramientas/primer-programa`. [Fuente editorial](../asm.md)

## Primer programa

El apunte incluye el archivo `main.asm`, los comandos de NASM y GNU ld para ELF64, y el resultado esperado `Hola, ASM\n` con estado 0. La ficha de instalación explica cómo preparar GNU/Linux x86-64 y consultar las versiones de las herramientas. Se usaron como referencias NASM 3.02, el Intel SDM revisión 093 y el manual de llamadas del sistema de Linux. [NASM 3.02](https://www.nasm.us/doc/nasm02.html) · [Intel SDM](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html) · [ABI de syscall en Linux](https://man7.org/linux/man-pages/man2/syscall.2.html)

`npm run test:asm` toma los ejemplos directamente de `specs/asm.md`. En Linux x86-64 imprime las versiones de NASM y GNU ld y comprueba el saludo, los bytes little-endian y un diagnóstico de símbolo sin definición. La ejecución en macOS arm64 registró una omisión por plataforma. Las versiones y salidas observadas de la ejecución nativa quedan pendientes.

## Evidencia TDD

- Rojo. `node --test tests/asm-foundation.test.mjs` falló en las dos pruebas del bloque nuevo. El catálogo solo tenía Transferencia y la fuente no tenía Herramientas.
- Verde. Las mismas pruebas pasaron tras generar las fichas. Comprueban todas las rutas nuevas, enlaces del sidebar, grupos contraídos, palabras clave y la receta documental de ELF64.
- `npm run prepare:asm -- --check` cotejó las 25 fichas de ASM. Pasaron las 533 pruebas de código y los tipos de aplicación y pruebas.
- `DOCUSAURUS_NO_PERSISTENT_CACHE=1 DOCUSAURUS_SSR_CONCURRENCY=8 npm run build:ui` pasó en Node 26.0.0 y Docusaurus 3.10.2. Las 25 páginas de ASM quedaron renderizadas y aparecen en el sitemap, que contiene 5269 rutas canónicas.
- `PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:asm -- --update-snapshots=changed` pasó los 49 casos en 85,3 s en la terminal del usuario. El recorrido del primer programa pasó en los siete tamaños. Las capturas quedaron dentro de la tolerancia de comparación.
