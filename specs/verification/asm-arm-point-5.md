# ASM ARM · Punto 5. Prueba técnica de ARM1176 en navegador

**Decisión.** A32 conserva la práctica local hasta obtener evidencia de ejecución en navegador. El ensayo tiene una página aislada con texto editable, un Worker y un informe propio. Se empezó por ARM1176 en modo A32. Thumb, A64, ELF ejecutables y proyectos con libc requieren ensayos por perfil. [SDD](../asm-arm-sdd.md#54-prueba-técnica-acotada-gate-obligatorio)

## Candidatos y procedencia

| Candidato | Resultado de la evaluación |
| --- | --- |
| WasmMC y LLVM MC | El proyecto documenta el ensamblado de A32, Thumb y A64 con selección de CPU. La descarga del binario falló por DNS en el entorno local. |
| GNU as en Blink | El ensayo usa GNU Binutils 2.43.1 para `arm-none-eabi`. La receta comprueba el SHA-512 del tarball oficial y exige un ELF x86-64 estático. Blink ejecuta el ensamblador con la VFS y las cuotas de AllDoc. |
| Unicorn compilado a Wasm | Se fija el port Unicorn.js en `fdfcc4fd5e7d4ceeebe6b4d65b19eea4aa655e5d` con su submódulo de Unicorn. El puente C selecciona ARM1176 y lee el modelo de vuelta mediante la API del núcleo. La versión npm de ese tag carece del método de control de CPU. |

GNU Binutils distribuye su código bajo GPL y conserva avisos por componente. Unicorn.js declara GPL-2.0 y reutiliza código de Unicorn y QEMU. El ensayo genera binarios temporales desde el código fuente fijado y registra versiones de compiladores, musl, Emscripten y hashes. CI guarda el informe y el manifiesto de procedencia. Una distribución pública requiere revisar los avisos y proporcionar el código fuente correspondiente. [WasmMC](https://github.com/WasmMC/wasmmc.github.io) · [Fuentes de Binutils](https://sourceware.org/pub/binutils/releases/) · [Port fijado de Unicorn.js](https://github.com/AlexAltea/unicorn.js/tree/fdfcc4fd5e7d4ceeebe6b4d65b19eea4aa655e5d) · [API de Unicorn](https://github.com/unicorn-engine/unicorn/blob/8028ec436f2d9376525352dd38ed9ed6b9f6be10/include/unicorn/unicorn.h)

## Contrato del ensayo

- GNU as ensambla el texto completo en cada solicitud. El cargador exige un `.text` A32 de un objeto ELF32 ARM little-endian. Rechaza reubicaciones, código Thumb y secciones cargables adicionales. El puente carga el código como RX, la pila como RW y usa un retorno centinela en LR. La CPU crea un contexto nuevo por ejecución.
- El recorrido compara bytes con el ensamblador nativo. Comprueba los resultados 12 y 16, NZCV para acarreo y desbordamiento, escritura y limpieza de pila, acceso fuera de región, protección contra escritura en el código y el límite de 100 000 instrucciones. También verifica diagnósticos con línea, cancelación y recuperación offline con un Worker nuevo.
- Las cotas configuradas son 64 KiB de fuente, 72 KiB de memoria invitada y 128 MiB de memoria lineal combinada. El ensayo comprueba presupuestos de 15 MiB comprimidos, 5 s de arranque y 2 s por ejecución. El informe registra transferencia, tiempos, memoria lineal y casos por navegador. La memoria lineal excluye el heap de JavaScript.

## Resultados

- La suite del cargador pasó al incorporar el lector ELF. Un objeto Thumb real se aceptaba al validar solo formato y tamaño. La prueba pasó tras comprobar los símbolos de mapeo. También se verificó el rechazo de secciones extra, formatos y reubicaciones.
- `npm run probe:asm-arm:browser -- --native` pasó 11 casos con Apple Clang 21.0.0 en macOS arm64. La suma original generó `0700a0e3050080e21eff2fe1` y la edición `0700a0e3090080e21eff2fe1`. Clang señaló `r16` y `udiv` en la línea 4. El informe local se guarda en `tmp/asm-arm-browser-probe/native.json`. Estos resultados acreditan el ensamblado nativo.
- Pasaron 577 pruebas de código, ambos chequeos de tipos y el cotejo de los catálogos de ARM y x86/x64. La regresión de NASM y Blink en Node volvió a producir las salidas de Hello64 antes y después de editar.
- La prueba web se detuvo porque faltan los binarios construidos. El entorno local devolvió un error de DNS al descargar los recursos y `EPERM` al abrir el puerto. Quedan pendientes las mediciones y la ejecución real en Chromium, Firefox y WebKit. El workflow construye los motores y corre las series al recibir los cambios en `main`, incluidos tamaños estrechos emulados. La prueba en dispositivos físicos queda pendiente. [Workflow de ARM](../../.github/workflows/asm-arm-browser-probe.yml)
