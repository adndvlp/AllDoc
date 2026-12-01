# ASM ARM · Punto 6. QtARMSim y Linux EABI

B4 añade 16 fichas con una receta por ficha. El catálogo de ASM ARM reúne 157 fichas y 201 recetas. Cada ejemplo declara su perfil, entorno, comandos y resultado esperado. [SDD](../asm-arm-sdd.md#7-secuencia-de-entregas-y-tdd) · [Fuente editorial](../asm-arm.md)

| Grupo | Fichas | Entorno de práctica |
| --- | ---: | --- |
| QtARMSim | 7 | Cortex-M0, Thumb y firmware del simulador. Incluye registros, RAM, LCD y división asistida |
| Linux ARM EABI | 9 | ARM1176, A32 y ELF32. Incluye `_start`, `main`, `svc`, `exit`, `write`, `read`, `printf`, errores y QEMU user-mode |

Las recetas de QtARMSim usan el firmware de la versión 2.0.4. La ficha de compatibilidad reproduce el diagnóstico que aparece al enlazar `printString` cuando no se aporta ese firmware. Linux EABI declara el estado del proceso y, cuando aplica, stdin y stdout. La receta con `printf` requiere la libc cruzada armel. [QtARMSim 2.0.4](https://pypi.org/project/qtarmsim/2.0.4/) · [Libro de QtARMSim, capítulo 2 y apéndice C](https://lorca.act.uji.es/libro/introARM/introARM_2020.pdf) · [Tabla de syscalls ARM de Linux](https://github.com/torvalds/linux/blob/master/arch/arm/tools/syscall.tbl)

## Evidencia

- La fase roja de TDD detectó la ausencia de G15–G16 y del contrato de entrada y estado de `read`. Las dos pruebas pasan e incluyen el rechazo de una entrada inválida y de una receta Linux sin estado.
- Pasaron 579 pruebas de código, los tipos de la aplicación y de las pruebas, y `npm run prepare:asm-arm -- --check`.
- Con `ARM_QTARMSIM_WHEEL` apuntando al wheel fijado, `npm run test:asm-arm:assemble` pasó 218 comprobaciones en macOS arm64. Apple Clang 21.0.0 ensambló las 16 recetas nuevas. LLD 23.1.1 enlazó los ocho ejecutables de syscalls y detectó la dependencia de `printString`.
- El backend de QtARMSim 2.0.4 y su firmware ejecutaron seis recetas con Arm GNU Toolchain 13.2.1. La prueba observó `r0=12`, `r0=16`, la palabra `0c 00 00 00` en RAM, el texto `42` al inicio del LCD, `ARM` en la segunda fila desde la cuarta columna y la división con cociente 12 y resto 1. Cambiar el primer sumando inmediato de 5 a 6 hizo fallar la comprobación con `r0=13`. El arnés verifica la memoria del LCD que lee la interfaz de escritorio. [Prueba del simulador](../../tests/asm-arm-qtarmsim.native.py)
- GNU/QEMU requiere el entorno Linux de CI. El workflow ejecuta los nueve ELF con `qemu-arm -cpu arm1176` y compara estado, stdout y stderr. Para `read`, también comprueba EOF, el límite de ocho bytes y un byte cero dentro de la entrada. En macOS se comprobó el objeto de `printf`. El enlace con libc y la ejecución de los ELF quedan pendientes de la corrida en Ubuntu. [Workflow nativo](../../.github/workflows/asm-arm-native.yml) · [QEMU en modo usuario](https://www.qemu.org/docs/master/user/main.html)
- `npm run build:ui` completó la compilación minificada. La auditoría verificó 157 rutas en el sitemap, 201 recetas locales en los HTML y el ZIP de ASM+C.
- `npm run test:ui:asm-arm` pasó 28 casos en los siete tamaños de Chromium 159.0.8154.6. La ejecución usó `PLAYWRIGHT_BASE_URL` con el servidor estático de `scripts/lib/baseline.ts` sobre `.ui-build`. Se revisaron y actualizaron tres capturas del catálogo de Lenguajes por las filas y recuentos de ASM. La segunda corrida pasó con las referencias guardadas.
