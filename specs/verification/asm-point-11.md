# ASM x86/x64 · Punto 11. Preprocesador y módulos

Se añadieron nueve fichas y once recetas. El catálogo reúne 153 fichas. Las recetas enseñan la expansión real de macros con `nasm -E`, la resolución de `extern` entre objetos, el enlace con y sin PIE y las dependencias de un Makefile. [SDD del bloque](../asm-sdd.md#7-secuencia-de-entregas-y-tdd) · [Fuente editorial](../asm.md#preprocesador-y-módulos) · [Manual de NASM](https://www.nasm.us/doc/nasm05.html)

El [proyecto ZIP](../../static/practice/asm/modulos-x64.zip) contiene `main.asm`, `lib/math.asm`, `include/constants.inc` y `Makefile`. En Linux x86-64, `make build && make test` enlaza `main.o` con `libmath.a` y comprueba que el ejecutable devuelve 12. `make clean` retira los productos de la compilación. Las recetas se ofrecen para el entorno local.

## Verificación

- Rojo. Fallaron los contratos del catálogo y del proyecto porque aún faltaban el grupo y la receta. Verde. Las mismas pruebas pasaron y comprobaron el contenido del ZIP, la búsqueda por `relocaciones PIE` y el rechazo de rutas ascendentes o repetidas.
- En macOS arm64 se comprobaron las once recetas con el NASM 3.00 del [toolchain fijado](asm-point-9.md), LLD 23.1.1, LLVM ar y GNU Make 3.81. NASM se ejecutó en Blink con las fuentes auxiliares precargadas en el sistema de archivos virtual y el enlace se hizo en el host. Los ejecutables se corrieron en Blink. Este recorrido local de verificación usó archivos auxiliares sin ampliar el perfil público del editor.
- Se observaron tres expansiones de `%rep`, los tres destinos independientes de `%%fin` y la rama alternativa con estado 1. Se comprobaron las reubicaciones `R_X86_64_PC32` y `R_X86_64_PLT32`. Los ELF `ET_EXEC` y `ET_DYN` salieron con estado 12. El PIE comprobado carece de intérprete y de reubicaciones dinámicas. Los diagnósticos identificaron `ausente.inc` en la línea 2 y el símbolo `sumar` en el enlace.
- `make build` construyó el archivo con `math.o`. Al cambiar `SEGUNDO` de 5 a 9, Make reconstruyó el dependiente y Blink observó estado 16. `make clean` eliminó el ejecutable.
- Pasaron 565 pruebas de código, ambos chequeos de tipos y `npm run prepare:asm -- --check`. `npm run test:ui:asm -- --list` encontró 98 casos en siete tamaños. La ejecución de Playwright sigue pendiente debido al bloqueo de servidor local y MachPort de Chromium.
- `npm run build:ui -- --no-minify` generó las 153 rutas de ASM. Se comprobaron las 11 recetas del bloque y el ZIP servido por el build. La auditoría también cotejó el ZIP que comparte el mismo componente en ASM ARM.
- `npm run test:asm` omite las pruebas nativas en macOS arm64. El [workflow de ASM](../../.github/workflows/asm-native.yml) verifica GNU ld, los ELF, los diagnósticos y `make test` en Ubuntu x86-64 al subir el cambio a `main`.
