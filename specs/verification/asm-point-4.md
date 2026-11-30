# ASM x86/x64 · Punto 4. Aritmética entera y operaciones de bits

Se añadieron 14 fichas de Aritmética entera y 13 de Operaciones de bits siguiendo el [SDD](../asm-sdd.md#2-temario-y-dependencias). ASM tiene 80 fichas. El nuevo bloque contiene 29 ejemplos con sus comandos y resultados esperados. [Fuente editorial](../asm.md)

| Caso | Comprobación preparada |
| --- | --- |
| ADD en ocho bits | `0x7f+1` produce `0x80` con `CF=0` y `OF=1`. `0xff+1` produce `0x00` con `CF=1` y `OF=0`. |
| DIV e IDIV | La división sin signo de 17 por 5 da cociente 3 y resto 2. Con signo, -17 entre 5 da cociente -3 y resto -2 tras preparar el dividendo con CDQ. |
| Excepción de división | GDB comprueba que un divisor cero y un cociente fuera de rango detienen el ejemplo en IDIV por `SIGFPE` en Linux. |
| Multiprecisión | ADD genera el acarreo del qword bajo y ADC lo suma en el alto, dejando `RDX:RAX = 4:0`. SBB propaga un préstamo en su propio ejemplo. |
| Desplazamientos, rotaciones y máscaras | Se comprueban el byte y los flags definidos para SHL, SHR, SAR, ROL, ROR, RCL y RCR. Las máscaras dejan sucesivamente 2, 3 y 1. |

La referencia de semántica es el Intel SDM revisión 093. Las recetas usan la sintaxis de NASM 3.02, la inspección de registros de GNU GDB y la señal de Linux. [Intel SDM](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html) · [NASM 3.02](https://www.nasm.us/doc/nasm03.html) · [Registros en GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Registers.html) · [Señales en Linux](https://man7.org/linux/man-pages/man7/signal.7.html)

## Evidencia TDD

- Rojo. `node --test tests/asm-foundation.test.mjs` falló en las dos pruebas nuevas porque faltaban los grupos y el primer ejemplo de ADD.
- Verde. Las mismas aserciones pasaron con las 27 fichas generadas. Comprueban las rutas, las búsquedas, las recetas y los resultados esperados de los casos numéricos.
- `npm run prepare:asm -- --check` cotejó las 80 fichas de ASM. Pasaron las 537 pruebas de código y los chequeos de tipos de aplicación y pruebas.
- Apple Clang 21.0.0 ensambló equivalentes en sintaxis Intel de los 29 ejemplos a objetos ELF x86-64. `llvm-objdump` confirmó la secuencia de instrucciones en los nueve casos principales de suma, división, multiprecisión, desplazamiento, rotación y máscaras.
- `npm run test:asm` incorpora aserciones de registros, flags definidos y las dos excepciones a partir de los ejemplos publicados. La ejecución con NASM y GDB se omitió por plataforma en macOS arm64 y queda pendiente en Linux x86-64.
- `DOCUSAURUS_NO_PERSISTENT_CACHE=1 DOCUSAURUS_SSR_CONCURRENCY=8 npm run build:ui` pasó en Node 26.0.0 y Docusaurus 3.10.2. Las 80 páginas de ASM se renderizaron y figuran entre las 5324 rutas del sitemap.
- `PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:asm -- --update-snapshots=changed` pasó los 63 casos en 334,9 s en la terminal del usuario. El recorrido de IDIV y la búsqueda de RCL pasaron en los siete tamaños. La captura de Lenguajes en celular pequeño se regeneró y se revisó con 80 fichas de ASM.
