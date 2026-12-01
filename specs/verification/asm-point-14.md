# ASM x86/x64 · Punto 14. Ejercicios integradores

Se añadieron cinco fichas y seis recetas locales. El catálogo suma 196 fichas. El bloque incluye los informes de estadísticas ELF64 y ELF32, un conversor decimal a hexadecimal y binario y dos proyectos C+ASM. [SDD](../asm-sdd.md#7-secuencia-de-entregas-y-tdd) · [Fuente editorial](../asm.md#ejercicios-integradores)

## Informes esperados

| `CASO` | Datos | Salida antes del salto de línea |
| --- | --- | --- |
| 0 | `[-7,0,12,-3,12,5]` | `n=6 sum=19 min=-7 max=12` |
| 1 | Vacío, con puntero nulo | `n=0 sum=0 min=NA max=NA` |
| 2 | `[-3]` | `n=1 sum=-3 min=-3 max=-3` |
| 3 | `[4,4,4]` | `n=3 sum=12 min=4 max=4` |
| 4 | `[INT32_MIN,INT32_MAX,INT32_MAX]` | `n=3 sum=2147483646 min=-2147483648 max=2147483647` |
| 5 | `[INT32_MAX,1]` | `n=2 sum=2147483648 min=1 max=2147483647` |

El caso se elige al ensamblar mediante `-DCASO=N`. ELF64 usa un acumulador de 64 bits y ELF32 acumula la pareja de dwords con `ADD` y `ADC`. Ambos formatean enteros y repiten la escritura si `write` transfiere parte del informe o devuelve `EINTR`. [Linux write(2)](https://man7.org/linux/man-pages/man2/write.2.html) · [Manual Intel](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html)

Los ZIP se generan a partir de las fuentes de las fichas. En estadísticas, C comprueba el tamaño, los offsets y los valores de la estructura que rellena ASM. En ordenación, C comprueba negativos, duplicados y los marcadores de los dos lados de la región. Ambos programas prueban longitud cero con un puntero nulo. [Proyecto de estadísticas](../../static/practice/asm/estadisticas-c-asm.zip) · [Proyecto de ordenación](../../static/practice/asm/ordenacion-c-asm.zip) · [System V x86-64](https://gitlab.com/x86-psABIs/x86-64-ABI)

## TDD y verificación

- Rojo. Fallaron la prueba de las rutas y el contrato de las variantes porque faltaban el bloque, el informe y el proyecto C. Verde. Las mismas pruebas comprobaron las rutas, la búsqueda, la salida esperada y los archivos del ZIP.
- En macOS arm64 se usó NASM 3.00 del [toolchain fijado](asm-point-9.md), Clang 21.0.0 para C y LLD 23.1.1. Blink ejecutó los seis ELF64 y se cotejó cada informe byte por byte. También pasaron los arneses C+ASM. Los controles detectaron una suma con extensión sin signo y una ordenación con comparaciones sin signo.
- El conversor produjo hexadecimal y binario para 0, 42 y `UINT32_MAX`. Se comprobó el mensaje de stderr y el estado 2 ante desbordamiento, caracteres inválidos y aridad incorrecta. La prueba nativa añade la cadena vacía y una entrada con espacio.
- Los seis ELF32 se ensamblaron y enlazaron. Blink rechazó el ejecutable ELF32 con estado 127. Los mismos casos pasaron a través de un ELF64 de verificación que conserva el acumulador y formateador de 32 bits y usa las syscalls de 64 bits. Queda por ejecutar los ELF32 originales con IA-32 en Linux.
- `npm run test:asm` omite la prueba nativa en macOS arm64. El [workflow de ASM](../../.github/workflows/asm-native.yml) ejecutará los casos con NASM, GNU ld y GCC en el próximo push a `main`, con la comprobación de compatibilidad de ELF32.
- Pasaron las 571 pruebas de código, los tipos y `npm run prepare:asm -- --check`. `npm run build:ui -- --no-minify` generó las 196 rutas de ASM. Se cotejaron las seis recetas y se verificó que ambos ZIP sirvieran los mismos archivos que muestran las fichas.
- `npm run test:ui:asm -- --list` encontró 119 casos en siete tamaños. El puerto local devolvió `EPERM`. En el intento con archivos estáticos, Chromium se cerró con `MachPortRendezvous: Permission denied (1100)`. La comparación visual sigue pendiente.
