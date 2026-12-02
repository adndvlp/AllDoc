# ASM ARM · Punto 16. Auditoría de cobertura y regresiones

El 2 de diciembre de 2026 se cotejaron los 23 grupos y las 225 fichas de ASM ARM. El inventario identifica cada ejemplo por ruta, perfil, entorno, prueba y huella SHA-256. La huella cubre los archivos fuente de cada receta o el programa exacto de la vista previa. [Inventario por ejemplo](asm-arm-coverage.tsv) · [Temario](../asm-arm.md)

| Entorno | Ejemplos | Comprobación de referencia |
| --- | ---: | --- |
| Linux ARM EABI | 159 | GNU as y QEMU ARM1176, estado y salida del proceso o diagnóstico esperado |
| Linux AArch64 | 36 | GNU as y QEMU Cortex-A53, estado, salida, ABI y resultados de extensiones |
| Cortex-M0 en CPU local | 36 | Ensamblado e inspección del objeto Thumb |
| QtARMSim | 7 | Firmware y LCD del simulador o diagnóstico de enlace |
| Stellaris LM3S6965 | 11 | ELF, tabla de vectores y pruebas de arranque |
| Raspberry Pi Zero BCM2835 | 10 | Inspección de fragmentos, imagen del proyecto y ensayo de CPU |
| Arduino Due ATSAM3X8E | 10 | Inspección de fragmentos, imagen del proyecto y MMIO modelado |
| CPU en vista previa local | 11 | Seis ejercicios A32, dos Thumb y tres A64. Cada fuente coincide con un caso aprobado en el ensayo de su CPU |

## Auditoría reproducible

