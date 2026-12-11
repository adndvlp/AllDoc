# C++ · Punto 3. Prototipo de compilación y ejecución

El prototipo compila `main.cpp` con Clang y enlaza con LLD en un Worker. Un segundo Worker ejecuta el módulo nuevo con WASI Preview 1. El fixture se prepara en dos orígenes y carga los binarios al solicitar la ejecución. Las fichas públicas conservan la acción **Ejecutar en tu entorno**. [SDD](../cpp-sdd.md#5-ejecución-y-alternativas-de-navegador)

## Toolchain y artefactos

Se fijó `browsercc@0.1.1` por SHA-512. Clang y LLD informaron la versión 20.1.2. El sysroot de WASI SDK 25 incluye libc++ y libc++abi. El programa compilado imprimió `__cplusplus=202002` y `_LIBCPP_VERSION=190105`. El driver usa `--target=wasm32-unknown-wasi`, que genera un ejecutable para WASI Preview 1, con `-std=c++20 -stdlib=libc++ -fno-exceptions` y RTTI por defecto. Se conservan los avisos de los componentes en el artefacto preparado. [Pin del paquete](c-point-3/browsercc-integrity.txt) · [Fuente y receta de browsercc](https://github.com/BertalanD/browsercc) · [WASI SDK 25](https://github.com/WebAssembly/wasi-sdk/tree/wasi-sdk-25) · [libc++ 19.1.5](https://github.com/llvm/llvm-project/tree/llvmorg-19.1.5/libcxx)

| Recurso | Bytes después de descomprimir | Bytes estáticos | SHA-256 de la parte |
| --- | ---: | ---: | --- |
| Clang | 42 553 879 | 15 053 112 | `0005666d9d0b7b2e0f46171515368273eafeb1a50dccc717cf1214f02f88a5ab` |
| LLD | 23 202 571 | 8 722 985 | `fcf9cf38745d5ffac84a3b30b17532548fe301db660f9a27e83954a90da60b9d` |
| Sysroot C/C++ | 27 485 395 | 5 621 537 | `8f7838cffbc33e69b48b2e42d58ca9c191afc5f951cf63941d13956e652fa53d` |
| **Total binario** | **93 241 845** | **29 397 634** | |

Los binarios comprimidos suman **28.04 MiB**. El mayor archivo pesa **14.36 MiB**, por debajo del máximo de **25 MiB** de Cloudflare Workers Static Assets. El manifiesto registra tamaño y SHA-256 antes y después de la compresión. La verificación de navegador registra el tamaño transferido además del tamaño de cada parte. [Límites de archivos estáticos](https://developers.cloudflare.com/workers/platform/limits/#static-assets)

El paquete aporta el glue de Emscripten y el aviso MIT. Los avisos de LLVM, Emscripten, WASI SDK y wasi-libc se reutilizan del inventario de C. El host conserva cinco módulos del shim de Weblings fijados por blob en la revisión `d0cd7a9f3af7d8249b3948ac0e19d2afc0d01633`. La versión exacta de Emscripten y la reproducción desde fuentes del paquete quedan pendientes de confirmar. [Avisos de componentes](../c/browser-licenses.txt) · [Revisión del shim](https://github.com/AngelOnFira/weblings/tree/d0cd7a9f3af7d8249b3948ac0e19d2afc0d01633/app/public/vendor/browser_wasi_shim)

## Evidencia local

- **Rojo.** El contrato rechazaba `main.cpp` y el Worker real de Clang informó `'iostream' file not found` antes de reconocer el directorio de cabeceras de libc++.
- **Verde.** Los Workers de Node compilaron el ejemplo con `iostream` y `vector`. Dos revisiones imprimieron `5\n` y `10\n` con SHA-256 distintos del ejecutable. La versión con descargas bloqueadas imprimió `13\n` y produjo otro módulo nuevo.
- Cambiar la expresión a `desconocido` produjo el diagnóstico de Clang en `main.cpp:3:52`. Declarar `falta()` sin definición produjo el error de símbolo indefinido en LLD. Las dos correcciones volvieron a ejecutarse.
- La entrada `2 4\n` imprimió `6\n`. El programa detectó EOF y conservó argumentos UTF-8 en stderr, con estado 7. Una trampa produjo `unreachable` y estado nulo.
- El bucle agotó su plazo de ejecución de dos segundos. La compilación larga y el bucle se pudieron cancelar y la siguiente ejecución terminó correctamente. El máximo observado de salida truncada fue 65 536 bytes. Un programa con memoria máxima de 64 MiB rechazó una reserva de 65 MiB. Tanto el compilador como el programa quedaron sin acceso a un archivo del anfitrión. El anfitrión WASI rechazó un módulo con una importación ajena al perfil.
- Siete pruebas dirigidas de código y HTTP pasaron. Un programa C17 de dos archivos volvió a compilar, enlazar e imprimir `42\n` con la infraestructura compartida.

Node 26.13.1 en macOS 27.0.1, Apple M1, 8 GiB. Las muestras de preparación leyeron archivos locales. La recompilación midió desde la orden de ejecución hasta el retorno del resultado.

| Operación | Muestras | p50 | p95 |
| --- | ---: | ---: | ---: |
| Preparación de una instancia | 5 | 478 ms | 676 ms |
| Compilación, enlace y ejecución de `vector` | 10 | 1057 ms | 1958 ms |

El ejemplo usó 138.31 MiB de memoria lineal de Clang, 134.25 MiB de LLD y 128 KiB de memoria del programa. Los límites lineales son 224 MiB por herramienta y 64 MiB por programa. El pico RSS del proceso Node con sus Workers fue aproximadamente 1.27 GiB. El consumo y los tiempos de navegadores se miden por separado.

## Reproducción y estado

```sh
npm run prepare:cpp:browser
npm run probe:cpp:browser -- --node
npm run probe:cpp:browser
```

La preparación deja la página y el runtime en `tmp/cpp-browser-probe/app` y `tmp/cpp-browser-probe/dist`. El workflow **Medir C++ en navegador** usa esos archivos por HTTP con dos hosts. Mide cinco cargas frías, cinco reutilizaciones de caché y diez recompilaciones por configuración. Prueba Chromium, Firefox y WebKit de escritorio y Chromium móvil emulado. Los informes se guardan en `tmp/cpp-browser-probe/report-node.json` y `tmp/cpp-browser-probe/report.json`. [Prueba automatizada](../../.github/workflows/cpp-browser-probe.yml)

La prueba de staging usa los dos orígenes HTTPS que se pasan a `npm run prepare:cpp:browser -- ORIGEN_APP ORIGEN_RUNTIME`. Se sirven en esos orígenes los respectivos directorios generados con sus archivos `_headers`. La comprobación contra el sitio estático publicado se hace con `npm run probe:cpp:browser -- --stage ORIGEN_APP ORIGEN_RUNTIME`. El fixture limita el iframe al origen de la página, permite la descarga desde el origen del runtime y aplica `connect-src 'none'` a ambos Workers. [Cabeceras para recursos estáticos](https://developers.cloudflare.com/workers/static-assets/headers/)

**Estado de la puerta del punto 5.** La corrida sobre `061cec1` aprobó Chromium, Firefox y WebKit de escritorio y Chromium móvil emulado. La comprobación de las cabeceras en Cloudflare staging, Safari real y los dispositivos físicos siguen pendientes. El primer panel se integra como vista previa. [Corrida de GitHub Actions](https://github.com/adndvlp/AllDoc/actions/runs/47295869757) · [Informe de la matriz](https://github.com/adndvlp/AllDoc/actions/runs/47295869757/artifacts/15821493831) · [Punto 5](cpp-point-5.md)
