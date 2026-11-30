# ASM x86/x64 · Punto 3. Registros, memoria y transferencia

Se añadieron 28 fichas en el orden del [SDD](../asm-sdd.md#2-temario-y-dependencias). El catálogo tiene diez fichas en Registros y flags, nueve en Datos y memoria y once en Transferencia y direccionamiento. En este último grupo se amplió MOV con el diagnóstico de dos operandos de memoria y una copia correcta mediante un registro. [Fuente editorial](../asm.md)

## Resultados que comprueba el bloque

| Ejemplo | Comprobación |
| --- | --- |
| Escrituras en AX, AH, AL y EAX | Se conservan las partes del registro ajenas a las escrituras de 8 y 16 bits. La escritura de EAX deja RAX en `0x000000000000002a`. |
| MOVZX, MOVSX y MOVSXD | Los valores observables distinguen extensión con ceros, extensión con signo y destino de 32 bits. |
| LEA seguido de MOV | La dirección calculada difiere en 4 bytes de la base. La lectura deja `ECX = 0x2a` y los bytes originales son `07 00 00 00 2a 00 00 00`. |
| Relativo a RIP | El objeto contiene una referencia relativa a RIP y la relocación `R_X86_64_PC32` hacia `.rodata`. Tras el enlace se espera `RBX = 0x12345678`. |
| MOV memoria a memoria | NASM debe identificar la instrucción inválida. La variante con ECX permite observar el valor y los bytes copiados al destino. |

Las recetas usan NASM, GNU Binutils y GDB en Linux x86-64. Se cotejaron las formas de instrucción y directivas con la revisión 093 del Intel SDM y NASM 3.02. [Intel SDM](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html) · [Sintaxis NASM 3.02](https://www.nasm.us/doc/nasm03.html) · [Registros en GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Registers.html)

## Evidencia TDD

- Rojo. `node --test tests/asm-foundation.test.mjs` registró dos fallos por la ausencia de Registros y Datos y memoria y del ejemplo de subregistros.
- Verde. Las seis pruebas de ASM pasaron con las nuevas fichas. Cubren el orden, las rutas, las búsquedas, los valores completos de registro, los bytes esperados, las recetas de inspección y el diagnóstico.
- `npm run prepare:asm -- --check` cotejó las 53 fichas de ASM. Pasaron las 535 pruebas de `npm test`, `npm run typecheck` y `npm run typecheck:tests`.
- En macOS arm64, Apple Clang 21.0.0 ensambló equivalentes en sintaxis Intel de seis ejemplos para `x86_64-linux-gnu`. `llvm-objdump -d -r -s --x86-asm-syntax=intel` confirmó las codificaciones, los bytes little-endian y la relocación relativa a RIP. El ensamblador integrado rechazó el MOV con dos operandos de memoria.
- `npm run test:asm` amplía las comprobaciones nativas con lectura de registros y memoria vía GDB, desensamblado y el diagnóstico de NASM. La ejecución nativa se omitió en macOS arm64 y queda pendiente en Linux x86-64.
- `DOCUSAURUS_NO_PERSISTENT_CACHE=1 DOCUSAURUS_SSR_CONCURRENCY=8 npm run build:ui` pasó en Node 26.0.0 y Docusaurus 3.10.2. El HTML y el sitemap incluyen las 53 fichas de ASM entre 5297 rutas canónicas.
- `PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:asm -- --update-snapshots=changed` pasó los 56 casos en 101,2 s. La prueba de LEA, el diagnóstico de MOV y la búsqueda de subregistros pasó en los siete tamaños. Las capturas quedaron dentro de la tolerancia de comparación.
