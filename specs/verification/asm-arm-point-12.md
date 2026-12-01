# ASM ARM · Punto 12. Bare metal y Cortex-M3

El catálogo incorpora las 11 fichas de G17 y suma 197 apuntes de ASM ARM. Cada ejercicio usa Thumb en Cortex-M3. La ficha Arranque sin OS incluye un proyecto ZIP con `reset.s`, `ejercicio.s`, `memoria.ld` y `Makefile`. Las demás fichas enlazan al proyecto y muestran su propia variante de `ejercicio.s`. [Fuente del temario](../asm-arm.md) · [Ficha de arranque](../../docs/lenguajes/asm-arm/bare-metal/arranque.mdx)

El proyecto usa el mapa de Stellaris LM3S6965. La flash comienza en `0x00000000`, la SRAM en `0x20000000` y el MSP en `0x20010000`. El primer bloque de la imagen contiene los 16 vectores del núcleo y el vector de reset lleva el bit Thumb activo. El arranque copia `.data` desde flash, borra `.bss`, llama a `ejercicio` y guarda su retorno en SRAM. El linker reserva 1 KiB para la pila y rechaza una imagen que invada esa reserva. [Mapa del LM3S6965](https://www.ti.com/lit/ds/symlink/lm3s6965.pdf#page=72) · [Secuencia de reset de Cortex-M3](https://support.arm.com/documentation/ka001328/latest)

## Evidencia

- En rojo, las pruebas detectaron que faltaban el grupo y su ZIP y que el parser aceptaba una receta A32 rotulada como Cortex-M3. En verde, comprobaron el orden de las fichas, las rutas, el enlace al proyecto, el script de enlace obligatorio y los cuatro archivos del ZIP byte por byte.
- En macOS arm64 con Node 26.13.1, Apple Clang 21.0.0 y LLD 23.1.1 enlazaron las 11 recetas y tres variantes editadas como ELF32 ARM. Las comprobaciones leyeron el MSP, la entrada Thumb, los vectores reservados, la ubicación de `.data` y la resolución del manejador SVC. El linker rechazó una `.bss` que invade la pila y el ensamblador rechazó `UDIV` en Cortex-M0.
- Pasaron las 267 comprobaciones de `test:asm-arm:assemble`, incluido QtARMSim 2.0.4. Pasaron también los chequeos de tipos y el cotejo de fichas de ASM ARM y ASM x86/x64.
- La compilación completa de Docusaurus incluyó las 11 rutas de G17. El ZIP servido coincide byte por byte con el generado. Tras un fallo de espacio y una interrupción del renderizado se completó la generación estática reutilizando los bundles compilados.
- Los 596 casos de código pasaron en dos corridas. Tres diagnósticos de CLI agotaron su espera durante la compilación y pasaron al repetirlos sobre los mismos archivos. En el build final pasaron 42 pruebas de interfaz en siete tamaños, con las referencias visuales existentes.
- Un arnés de Unicorn compilado a WebAssembly y ejecutado en Node cargó la flash a partir de los segmentos reales del ELF. Inicializó MSP y PC con los valores de la tabla y comprobó que el startup sobrescribe SRAM prellenada. Observó 12 y 16 para el arranque original y el editado, 47 para la variante con `.data`, 0/1/2 para las ramas, `0x12345678` para MOVW/MOVT y −2 para SDIV. Las tres recetas de MMIO, sondeo y SVC se verificaron hasta la entrada de `ejercicio` en este arnés.
- El workflow nativo ejecuta las recetas en Ubuntu con GNU Arm, `qemu-system-arm -M lm3s6965evb` y GDB. La prueba lee el MSP desde reset, prellena los símbolos de RAM y comprueba la inicialización y el valor final. El resultado en la máquina Stellaris de QEMU, incluidos MMIO, sondeo y retorno de SVC, queda pendiente de la primera corrida de ese workflow. [Workflow nativo](../../.github/workflows/asm-arm-native.yml) · [Máquina Stellaris de QEMU](https://www.qemu.org/docs/master/system/arm/stellaris.html)

```sh
npm run prepare:asm-arm -- --check
npm run test:asm-arm:assemble
npm run test:asm-arm
npm run test:ui:asm-arm
```

El firmware se practica en el entorno local de la ficha. El arnés de CPU sirve para verificar el startup de referencia. Acreditar Cortex-M3 para el editor de navegador requiere un ensayo independiente.
