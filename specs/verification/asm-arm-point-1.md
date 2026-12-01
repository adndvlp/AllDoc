# ASM ARM · Punto 1. Inventario y contrato editorial

**ASM ARM** tiene identidad propia en el área Lenguajes. El [temario](../asm-arm-sdd.md#21-árbol-del-catálogo) contiene 23 grupos y 225 fichas previstas. El cotejo del árbol encontró claves únicas por grupo y **Definición** en la primera posición de cada grupo. La entrega publica **Aritmética entera → Definición** y **ADD y ADDS**.

## Inventario de fuentes

| Material del SDD | Uso |
| --- | --- |
| Villena Godoy, Asenjo Plaza y Corbera Peña, *Prácticas de ensamblador basadas en Raspberry Pi* | Base de ARMv6 A32 y futura documentación del BCM2835. |
| Barrachina Mir et al., *Introducción a la arquitectura de computadores con QtARMSim y Arduino* | Base para representación y Thumb Cortex-M0, con Cortex-M3 y Arduino Due como ampliaciones separadas. |
| Manual de ATmega328P y manuales x86 de F4 y F5 | Inventariados como material AVR y x86 fuera del temario ARM. |
| Referencias de Arm, GNU as y QEMU | Reglas de ADD y ADDS, directivas de GNU as y receta local para Linux ARM32. |

Los datos de los libros proceden del inventario del SDD. Las fichas siguen la convención editorial de AllDoc y usan el ejemplo de suma del SDD. [Inventario original](../asm-arm-sdd.md#13-inventario-y-destino-del-material-inicial) · [Referencia de ADD](https://documentation-service.arm.com/static/6245c734b059dc5ff9a8bdab#page=172) · [Directivas ARM de GNU as 2.44](https://sourceware.org/binutils/docs-2.44/as/ARM-Directives.html) · [QEMU user-mode](https://www.qemu.org/docs/master/user/main.html)

## Contrato y verificación

La fuente [specs/asm-arm.md](../asm-arm.md) pasa por el generador compartido. Cada ejemplo tiene clave estable, perfil, entorno, archivo, comandos, resultado esperado y evidencia. La práctica de estas dos fichas usa un entorno local. El ejemplo de suma declara `armv6-a32` y `linux-eabi`. Su ruta canónica es `/apuntes/lenguajes/asm-arm/aritmetica/add`.

- Rojo. `node --test tests/asm-arm-foundation.test.mjs` falló con «ASM ARM aparece en Lenguajes».
- Verde. La misma aserción pasó y comprobó sidebar, orden, clave y ruta únicas, búsqueda de `ADDS` y ausencia de perfil de práctica. El parser rechaza asignar el entorno Linux EABI de la ficha al perfil Cortex-M0, usar un archivo con ruta a un directorio superior y dar a Definición una clave incorrecta.
- `npm run prepare:asm-arm -- --check` reprodujo ambas fichas. Pasaron los tipos y las 33 pruebas dirigidas de catálogo, navegación y ejemplos.
- La suite de código pasó 555 de 557 casos en la primera ejecución. Las dos diferencias eran los recuentos de Playwright. Ambos casos pasaron tras actualizar los recuentos y repetir las cinco pruebas del CLI.
- Apple Clang 21.0.0 (`clang-2100.3.34.2`) ensambló ambos archivos y la suma editada con `--target=armv6-linux-gnueabi -mcpu=arm1176jzf-s -c`. Los objetos son ELF32 ARM relocatable y la edición cambia sus bytes. El registro inválido `r16` fue rechazado en la línea 8. Los estados 12 y 16 corresponden al resultado esperado de la receta GNU/QEMU.
- `DOCUSAURUS_NO_PERSISTENT_CACHE=1 npm run build:ui` generó el sitio en `.ui-build`. Los HTML de ambas rutas contienen su encabezado, receta local y estado esperado, y el sitemap incluye las dos fichas.
- `npm run test:ui:asm-arm -- --list` encontró 14 casos en siete tamaños. La apertura del puerto local devolvió `EPERM`. La comparación visual de Lenguajes corresponde a una corrida con navegador.
