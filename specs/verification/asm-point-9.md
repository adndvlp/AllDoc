# ASM x86/x64 · Punto 9. Prueba del motor en navegador

Blink y NASM ejecutaron código x86-64 editado en WebAssembly dentro de Node en macOS arm64. La distribución del motor y el punto 10 quedan pendientes de la matriz de Chromium, Firefox y WebKit con GNU ld compilado desde la fuente fijada. La corrida comprueba también los límites de memoria lineal Wasm y archivos temporales que ya se probaron en Node. [Medir ASM en navegador](../../.github/workflows/asm-browser-probe.yml) · [SDD](../asm-sdd.md#prueba-técnica-acotada-punto-9)

## Artefactos y procedencia

Se fijaron el [playground](https://github.com/robalb/x86-64-playground/tree/9aabe1b9e39cd7369c752d984ef4e9bed1896df3) en `9aabe1b9e39cd7369c752d984ef4e9bed1896df3` y su [fork de Blink](https://github.com/robalb/blink/tree/2a8d1161bc1d921ee2d4132ef811a44c39f81867) en `2a8d1161bc1d921ee2d4132ef811a44c39f81867`. El [inventario](../../scripts/lib/asm-browser-assets.mjs) verifica el hash de blob Git de cada artefacto y registra SHA-256, tamaño y compresión antes de cargarlo.

| Artefacto | Bytes | gzip | Brotli | SHA-256 observado |
| --- | ---: | ---: | ---: | --- |
| Glue Emscripten | 202420 | 51812 | 43139 | `be4cd274277d033a9ae78bfa5c826c9ee17c7a5266d44405e5143954b4fc7757` |
| Blink Wasm | 245502 | 93698 | 79286 | `c0bcd6f2da8f2bb79dd2a6e632eb370975a34dfb6eddd1aa83a64dd4cc2ee0d7` |
| NASM ELF64 | 808912 | 264247 | 222345 | `6316a4dd20104f7cf0684574f75d2df358de767b6e4e802f03211f8078112962` |
| GNU ld ELF64 de referencia | Pendiente | Pendiente | Pendiente | Blob Git fijado en `6f60a5ac9e33bce23811d1d1074ac8f765fd90d1`. |

El playground y Blink declaran ISC. NASM declara BSD de dos cláusulas. GNU Binutils distribuye `ld` bajo GPL. La [receta de Blink](https://github.com/robalb/x86-64-playground/blob/9aabe1b9e39cd7369c752d984ef4e9bed1896df3/docs/setup.md) documenta Emscripten 3.1.64. La [receta de NASM](https://github.com/robalb/x86-64-playground/blob/9aabe1b9e39cd7369c752d984ef4e9bed1896df3/compile_musl_nasm.sh) fija `97baa411775b48963826d437ce51f796263f7246` y enlaza con musl. El binario devolvió `NASM version 3.00 compiled on Nov 5 2026`. La [receta de Binutils](https://github.com/robalb/x86-64-playground/blob/9aabe1b9e39cd7369c752d984ef4e9bed1896df3/compile_musl_binutils.sh) clona la rama de desarrollo sin fijar un commit y no registra la versión de musl. Se puede probar el blob fijado. Redistribuirlo requiere resolver la trazabilidad de la fuente correspondiente. [Licencia de NASM](https://www.nasm.us/doc/nasm01.html) · [GNU Binutils](https://www.gnu.org/software/binutils/)

La ruta de CI compila GNU ld 2.43.1 en Linux x86-64 con `musl-gcc`. Comprueba el SHA-512 del archivo fuente oficial antes de compilar y registra el SHA-256 del ELF estático y las versiones efectivas de GCC y musl. En la primera corrida de Ubuntu se generó `ld-new` para x86-64, pero la comprobación del ELF encontró un intérprete dinámico. La receta ahora aplica `-all-static` de Libtool al enlace final y comprueba que el ELF carezca de intérprete y de dependencias dinámicas. Queda por comprobar el ELF corregido y la matriz en Ubuntu. [Receta de compilación](../../scripts/lib/asm-browser-build-linker.sh) · [Manual de GNU Libtool](https://www.gnu.org/s/libtool/manual/libtool.pdf) · [Archivos de lanzamiento](https://sourceware.org/pub/binutils/releases/) · [SHA-512 utilizado por Buildroot](https://lists.busybox.net/pipermail/buildroot/2026-February/797155.html)

## Resultados observados

`npm run probe:asm:browser -- --node` se ejecutó con Node 26.0.0 en macOS arm64 y 8 GiB de RAM. NASM produjo un objeto ELF64 relocatable de 880 bytes. Para ejecutar en la prueba local, NASM generó además ELF64 de carga directa con `-f bin` y cabecera en la fuente. Esa variante permite medir CPU invitada y diagnósticos mientras el enlace con GNU ld queda por comprobar.

| Caso | Observación |
| --- | --- |
| Salida y edición | `Hola, ASM\n` y `Adios, ASM\n`, ambos con estado 0 y SHA-256 de ELF distintos. |
| Diagnóstico | NASM rechazó `mov [rax], [rbx]` en `main.asm`, línea 5. La corrección pudo ejecutarse después. |
| Estado de CPU | Después de dos instrucciones, `RAX = 0x000000000000002a`. Al sumar 1 a `AL = 0x7f` se observaron `OF = 1` y `CF = 0`. |
| Excepciones | División entre cero devolvió señal 8. El salto a una dirección sin mapa devolvió señal 11. |
| Límites de la ejecución | La prueba truncó la salida a 65521 bytes útiles y cortó el bucle en aproximadamente 3 s. El saludo volvió a funcionar después del bucle. |
| Aislamiento parcial | El invitado recibió errores al abrir `/etc/hostname` e intentar crear un socket. El Wasm fijado carece de imports de red. |
| Medición local | La inicialización con los bytes ya en memoria tomó 4,8 ms. El máximo observado de memoria lineal fue 29491200 bytes. Esta cifra cubre la memoria lineal y deja fuera el heap de JavaScript. |

En la revisión de límites, el módulo Blink declaró un máximo de 128 MiB de memoria lineal antes de instanciarse. Un intento de crecer por encima de ese valor arrojó `RangeError`. La reserva de archivos MEMFS verifica la cuota acumulada de 8 MiB antes de ampliar el almacenamiento. En una instancia de prueba se escribió a un desplazamiento de 5 MiB en un archivo y la escritura a 4 MiB en otro devolvió `ENOSPC`. La cuota registró 7106570 bytes y un rechazo. El saludo volvió a ejecutarse tras este caso. El Worker de la matriz crea una instancia nueva por ejecución para restablecer la cuota y el sistema virtual, conservando los bytes de los artefactos para las ejecuciones offline.

El intento de navegador se detuvo al resolver el dominio de descarga de `ld.elf` con `ENOTFOUND`. La comprobación independiente de Chromium se detuvo por el permiso de MachPort y el puerto local devuelve `EPERM` en la sandbox. Las mediciones de Node quedan registradas como parciales.

## Corrida automática y criterio de avance

El flujo [Medir ASM en navegador](../../.github/workflows/asm-browser-probe.yml) se inicia al subir a `main` cambios de la prueba o sus dependencias. Compila GNU ld estático, descarga los otros artefactos fijados e instala los tres navegadores. El artefacto `asm-browser-report` guarda el registro de compilación aunque falle GNU ld y añade `report.json` cuando se ejecuta la medición. En Linux x86-64 se puede reproducir preparando el enlazador con la receta de compilación y ejecutando `npm run probe:asm:browser` con Playwright y red disponibles.

La corrida edita el saludo canónico, llama a NASM, enlaza el objeto con GNU ld y ejecuta su ELF dentro de Blink. Comprueba los hashes de cada revisión, el error de NASM, las señales de CPU, el límite de salida y el bucle. Carga el Worker desde bytes ya obtenidos y repite una edición con la red bloqueada después de recrearlo. El frame se sirve desde otro hostname con una CSP que habilita Wasm y módulos Blob del experimento. Las APIs de red del Worker se deshabilitan antes de inicializarlo.

El informe recoge tres arranques fríos y calientes por motor y una comprobación adicional a 320 px, con tiempos por fase, memoria lineal y volumen de activos. El p95 frío usa rango más próximo sobre tres muestras. La red de la corrida es HTTP loopback y la transferencia es binaria sin compresión. Los tamaños gzip y Brotli se calculan sobre los archivos. Las mediciones de WebKit corresponden al motor de Playwright. [SDD y presupuestos](../asm-sdd.md#prueba-técnica-acotada-punto-9) · [Límites de archivos de Workers Static Assets](https://developers.cloudflare.com/workers/platform/limits/#static-assets)

## Evidencia TDD

- Rojo. La ejecución se detuvo al importar los módulos de inventario y motor que aún faltaban.
- Verde. Se verifican los bytes fijados, el reparto del límite de salida entre stdout y stderr, la ubicación del error de NASM y la lectura del estado de 64 bits.
- Pasaron las 548 pruebas de código, ambos chequeos de tipos y la comprobación local de la configuración del flujo de GitHub Actions.
- En la revisión posterior, las pruebas nuevas de memoria, cuota y procedencia fallaron primero al faltar sus implementaciones. Las 551 pruebas de código y ambos chequeos de tipos pasaron tras añadirlas. Pasó también la prueba con Blink de crecimiento de memoria, archivos y recuperación en Node, y `bash -n` validó la receta del enlazador.
- Una prueba local con herramientas simuladas reprodujo el rechazo del ELF dinámico. Con la corrección validó el enlace final con `-all-static`, la publicación del ejecutable estático y el rechazo de un ELF que declara `DT_NEEDED`.
