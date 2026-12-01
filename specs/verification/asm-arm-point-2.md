# ASM ARM · Punto 2. Fundamentos y variantes Thumb

El bloque B1 del [SDD](../asm-arm-sdd.md#7-secuencia-de-entregas-y-tdd) publica 48 fichas y 65 ejemplos locales. Se conservan las claves de Definición y ADD y ADDS que se publicaron en el punto 1.

| Grupo | Fichas | Muestra |
| --- | ---: | --- |
| Arquitectura ARM | 8 | A32, T32 y A64, registros altos frente a bajos y carga/almacén explícitos |
| Representación de datos | 8 | Complemento a dos, orden de bytes y casos donde C y V difieren |
| Sintaxis y estructura | 10 | Directivas de GNU as, símbolo de entrada y primer programa con `write` y `exit` |
| Registros y estado | 9 | SP/LR/PC, CPSR y APSR, y comparación de ADD con ADDS |
| Aritmética entera | 13 | Acarreo, préstamo, multiplicación larga y división de software |

## Contrato y TDD

Los ejemplos declaran el perfil, entorno, fuente, receta y resultado esperado en [asm-arm.md](../asm-arm.md). Los programas Linux llevan un estado de salida verificable y declaran stdout cuando escriben bytes. Las variantes Cortex-M0 son objetos Thumb para desensamblar. El parser coteja `.cpu` y el estado de codificación con el perfil.

- Rojo. El catálogo solo devolvía Aritmética. ADD carecía de un estado de salida separado del texto descriptivo. Se podía rotular código A32 como Cortex-M0 al cambiar el entorno a CPU.
- Verde. Pasan las mismas aserciones. Se comprueban los cinco grupos y su orden, las rutas, las búsquedas, el estado de salida obligatorio y el rechazo de la etiqueta Cortex-M0 incorrecta.
- Pasaron las 559 pruebas de código, ambos chequeos de tipos y el cotejo del generador. El build estático generó las 48 rutas de ARM en el sitemap. El HTML contiene las 65 recetas con sus archivos y perfiles.

## Evidencia de herramientas

- `npm run test:asm-arm:assemble` pasó 68 casos con Apple Clang 21.0.0 (`clang-2100.3.34.2`). Ensambló 51 ejemplos A32 y 14 Thumb a ELF32 ARM little-endian, produjo objetos distintos al editar la suma y el divisor, y rechazó en la línea 5 la suma Thumb inmediata con un registro alto.
- LLD 23.1.1 enlazó los 51 programas A32 más las dos ediciones. Los 53 ejecutables resultaron ELF32 ARM y tienen una dirección de entrada.
- `npm run test:asm-arm` se detuvo localmente al localizar `arm-linux-gnueabi-as`. El [workflow de ARM](../../.github/workflows/asm-arm-native.yml) instala GNU Binutils y QEMU en Ubuntu, registra las versiones y comprueba stdout y estado de los ELF Linux con `qemu-arm -cpu arm1176`. Las comprobaciones de NZCV incluyen acarreo sin overflow, overflow sin acarreo, préstamo y conservación de banderas con ADD. Falta el resultado de esa corrida de GNU y QEMU.
- Playwright descubrió 14 casos en los siete tamaños del proyecto. La apertura del puerto local devolvió `EPERM` y queda pendiente la comparación visual de Lenguajes.

Referencias del bloque. [Arm, ADD y banderas](https://documentation-service.arm.com/static/6245c734b059dc5ff9a8bdab#page=172) · [Arm, operandos de Cortex-M0](https://documentation-service.arm.com/static/5ea6ce5e9931941038def8c1?token=#page=77) · [GNU as 2.44, directivas de ARM](https://sourceware.org/binutils/docs-2.44/as/ARM-Directives.html)
