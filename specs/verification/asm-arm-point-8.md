# ASM ARM · Punto 8. Thumb, banderas, memoria y control de flujo

La vista previa local incorpora Cortex-M0 en estado Thumb y tres ejercicios nuevos de ARM1176 en estado A32. Cada ejercicio usa su propio borrador de `main.s`. ADD conserva la identidad de su borrador anterior. La lista de fichas habilitables coincide con el código fuente probado por el motor. [Ejercicios](../../src/practice/adapters/asm-arm/environment.ts) · [SDD](../asm-arm-sdd.md#7-secuencia-de-entregas-y-tdd)

| Ficha de práctica | CPU | Resultado comprobado |
| --- | --- | --- |
| ADD | ARM1176 | `r0` pasa de 12 a 16 al editar el inmediato |
| NZCV | ARM1176 | Suma con acarreo, `r0=0` y `NZCV=6` |
| Endianness | ARM1176 | La lectura del primer byte de `0x12345678` devuelve `0x78` |
| Recorrido | ARM1176 | Tres bytes suman 12 y dos suman 10. Tamaño cero o fuera de rango devuelve 0 |
| Estado y directivas | Cortex-M0 | Suma Thumb editable de 12 a 16 y diagnóstico de `UDIV` en la línea 4 |

## Evidencia del motor

- El 1 de diciembre de 2026, la prueba roja `node --test --test-name-pattern='imagen M0' tests/asm-arm-probe.test.mjs` falló porque el cargador aceptaba una imagen A32 en el perfil Thumb. La misma prueba pasó al exigir un símbolo de entrada Thumb y validar el estado de las instrucciones en el objeto ELF.
- Los ensayos aprobaron 19 casos de A32 y 16 de Thumb por serie, además de cancelación y recuperación. Cada perfil tuvo nueve series en macOS arm64 con Node 26.13.1, Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2, a 1280, 390 y 320 px. Se compararon los bytes generados por GNU as 2.43.1 con la referencia de Apple Clang 21. Se comprobaron las banderas C y V, signo, endian, memoria limpia entre corridas, acceso fuera del mapa, ramas, el límite de 100 000 instrucciones y la edición tras bloquear la red.
- El puente verifica el modelo de CPU que entrega Unicorn. En la revisión fijada, `UC_MODE_MCLASS` selecciona Cortex-M33. Para M0, el puente usa `UC_MODE_THUMB` y exige el modelo Cortex-M0. El ensamblador rechaza `UDIV` y esa misma operación, introducida mediante `.inst.w` en el ensayo, devuelve el error de instrucción de la CPU. [Puente C](../../scripts/lib/asm-arm-probe/cpu.c) · [Selección de modelo en Unicorn](https://github.com/unicorn-engine/unicorn/blob/8028ec436f2d9376525352dd38ed9ed6b9f6be10/qemu/target/arm/cpu.c)
- Los dos informes se verifican por separado contra el modelo, los resultados, los hashes de fuente y los binarios que se sirven. GitHub Actions ejecuta ambos ensayos al cambiar los archivos del motor y conserva sus informes. [Validación](../../scripts/lib/asm-arm-preview-assets.mjs) · [Workflow](../../.github/workflows/asm-arm-browser-probe.yml)

| Perfil | Recursos brutos | Gzip | Preparación máxima | Ejecución máxima | Pico lineal WASM |
| --- | ---: | ---: | ---: | ---: | ---: |
| ARM1176 A32 | 2.43 MiB | 0.95 MiB | 228 ms | 147 ms | 88.13 MiB |
| Cortex-M0 Thumb | 2.43 MiB | 0.95 MiB | 210 ms | 175 ms | 88.13 MiB |

Se midió desde la preparación del prototipo hasta que el Worker respondió. El pico suma las memorias lineales de Blink y Unicorn. El dato de transferencia incluye el HTML del ensayo y el juego de recursos de un perfil. Ambas mediciones pertenecen al prototipo con recursos locales.

## Verificación del panel

- El sitio y el entorno aislado de la vista previa compilaron. Pasaron 16 casos de Playwright en Chromium, Firefox y WebKit, con un proyecto adicional de Chromium a 320 px. El panel mostró los registros de los ejercicios, recompiló Thumb sin red, presentó el diagnóstico de GNU as y recuperó los borradores al volver a su ficha.
- Pasaron las 585 pruebas de código y los chequeos de tipos de la aplicación y de las pruebas.
- `npm run prepare:asm-arm -- --check` cotejó las 157 fichas con el temario. El desensamblado de referencia y las mediciones se reproducen con `npm run probe:asm-arm:browser` y `npm run probe:asm-arm:browser -- --thumb`. El panel se comprueba con `npm run test:ui:asm-arm:preview` una vez preparados ambos informes.

## Activación pública

Los ejercicios están disponibles en la vista previa con dos orígenes de loopback. Las fichas públicas conservan las recetas para el entorno del lector, incluidas las que requieren QtARMSim, Linux, varios archivos o hardware. La activación pública de los ejercicios web sigue pendiente de validación en iOS y Android físicos y de la preparación de las fuentes y avisos de licencia. [Procedencia y distribución](asm-arm-point-5.md#publicación)
