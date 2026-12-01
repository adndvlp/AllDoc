# ASM ARM · Punto 3. Lógica, memoria, datos y control

El bloque B2 del [SDD](../asm-arm-sdd.md#7-secuencia-de-entregas-y-tdd) añade 51 fichas con 71 ejemplos locales. El catálogo de ASM ARM reúne 99 fichas y 136 ejemplos de los dos bloques. [Fuente editorial](../asm-arm.md)

| Grupo | Fichas | Qué se comprueba |
| --- | ---: | --- |
| Lógica y bits | 14 | Máscaras, desplazamientos, rotación, extensión y orden de bytes |
| Memoria y direccionamiento | 14 | Anchos de acceso, signo, actualización de base, literales y transferencias múltiples |
| Datos y estructuras | 10 | Alineación, vectores, matrices por filas, relleno y comprobaciones de índices |
| Control de flujo | 13 | Condiciones con y sin signo, bucles, análisis de un vector y búsqueda con duplicados |

## Ejercicio integrador

La ficha [Suma y mínimo de vector](../../docs/lenguajes/asm-arm/control-flujo/recorrido.mdx) permite detener el programa en el símbolo `observar`. La suma queda en `r3`, el mínimo en `r4`, el conteo de positivos en `r5` y el indicador de mínimo válido en `r6`. La longitud se calcula a partir de las etiquetas que delimitan el vector.

| Entrada | Suma | Mínimo | Positivos | Indicador |
| --- | ---: | ---: | ---: | ---: |
| `[-3, 7, 0, -1, 7, 2]` | 12 | −3 | 3 | 1 |
| Vacío | 0 | Sin mínimo | 0 | 0 |
| `[42]` | 42 | 42 | 1 | 1 |

La prueba de QEMU lee el estado ejecutando comparaciones en el punto `observar`. Para el vector vacío, la preparación de prueba sustituye la base por un puntero nulo. Los casos de signo y endian utilizan variantes de control con una extensión incorrecta y con los bytes invertidos. La receta de búsqueda localiza el 7 en los índices 1 y 4 al comenzar en 0 y 2, respectivamente.

## TDD y verificación

- Rojo. Faltaban los cuatro grupos B2 y las fichas con los casos de signo, endian y vector.
- Verde. El catálogo contiene las 51 rutas en el orden previsto. La búsqueda de `ldr =` encuentra **ADR y LDR =expresión**. El vector compara la longitud antes de cargar. Los ejemplos mantienen su perfil local.
- Pasaron las 561 pruebas de código, los tipos de la app y de las pruebas, y el cotejo del generador. El build de Docusaurus terminó. Se verificaron las 99 rutas de ASM ARM en el sitemap y las 136 recetas en el HTML de sus fichas.
- `npm run test:asm-arm:assemble` pasó 144 pruebas con Apple Clang 21.0.0. Ensambló los 136 ejemplos, incluidas 16 variantes Cortex-M0 de B2. También ensambló las variantes de control y el arnés de los tres vectores. La prueba rechazó en Cortex-M0 la suma inmediata con un registro alto y el offset escalado de A32.
- LLD 23.1.1 enlazó los 106 ejemplos A32 de B1 y B2. Los 55 ELF nuevos son ARM de 32 bits little-endian y tienen dirección de entrada.
- La ejecución local de `npm run test:asm-arm` se detuvo con `ENOENT` para `arm-linux-gnueabi-as`. El [workflow de ARM](../../.github/workflows/asm-arm-native.yml) ejecuta el arnés con GNU Binutils y QEMU en Ubuntu al subir estos cambios a `main`. La prueba de los objetos Thumb usa GNU as y objdump para Cortex-M0.
- Playwright descubrió 14 casos en los siete tamaños, incluida la búsqueda de la pseudoinstrucción. El puerto local devolvió `EPERM`. Falta la ejecución de esos casos y la comparación visual de Lenguajes.

Referencias del bloque. [GNU as 2.44, pseudoinstrucciones](https://sourceware.org/binutils/docs-2.44/as/ARM-Opcodes.html) · [Arm, instrucciones de Cortex-M0](https://documentation-service.arm.com/static/5e8e294afd977155116a6a5b?token=#page=36) · [Arm, transferencias múltiples A32 y T32](https://documentation-service.arm.com/static/5e7b6a6216d2907d594035c4?token=#page=178)
