# ASM ARM · Punto 13. Raspberry Pi BCM2835

El catálogo incorpora las diez fichas de G18 y suma 207 apuntes de ASM ARM. La referencia es Raspberry Pi Zero v1.3 con BCM2835, CPU ARM1176 en A32 y conector J8 de 40 pines. El ZIP incluye siete archivos con la receta de arranque, el mapa de memoria, la configuración del firmware y el cableado. [Apunte del proyecto](../../docs/lenguajes/asm-arm/raspberry-pi/proyecto-led.mdx) · [ZIP](../../static/practice/asm-arm/raspi-bcm2835.zip) · [Esquema de la placa](https://pip-assets.raspberrypi.com/categories/579-raspberry-pi-zero/documents/RP-008366-DS-1-raspberry-pi-zero-reduced-schematics.pdf)

| Recurso | Valor |
| --- | --- |
| Carga y entrada | `0x8000`, declarada en `memory.ld` y `config.txt` |
| GPIO | `0x20200000`. GPIO17 / pin 11 para el LED y GPIO27 / pin 13 para el pulsador activo en bajo |
| System Timer | `0x20003000`. Canal 1, con un compare cada 500 000 µs |
| Controlador de interrupciones | `0x2000B200`. IRQ1 habilitada y FIQ enmascarada |

El firmware instala una tabla alineada en VBAR y reserva pilas separadas para SVC e IRQ. Cada IRQ del timer reconoce el compare, programa el siguiente, incrementa `ticks` y lee el pulsador. Mientras está pulsado, el LED permanece encendido. Al soltarlo, vuelve a alternar. [Manual BCM2835](https://datasheets.raspberrypi.com/bcm2835/bcm2835-peripherals.pdf) · [ARM1176JZF-S, VBAR](https://documentation-service.arm.com/static/5e8e294efd977155116a6ca3#page=137)

## Evidencia

- En rojo, las pruebas detectaron que faltaban el grupo y el ZIP. En verde, verificaron las rutas, el resultado de la búsqueda, el perfil local, el mapa, los pines y la copia exacta de los siete archivos. El parser rechaza el proyecto si falta `memory.ld`.
- Apple Clang 21.0.0 y LLD 23.1.1 ensamblaron los nueve fragmentos de inspección y construyeron el ELF32 y la imagen plana. Se comprobaron la entrada `0x8000`, los bytes de la tabla y el destino de IRQ. El linker reserva 5120 bytes para las dos pilas fuera de la imagen plana. Pasaron las 277 comprobaciones de `test:asm-arm:assemble` con QtARMSim 2.0.4.
- Un arnés local de Unicorn compilado a WebAssembly ejecutó la imagen con ARM1176 y registros MMIO simulados. El startup puso a cero SRAM prellenada, configuró GPIO17/GPIO27 y produjo un compare correcto al desbordar CLO. El arnés preparó la entrada en modo IRQ y ejecutó seis recorridos desde el vector del firmware. Se observaron los estados del LED `1, 0, 1, 1, 0, 1` al soltar, pulsar y liberar el botón. El retorno conservó CPSR, SP y los registros compartidos. Una IRQ con el compare inactivo dejó el contador y el LED intactos.
- Pasaron los chequeos de tipos y 49 pruebas de interfaz en siete tamaños con las referencias existentes. El build completo de Docusaurus contiene las diez fichas nuevas y el ZIP coincide con el generado. La primera generación se detuvo por falta de espacio. El renderizado se completó reutilizando los bundles compilados.
- Pasaron los 598 casos de código en dos corridas. La prueba de integridad del runtime se repitió tras un error de espacio. En la repetición se reutilizaron 244 MiB de archivos temporales tras compararlos byte por byte. La prueba verificó los hashes del manifiesto y de los archivos resultantes.
- El workflow nativo existente ejecutará GNU binutils y QEMU `raspi0` al subir los cambios a `main`. La prueba carga `kernel.img` en `0x8000` y comprueba la inicialización de `.bss`, dos interrupciones del timer y el retorno a SVC mediante GDB. La primera corrida de ese flujo está pendiente. [Workflow](../../.github/workflows/asm-arm-native.yml) · [Loader de QEMU](https://www.qemu.org/docs/master/system/generic-loader.html)

La revisión física queda pendiente. Para documentarla se necesita una Raspberry Pi Zero v1.3 y un registro del arranque desde microSD, los ciclos del LED y la respuesta al pulsar y soltar. El protocolo y los puntos de medición están en el README del ZIP. La práctica se ofrece para el entorno de la placa.

```sh
npm run prepare:asm-arm -- --check
npm run test:asm-arm:assemble
npm run test:asm-arm
npm run test:ui:asm-arm
```
