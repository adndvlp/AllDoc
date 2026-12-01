# ASM ARM · Punto 4. Subrutinas, pila, ABI y proyecto ASM+C

El bloque B3 añade 42 fichas con 49 recetas locales. El catálogo reúne 141 fichas y 185 recetas. [SDD del bloque](../asm-arm-sdd.md#7-secuencia-de-entregas-y-tdd) · [Fuente editorial](../asm-arm.md)

| Grupo | Fichas | Qué se practica |
| --- | ---: | --- |
| Subrutinas | 7 | BL, BLX, retorno, funciones hoja, llamadas anidadas y recursión |
| Pila y marcos | 8 | Reservas, guardado de LR, locales y alineación |
| ABI de 32 bits e interoperabilidad | 9 | AAPCS32, llamadas entre C y ASM, agregados y PCS de punto flotante |
| Herramientas y depuración | 10 | Objetos ELF, reubicaciones, símbolos, diagnósticos y GDB |
| Organización de proyectos | 8 | `.s` y `.S`, includes, macros, enlace entre unidades, Make e inserción |

## Biblioteca de estadísticas

El [proyecto descargable](../../static/practice/asm-arm/estadisticas-a32.zip) contiene cinco archivos. `arranque.s` llama a `main.c` y escribe la salida mediante Linux EABI. `estadisticas.s` implementa las cuatro funciones y `verificar-abi.s` comprueba el protocolo de la llamada a `suma_vector`. El `Makefile` construye el ELF para ARM1176, lo ejecuta con QEMU y permite limpiar los objetos.

Se usa un arranque mínimo sin libc para que el perfil ARMv6 dependa de la ISA de las unidades publicadas y de las syscalls Linux EABI. La compilación sigue usando un GCC cruzado con soporte de ARMv6 y AAPCS32. Desde la carpeta que extrae el ZIP, `make test` debe escribir `12` seguido de un salto de línea y terminar con estado 0.

| Entrada | Suma | Mínimo | Positivos | Coincidencias |
| --- | ---: | ---: | ---: | ---: |
| `[-3,7,0,-1,7,2]` | 12 | −3 | 3 | Dos de 7 y cero de 5 |
| `NULL`, longitud cero | 0 | La salida conserva 99 | 0 | Cero de 7 |
| `[42]` | 42 | 42 | 1 | Una de 42 |

El arnés ASM comprueba r4–r11 y SP al volver de `suma_vector`. El proyecto conserva también r9, cuyo papel depende del PCS de la plataforma. Los cambios de control estropean r4, desplazan SP, quitan el símbolo `suma_vector` o producen una suma incorrecta en vacío. Los tres cambios que enlazan tienen estados esperados 2, 2 y 1, respectivamente. [Ficha del proyecto](../../docs/lenguajes/asm-arm/proyectos/proyecto-vector.mdx) · [Arm AAPCS32](https://github.com/ARM-software/abi-aa/blob/main/aapcs32/aapcs32.rst)

## TDD y verificación

- Rojo. Fallaron las pruebas de presencia y orden de B3 y del contrato de archivos y resultado del proyecto. Verde. Pasaron con los cinco grupos, el ZIP y dos pruebas de rechazo de nombres auxiliares inválidos o repetidos.
- `npm run test:asm-arm:assemble` pasó 200 comprobaciones en macOS arm64 con Apple Clang 21.0.0 y LLD 23.1.1. Ensambló las cinco recetas nuevas para Cortex-M0, compiló las unidades C y enlazó los programas A32, incluida la biblioteca construida con su `Makefile`. Verificó los diagnósticos intencionales, incluido el intento de enlace con `suma_vector` ausente.
- `npm run test:asm-arm` devolvió `ENOENT` para las herramientas GNU cruzadas. El [workflow de ARM](../../.github/workflows/asm-arm-native.yml) instala GCC, GNU Binutils, QEMU y GDB en Ubuntu al subir los cambios a `main`. Reconstruye el proyecto a partir de los archivos de la ficha, ejecuta `make test` y comprueba las mutaciones. La prueba de depuración comprueba que r0 cambia de 7 a 12 y la memoria recibe 12. También se comparan los atributos del PCS base y el PCS VFP. Las comprobaciones de ejecución quedan pendientes de la corrida GNU. [QEMU user 8.2, socket de GDB](https://github.com/qemu/qemu/blob/v8.2.0/gdbstub/user.c) · [Opciones ARM de GCC](https://gcc.gnu.org/onlinedocs/gcc/ARM-Options.html)
- La suite de código pasó 561 de 563 casos. Los dos restantes comprobaron el recuento anterior de Chromium. Tras actualizar las expectativas, pasaron los cinco casos del CLI. También pasaron los tipos de la app y de las pruebas, y `npm run prepare:asm-arm -- --check`.
- El build final de Docusaurus terminó con `--no-minify`. La auditoría comprobó las 141 fichas en el sitemap, las 185 recetas en sus HTML y la identidad del ZIP del build con el generado desde la ficha.
- `npm run test:ui:asm-arm -- --list` descubrió 21 casos en siete tamaños. El puerto local devolvió `EPERM`. En la prueba sin servidor, Chromium 159.0.8154.6 se cerró con `Permission denied (1100)` al inicializar MachPortRendezvous. Sigue pendiente la ejecución de esos casos y la comparación de capturas.
