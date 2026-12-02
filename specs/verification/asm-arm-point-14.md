# ASM ARM · Punto 14. Arduino Due ATSAM3X8E

G19 añade diez fichas y lleva el total de ASM ARM a 217. El proyecto descargable contiene seis archivos de firmware bare metal, construcción y carga. El objetivo es pausar y reanudar el parpadeo del LED integrado con un pulsador en D7. [Ficha del proyecto](../../docs/lenguajes/asm-arm/arduino-due/proyecto-due.mdx) · [ZIP](../../static/practice/asm-arm/arduino-due.zip) · [Pinout de Arduino Due](https://docs.arduino.cc/resources/pinouts/A000056-full-pinout.pdf)

| Recurso | Configuración |
| --- | --- |
| CPU e imagen | Cortex-M3 en Thumb, tabla de 61 palabras en flash `0x00080000` |
| RAM | SRAM0 desde `0x20070000`, MSP inicial en `0x20080000` |
| Salida | LED integrado L, D13 / PB27 |
| Entrada | Pulsador activo en bajo, D7 / PC23, con pull-up interno |
| Interrupciones | IRQ13 para PIOC, SysTick y PIOC con la misma prioridad |
| Reloj | Cristal de 12 MHz, SysTick LOAD = 11999, cambio del LED cada 250 ticks |

PIOC desarma la interrupción del pin al recibir el flanco. SysTick confirma 30 muestras consecutivas en bajo para cambiar el modo. Tras confirmar 30 muestras en alto rearma PIOC. Al pausar, apaga el LED. [SAM3X/SAM3A](https://ww1.microchip.com/downloads/en/DeviceDoc/Atmel-11057-32-bit-Cortex-M3-Microcontroller-SAM3X-SAM3A_Datasheet.pdf) · [Cortex-M3](https://developer.arm.com/documentation/dui0552/latest/)

## Evidencia

- Las pruebas rojas detectaron que faltaban las fichas y el ZIP. Las pruebas verdes verifican el orden, las rutas, el entorno, la búsqueda, el contenido exacto del ZIP y el rechazo de un proyecto sin `memory.ld` o rotulado como Cortex-M0.
- Apple Clang 21.0.0, LLD 23.1.1 y LLVM objcopy generaron el ELF y el binario plano. La prueba coteja los destinos exactos de reset, SysTick y PIOC con sus símbolos. Comprueba el bit Thumb, el inicio de la RAM y la igualdad de los bytes de flash del ELF y del binario. Pasaron las 287 comprobaciones de ASM ARM, incluido QtARMSim 2.0.4.
- Un arnés local ejecutó la imagen con Unicorn Cortex-M3 compilado a WebAssembly y registros MMIO modelados. El startup inicializó MSP y VTOR, limpió RAM prellenada, activó PIOB/PIOC y configuró el reloj, las prioridades y el reload. El arnés llamó a los manejadores desde las entradas de la tabla y comprobó con un retorno controlado el cambio del LED al tick 250, el rechazo de una IRQ de otro pin y de un pulso de cinco ticks, el umbral de 30, la pulsación sostenida y la reanudación tras liberar el botón. Dos variantes fallaron al desviar PIOC al manejador por defecto y al reducir el umbral a 29 muestras.
- Pasaron 56 casos de interfaz en siete tamaños. Se actualizaron tres referencias de Lenguajes tras revisar el recuento y una referencia de laptop anterior a la incorporación de ASM ARM. El catálogo pasó la comparación posterior en los siete tamaños.
- Pasaron las 600 pruebas de código y ambos chequeos de tipos. Tras recuperar espacio en disco, terminó el renderizado de producción con los bundles ya compilados. Se verificaron las diez rutas de Arduino Due y la igualdad del ZIP publicado con el original.
- El workflow nativo existente compila el proyecto con GNU binutils en Ubuntu cuando se suben estos cambios a `main`. La ruta de carga documentada usa Arm GNU Toolchain 13.3.Rel1 y BOSSA `1.6.1-arduino` del paquete Arduino SAM Boards 1.6.12. [Workflow](../../.github/workflows/asm-arm-native.yml) · [Paquetes de Arduino](https://downloads.arduino.cc/packages/package_index.json) · [Receta de BOSSA](https://github.com/arduino/ArduinoCore-sam/blob/master/platform.txt#L512-L526)

La escritura por USB, el arranque desde flash y la observación del pulsador y el LED requieren una Arduino Due física. Esa validación sigue pendiente. El README incluye el protocolo y el estado esperado.

```sh
npm run prepare:asm-arm -- --check
npm run test:asm-arm:assemble
npm run test:asm-arm
npm run test:ui:asm-arm
```
