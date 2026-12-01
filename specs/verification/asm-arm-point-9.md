# ASM ARM · Punto 9. Llamadas, pila y autocompletado

La vista previa local añade tres ejercicios con borradores propios. El resultado muestra los valores de `r0`, `r4`, SP, LR, PC y NZCV leídos de la CPU. Cada ejecución usa el archivo completo tanto con el botón como con el atajo.

| Ficha | Perfil | Comprobación |
| --- | --- | --- |
| Preservación de registros | ARM1176 A32 | La llamada anidada devuelve 12 y conserva `r4=77`. Al cambiar el sumando de 5 a 9 devuelve 16 |
| PUSH y POP | Cortex-M0 Thumb | La llamada devuelve 12 y conserva `r4=77`. Al restaurar r1 en su lugar, el panel muestra `r4=5` |
| Recursión | ARM1176 A32 | La suma devuelve 6 con 3 y 10 con 4. Cero y las entradas superiores a ocho devuelven cero |

Las llamadas restauran SP a `0x00031000` y LR al retorno del entorno. En Thumb, el bit inferior de LR indica el estado Thumb. La función interior comprueba la alineación de SP a ocho bytes. Los ejemplos comprueban la preservación de r4 como parte de AAPCS32. [Fuentes de los ejercicios](../../src/practice/adapters/asm-arm/programs.ts) · [AAPCS32](https://github.com/ARM-software/abi-aa/blob/main/aapcs32/aapcs32.rst)

## TDD y verificación

- En rojo, las pruebas de CodeMirror detectaron que faltaba una fuente de sugerencias en ambos perfiles. La prueba de resultados detectó la ausencia de r4, SP y LR. En Chromium, el panel anterior mostró el diagnóstico del ensamblador y falló al buscar el botón para ir a su línea.
- En macOS arm64 con Node 26.13.1, los ensayos aprobaron 30 casos de A32 y 28 de Thumb por serie. Hubo nueve series por perfil en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2 a 1280, 390 y 320 px. Las variantes con r4 mal restaurado, SP sin restaurar, SP desalineado y LR perdido produjeron el registro, el valor de retorno o el error esperado en ambas CPU. Las variantes de recursión se comprobaron en ambos perfiles.
- GNU as 2.43.1 en navegador produjo los mismos bytes que GNU as 2.41.0.20231009 para ARM en la máquina de referencia. Se registró el desensamblado con `llvm-objdump`. Para las llamadas locales en A32 se usa GNU as como referencia porque Clang 21 conserva reubicaciones `R_ARM_CALL`, mientras que GNU as resuelve las etiquetas locales dentro de `.text`.
- Las sugerencias se calculan en CodeMirror a partir del perfil, el cursor y las etiquetas y constantes del archivo. El ensayo nativo aceptó `.global`, una constante y `clz` en A32 y rechazó `clz` y `movw` en Cortex-M0. Las pruebas de edición verifican que completar un mnemónico conserva sus operandos. [Sugerencias](../../src/practice/adapters/asm-arm/completion.ts) · [GNU as para ARM](https://sourceware.org/binutils/docs-2.43/as/ARM-Directives.html) · [Cortex-M0](https://developer.arm.com/documentation/dui0497/a/)
- Compilaron el sitio y el runtime de la vista previa. Pasaron 587 pruebas de código, ambos chequeos de tipos y el cotejo de 157 fichas. Pasaron los 28 casos del panel en Chromium, Firefox y WebKit, con un proyecto adicional de Chromium a 320 px. La repetición de teclado reutilizó el mismo build y respetó el intervalo de interacción de 75 ms de CodeMirror. Verificó inserción con Enter, cierre de la lista con Esc y foco en el editor.

Los ensayos se reproducen con `npm run probe:asm-arm:browser` y `npm run probe:asm-arm:browser -- --thumb`. A32 usa `arm-none-eabi-as` del PATH o el ejecutable indicado en `ARM_REFERENCE_AS`. Con `ARM_REFERENCE_OBJDUMP` se adjunta el desensamblado. El panel se verifica con `npm run test:ui:asm-arm:preview` después de preparar los informes. [Workflow](../../.github/workflows/asm-arm-browser-probe.yml)

## Alcance de la vista previa

El diagnóstico con archivo y línea lleva el foco a la ubicación del ensamblador mientras coincide con la revisión actual. Los errores de ejecución muestran el PC observado. La ejecución completa crea y destruye la instancia de Unicorn en cada corrida. La depuración por instrucción queda pendiente de un motor que pueda conservar el estado de la CPU entre pasos y asociarlo a la revisión del fuente.

La activación pública sigue pendiente de la validación en iOS y Android físicos y de la preparación de fuentes y avisos de licencia. [Evidencia previa de ejecución](asm-arm-point-8.md) · [Procedencia y distribución](asm-arm-point-5.md#publicación)
