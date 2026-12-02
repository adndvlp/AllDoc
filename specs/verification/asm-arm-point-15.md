# ASM ARM · Punto 15. Extensiones y rendimiento

G23 añade ocho fichas y lleva el total de ASM ARM a 225. Cada ficha declara la CPU o extensión requerida, los comandos y un resultado que el programa comprueba antes de terminar. Las recetas se abren en **Ejecutar en tu entorno**. [Fuente editorial](../asm-arm.md) · [Recuento y medición](../../docs/lenguajes/asm-arm/extensiones/rendimiento.mdx)

| Receta | Oráculo |
| --- | --- |
| Representación FP en A64 | FMOV copia `0x3f800000`, los bits de 1.0 en precisión simple |
| VFPv2 en ARM1176 | D2 contiene 3.75 después de sumar 1.5 y 2.25 |
| FP escalar A64 | S2 contiene 3.375 después de multiplicar 1.5 por 2.25 |
| Advanced SIMD A64 | Los cuatro carriles son 11, 22, 33 y 44 |
| Acceso exclusivo A64 | STLXR falla tras CLREX, conserva 41 y la rutina de reintento lo incrementa a 42 |
| Barreras A64 | La marca de publicación vale 1 y el dato leído vale 42 en un solo hilo |
| Alineación A64 | La dirección pasa el control de 16 bytes y LDP carga 17 y 25 |
| Rendimiento A64 | Ambos recorridos suman 10. Los cuerpos de bucle ejecutan 16 y 10 instrucciones para esa entrada |

## Verificación

Verificación local del 2 de diciembre de 2026 en macOS ARM64.

- En rojo fallaron las comprobaciones de catálogo y ensamblado porque faltaban G23 y VFPv2. El caso de enlaces detectó un campo editorial que el generador ignoraba. En verde se comprobaron las ocho rutas, los perfiles, los enlaces, la búsqueda y la ejecución local.
- Con Apple Clang 21.0.0 y LLD 23.1.1 pasaron 297 comprobaciones de ASM ARM. Se omitió una comprobación de Linux AArch64 con pthread en esa variante. Clang rechazó NEON para ARM1176 y para A64 configurado sin Advanced SIMD.
- Se ejecutaron los ocho ELF o sus secciones enlazadas en Unicorn compilado a WebAssembly. Se comprobó el estado de salida y, para VFPv2, también los bits de D2. Siete cambios deliberados en operandos, datos o instrucciones produjeron el estado de error esperado. La prueba de barreras recorrió el patrón en un hilo. Acreditar visibilidad entre núcleos requiere un experimento distinto.
- En macOS ARM64 se enlazó la misma rutina `incrementar` con el arnés POSIX y se adaptaron las directivas de objeto para Mach-O. Dos hilos conservaron los 40 000 incrementos en las diez repeticiones. Con un incremento de dos, el oráculo detectó el cambio en las diez repeticiones. El workflow existente también ejecuta el arnés sobre Linux AArch64 con GNU y QEMU. [Arnés](../../tests/fixtures/asm-arm-exclusive.c) · [Workflow](../../.github/workflows/asm-arm-native.yml)
- El desensamblado confirma cuatro instrucciones por vuelta escalar y cinco por vuelta por pares. Para esta entrada hay cuatro y dos vueltas respectivamente. Las mediciones de ciclos y tiempo se toman en el equipo que se quiere caracterizar. [QEMU y recuento de instrucciones](https://www.qemu.org/docs/master/devel/tcg-icount.html)
- Pasaron 601 pruebas de código y ambos chequeos de tipos. El build de producción contiene las ocho rutas de G23 en el HTML y el sitemap. Los ZIP de ASM ARM del build coinciden byte por byte con los originales.
- Pasaron 35 casos de navegación, búsqueda, ejemplos locales y catálogo en Chromium 159, en los siete tamaños. Se actualizó la captura de Lenguajes a 320 px tras revisar el cambio de los recuentos. Las siete comparaciones posteriores del catálogo aprobaron. Para esta revisión se sirvieron los archivos estáticos mediante Playwright y se arrancó un proceso de Chromium por caso. Las pruebas de descargas de entregas anteriores quedaron fuera de la corrida aprobada porque Chromium canceló esas descargas con este modo de ejecución.
- Pasaron los chequeos de tipos y las 34 pruebas dirigidas. El build de producción terminó con concurrencia de renderizado limitada a cuatro. Se comprobaron las ocho rutas en el HTML y el sitemap.
- En Chromium 159.0.8154.6 pasaron 21 casos en siete tamaños. Se verificaron el ejemplo NEON, el catálogo de ASM ARM y la entrada de Lenguajes. Tras revisar el cambio de recuentos se actualizó la captura de 320 px. Los siete tamaños pasaron la comparación posterior contra las referencias.
- La suite de código pasó en dos tramos. La primera corrida completó 407 pruebas antes de la interrupción y la segunda completó las 194 restantes con un solo proceso de pruebas a la vez.

```sh
npm run prepare:asm-arm -- --check
npm run test:asm-arm:assemble
npm run test:asm-arm
npm run test:ui:asm-arm
```
