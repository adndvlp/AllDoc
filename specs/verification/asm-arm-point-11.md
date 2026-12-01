# ASM ARM · Punto 11. A64 en el navegador

La vista previa local añade tres ejercicios ARMv8‑A con el modelo Cortex‑A53 de Unicorn. GNU as 2.43.1 ensambla el archivo completo en cada ejecución. El resultado muestra X0, X19, SP, LR, PC y NZCV en decimal sin signo, decimal con signo y hexadecimal. Los registros pasan del Worker como cadenas decimales y el panel los interpreta con `BigInt`.

| Ficha | Comprobación |
| --- | --- |
| AArch64 | X0 vale 12. Al cambiar el inmediato de 5 a 9, vale 16 |
| Registros de A64 | X0 conserva el entero `9007199254741005`. Escribir W19 deja X19 en `5`. Con MOVK, X19 conserva los bits altos |
| Pila en A64 | STP y LDP restauran X19 a `0x123400000000004d`, SP a `0x0000000000031000` y LR a `0x0000000000020000` |

Estos ejercicios comparten su fuente con las pruebas del motor. Una ejecución adicional de `mov x0, #-1` muestra `18446744073709551615`, `-1` y `0xffffffffffffffff`. CodeMirror ofrece sugerencias de mnemónicos, registros X/W y símbolos locales para A64. [Fuentes de los ejercicios](../../src/practice/adapters/asm-arm/programs.ts) · [Pruebas del motor](../../scripts/lib/asm-arm-probe/fixtures.mjs)

## TDD y verificación

- En rojo, el cargador rechazó el perfil A64 y el panel no pudo representar su respuesta. Las pruebas en verde exigen ELF64 AArch64, rechazan un offset que perdería precisión al convertirse a `Number` y verifican el signo y los 64 bits exactos. El gate rechaza informes con registros redondeados o SP incorrecto.
- El 1 de diciembre de 2026, en macOS arm64 con Node 26.13.1, se compararon los bytes y SHA‑256 de `.text` con Apple Clang 21.0.0 y se registró el desensamblado con `llvm-objdump`. El cargador exige un objeto ELF64 reubicable de AArch64 en orden little-endian, código autocontenido y una entrada ejecutable. Un objeto con reubicaciones pendientes se rechaza antes de iniciar la CPU. [AAELF64](https://github.com/ARM-software/abi-aa/blob/main/aaelf64/aaelf64.rst) · [Opciones AArch64 de GNU as](https://sourceware.org/binutils/docs-2.43/as/AArch64-Options.html)
- Pasaron 21 casos A64 por serie y la recuperación tras cancelación en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. Cada navegador ejecutó tres tamaños de viewport de 1280, 390 y 320 px. Se comprobó edición sin red, diagnóstico con línea, NZCV, extensión de signo, pila limpia, detección de accesos fuera del mapa, protección de escritura, rechazo de `svc` y el límite de 100 000 instrucciones. Con el cargador compartido pasaron también las nueve series A32 de 30 casos y las nueve series Thumb de 28.
- El ensayo A64 sumó 3.67 MiB de archivos brutos y 1.19 MiB comprimidos con gzip. En loopback la descarga duró como máximo 42 ms, la preparación del Worker 101 ms y una ejecución 347 ms. El máximo observado de memoria lineal de WebAssembly sumada para el ensamblador y la CPU fue 109.63 MiB.
- Pasaron las 593 pruebas de código, ambos chequeos de tipos y el cotejo de las 186 fichas. Se compilaron el sitio y el runtime de la vista previa. Los tres ejercicios están en el HTML generado y se cotejaron tamaño y SHA‑256 de los nueve archivos de cada manifiesto.
- Pasaron las 36 pruebas del panel en Chromium, Firefox y WebKit, con un proyecto adicional de Chromium a 320 px. Los ocho casos nuevos verificaron carga diferida, precisión, ejecución del código editado sin red, diagnóstico con línea, restauración de la pila y borradores separados. En la primera corrida, dos casos se detuvieron al guardar la traza por falta de espacio. La repetición usó el mismo build con `--trace off` y terminó con código 0.

Para repetir los ensayos, el script de construcción en Linux x86-64 acepta `--a64` y genera los binarios y su manifiesto. La medición local usó Zig 0.15.2 para construir el ejecutable estático de GNU as y Emscripten 7.0.1-git para enlazar Unicorn. El workflow fija su propia versión de Emscripten y adjunta informes y procedencia. Su primera corrida en Linux queda pendiente. [Construcción](../../scripts/lib/asm-arm-probe/build.sh) · [Workflow](../../.github/workflows/asm-arm-browser-probe.yml)

```sh
npm run probe:asm-arm:browser
npm run probe:asm-arm:browser -- --thumb
npm run probe:asm-arm:browser -- --a64
npm run test:ui:asm-arm:preview -- --a64
```

La vista previa A64 requiere loopback, la activación de ARM y el indicador A64. Sirve su propio manifiesto y conserva los borradores A32, Thumb y A64 por contexto. Las recetas Linux AArch64 y ASM+C siguen disponibles para ejecutar en el entorno indicado en sus fichas. La publicación del editor ARM requiere validación en iOS y Android físicos y completar la revisión de distribución. [Procedencia y distribución](asm-arm-point-5.md#publicación)