- El verificador compara las rutas únicas, sitemap, HTML, enlaces y los cinco ZIP con la fuente editorial. También comprueba que el HTML público ofrezca la receta local y que el inventario de práctica preserve los perfiles existentes sin empaquetar los activos ARM de vista previa. El flujo de despliegue coteja ambos artefactos tras compilarlos y consulta la ficha NEON y el manifiesto desde sus orígenes públicos después de publicar. [Verificador](../../scripts/verify-asm-arm-publication.mjs) · [Flujo de despliegue](../../.github/workflows/deploy.yml)
- Las pruebas detectan una ruta duplicada, una ficha ausente, un fuente de vista previa ajeno al caso aprobado, un enlace roto, una acción integrada en HTML público, un activo ARM en el runtime público y la desaparición de un perfil existente. [Pruebas](../../tests/asm-arm-publication.test.mjs)
- Se reutilizó el sitio del punto 15, generado con Docusaurus 3.10.2 y Node 26.13.1 en macOS arm64. Las 225 páginas y los cinco ZIP pasaron el cotejo. Se compiló en serie el runtime estándar con los orígenes de producción y se cotejaron los activos de entrada por hash. La corrida local usó 255 activos y el frame x86, con el linker x86 reservado a la preparación obligatoria de CI. [Build del sitio](asm-arm-point-15.md) · [Build del runtime](../../scripts/build-practice-runtime.mjs)
- Se cotejaron los informes originales de Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2 contra los artefactos guardados y el código actual. Los tres tamaños por navegador conservan 30 casos A32, 28 Thumb y 21 A64, además de cancelación y recuperación. El workflow de Ubuntu repitió los tres perfiles para `b8bd344` y aprobó las 27 series. [Evidencia A64](asm-arm-point-11.md) · [Corrida de Ubuntu](https://github.com/adndvlp/AllDoc/actions/runs/46829738722)
- El ensayo GNU/QEMU del punto 15 registró 295 pruebas aprobadas. La mutación de SP en A32 provocó un SIGSEGV al pasar primero por un llamador que presupone AAPCS32. Se separó esa mutación y la de r4 para invocar primero el arnés de ABI, que restaura SP antes de volver a C. En Unicorn sobre ARM1176, el programa original produjo `12` y estado 0, y ambas mutaciones llegaron al diagnóstico con estado 2. El primer intento de `b8bd344` confirmó la corrección en GNU/QEMU. El único caso fallido fue la inspección de `printInt`, por un timeout de `arm-none-eabi-nm`. La ejecución del mismo ejemplo en QtARMSim sí pasó. [Corrida de partida](https://github.com/adndvlp/AllDoc/actions/runs/46828172784) · [Confirmación en GNU/QEMU](https://github.com/adndvlp/AllDoc/actions/runs/46829738727/attempts/1) · [Prueba corregida](../../tests/asm-arm-examples.native.mjs)
- El reintento agotó el tiempo del trabajo durante la instalación de las herramientas cruzadas. La suite completa de GNU/QEMU todavía requiere una corrida verde. [Segundo intento](https://github.com/adndvlp/AllDoc/actions/runs/46829738727/attempts/2)
- Pasaron 604 pruebas de código en serie y la prueba adicional del smoke con dos respuestas HTTP simuladas. Los dos chequeos de tipos terminaron con código 0. Apple Clang, LLD y QtARMSim aprobaron 297 comprobaciones, con una omitida que requiere Linux AArch64 y pthread. En Chromium pasaron seis casos de catálogo, navegación y NEON en 320 y 1280 px sobre el build reutilizado.

## Fuentes, distribución y alcance

- Las fichas enlazan las referencias primarias de Arm y GNU para la ISA y ABI, Linux para syscalls, QEMU para emulación y la documentación de cada placa para mapas y pines. Los ZIP contienen los fuentes y archivos de construcción de AllDoc. [Fuentes del temario](../asm-arm.md#fuentes) · [Documentación AAPCS](https://github.com/ARM-software/abi-aa/releases)
- La vista previa sigue restringida a loopback. La distribución de sus binarios requiere el paquete de fuentes correspondientes, recetas y avisos del ensamblador, el emulador, sus ports y el puente, además de pruebas en iOS y Android físicos. [Procedencia y distribución](asm-arm-point-5.md#publicación) · [Binutils 2.43.1](https://sourceware.org/pub/binutils/releases/binutils-2.43.1.tar.xz) · [Licencia de Unicorn](https://github.com/unicorn-engine/unicorn/blob/8028ec436f2d9376525352dd38ed9ed6b9f6be10/COPYING)
- Raspberry Pi Zero y Arduino Due conservan la carga y observación en placa física pendientes. Los ejemplos Linux, los proyectos con C, el arranque, los periféricos y las extensiones de G23 conservan sus entornos locales. La medición de ciclos de G23 depende del equipo físico que se quiere caracterizar. [BCM2835](asm-arm-point-13.md) · [Arduino Due](asm-arm-point-14.md) · [Extensiones](asm-arm-point-15.md) · [QEMU y contador de instrucciones](https://www.qemu.org/docs/master/devel/tcg-icount.html)
- El despliegue de `8311420` se detuvo en Hello64 de ASM x86/x64 en Firefox, antes de publicar en Cloudflare. En el bundle local, CodeMirror dejó de mostrar `mov` porque la transformación de Babel convirtió el spread de un `Set` en una concatenación que conservaba el objeto. NASM y ASM ARM ahora convierten explícitamente sus símbolos a arrays. Las pruebas con el preset de Docusaurus reproducen el fallo anterior y cubren la corrección. En Chromium, el módulo corregido mostró e insertó `mov` con el frame de ejecución simulado. La comprobación con el motor real y el smoke público quedan para la siguiente corrida de publicación. [Corrida de publicación](https://github.com/adndvlp/AllDoc/actions/runs/46831908602) · [Pruebas de compilación para navegador](../../tests/asm-browser-completion.test.mjs)
- La corrida de `0433176` mostró la sugerencia `mov` en Firefox y se detuvo al comprobar la salida de Hello64 sin red. La captura descartaba los bytes con signo que Emscripten entrega desde `HEAP8`. Se reproducía la salida `Edicin real` con los binarios fijados de NASM y Blink. Tras normalizar los bytes, la prueba local devuelve `Edición real` y código de salida 0. La prueba unitaria cubre ambos canales y su cuota compartida. El ensayo con GNU ld conserva esa misma entrada UTF-8 para la próxima corrida en navegador. [Corrida de publicación](https://github.com/adndvlp/AllDoc/actions/runs/46922823179) · [Regresión de UTF-8](../../tests/asm-browser-probe.test.mjs) · [Ensayo en navegador](../../scripts/probe-asm-browser.mjs)

```sh
npm run prepare:asm-arm -- --check
npm run verify:asm-arm:publication -- build .runtime-build
npm run verify:asm-arm:publication -- .ui-build --preview-evidence
npm run test:asm-arm
```
