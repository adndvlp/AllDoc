# ASM ARM · Punto 5. Prueba técnica de ARM1176 en navegador

**Decisión.** ARM1176 en modo A32 pasa el ensayo de escritorio con entrada editable, un Worker aislado y tres tamaños por navegador. La activación en el panel requiere la comprobación móvil y preparar la distribución de fuentes y avisos. Thumb, A64, ELF ejecutables y proyectos con libc requieren ensayos por perfil. [SDD](../asm-arm-sdd.md#54-prueba-técnica-acotada-gate-obligatorio)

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
- La primera corrida de CI construyó ambos motores. La prueba `fresh` falló en Chromium, Firefox y WebKit. Después de que un programa escribió `12` en la pila, el siguiente leyó ese valor en lugar de `0`. [Corrida de GitHub Actions](https://github.com/adndvlp/AllDoc/actions/runs/46602848633)

## Corrección del aislamiento de memoria

En el Wasm anterior, `fresh` produjo `r0=12` y leyó `12` en la pila. El caso `paddingFresh` también recuperó `0xa7a7a7a7` de una página de código reutilizada. El puente inicializa la pila, la página centinela y el espacio después del programa antes de ceder el control a la CPU. Los mismos casos devolvieron cero en la pila y en el registro con el puente corregido. [Puente de Unicorn](../../scripts/lib/asm-arm-probe/cpu.c)

Se reconstruyó GNU as 2.43.1 para `arm-none-eabi` como ELF x86-64 estático con Zig 0.15.2 y musl. Unicorn WASM se construyó desde los commits fijados con Emscripten 7.0.1 en macOS arm64. El workflow de Ubuntu repite la prueba con Emscripten 3.1.74 y publica su manifiesto y el informe. [Receta del workflow](../../scripts/lib/asm-arm-probe/build.sh) · [Workflow](../../.github/workflows/asm-arm-browser-probe.yml)

| Navegador | Versión | Series aprobadas |
| --- | --- | ---: |
| Chromium | 159.0.8154.6 | 3 |
| Firefox | 159.0 | 3 |
| WebKit | 27.2 | 3 |

Cada motor pasó en 1280×800, 390×844 y 320×568. Las series comprobaron `r0=12` y `r0=16`, los bytes del ensamblador frente a Clang, errores con línea, cancelación y recuperación sin red. La transferencia comprimida fue de 1 000 508 bytes. En esas series el arranque máximo fue de 78 ms, la ejecución más larga fue de 223 ms y la memoria lineal máxima observada fue de 88,1 MiB. Los tamaños estrechos corresponden a ventanas de navegador en macOS.

El ensayo terminó con `a32-browser-passed` y código 0. El informe local en `tmp/asm-arm-browser-probe/report.json` contiene hashes y resultados por caso. Se ejecutó con el siguiente comando desde la raíz del repositorio.

```bash
node --input-type=module -e 'import {resolve} from "node:path"; process.env.PLAYWRIGHT_BROWSERS_PATH=resolve("tmp/asm-arm-p7-tools/browsers"); await import("./scripts/probe-asm-arm-browser.mjs");'
```

## Publicación

El manifiesto de producción debe identificar los binarios por hash y enlazar las fuentes y los avisos de esa compilación. El paquete de GNU as incluye la fuente fijada de Binutils, la versión de musl y la receta que lo enlaza. El de Unicorn incluye el núcleo, el port con sus parches y el puente C que se enlaza en el Wasm. Queda por acordar la licencia de distribución de ese puente. [Licencia de Unicorn](https://github.com/unicorn-engine/unicorn/blob/8028ec436f2d9376525352dd38ed9ed6b9f6be10/COPYING) · [GNU GPLv3, sección 6](https://www.gnu.org/licenses/gpl-3.0.en.html)

El tarball de Binutils ocupa 26,9 MiB, por encima de los 25 MiB por archivo de Workers Static Assets. El manifiesto puede señalar una ubicación pública y duradera para ese archivo. [Tarball fijado](https://sourceware.org/pub/binutils/releases/binutils-2.43.1.tar.xz) · [Límites de Cloudflare](https://developers.cloudflare.com/workers/platform/limits/) · [Distribución de fuentes en otro servidor](https://www.gnu.org/licenses/gpl-faq.html#SourceAndBinaryOnDifferentSites)

El punto 7 ya tiene una vista previa local del panel. La activación pública requiere la comprobación en iOS y Android y el paquete de publicación con código fuente correspondiente y avisos. [Vista previa de A32](asm-arm-point-7.md)
