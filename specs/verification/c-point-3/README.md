# C en el navegador · Punto 3

La prueba técnica compila y enlaza el contenido actual de `main.c` en un Worker y ejecuta el programa en otro con WASI Preview 1. La matriz por HTTP aprobó en Chromium, Firefox y WebKit y permitió integrar un primer conjunto de ejemplos en el punto 5. [Corrida de GitHub Actions](https://github.com/adndvlp/AllDoc/actions/runs/46965055259) · [Punto 5](../c-point-5.md)

## Artefactos

El paquete publicado de browsercc 0.1.1 queda fijado por SHA-512. Clang informa la versión 20.1.2 y el build de origen usa LLD de la misma versión y WASI SDK 25.0. Se conserva el glue del paquete, se limita la memoria lineal de cada herramienta a 224 MiB y se empaquetan las cabeceras, CRT, libc y builtins de C. El PCH y las bibliotecas de C++ quedan fuera del paquete de prueba. Los archivos comprimidos se identifican por SHA-256 y el navegador comprueba las partes y el contenido reconstruido. [Integridad del paquete](browsercc-integrity.txt) · [Código y receta de browsercc](https://github.com/BertalanD/browsercc)

| Archivo | Bytes reconstruidos | Bytes preparados |
| --- | ---: | ---: |
| Clang | 42 553 879 | 15 053 112 |
| LLD | 23 202 571 | 8 722 985 |
| Sysroot de C | 11 598 170 | 2 026 345 |
| **Total binario** | **77 354 620** | **25 802 442** |

El archivo mayor pesa 14.36 MiB. Las partes se sirven como `application/octet-stream` y se descomprimen antes de compilar el módulo. El frame y sus Workers solicitan activos a su propio origen, con CORS cerrado y sin credenciales en la descarga de las partes. El navegador observó la CSP con `connect-src 'none'` en ambos Workers y bloqueó el acceso del frame al documento padre. [Límites de Workers Static Assets](https://developers.cloudflare.com/workers/platform/limits/#static-assets)

## Casos aprobados en Chromium

- Compilación C17 con diagnóstico estricto. La edición cambió `C: 42` a `C: 48` con la red desactivada y cero peticiones. `__STDC_VERSION__` devolvió `201710`.
- Clang informó el identificador `no_declarada` en `main.c:3:14` y volvió a compilar después de corregirlo. LLD informó el símbolo sin definición `ausente` durante el enlace.
- El programa devolvió stdout, stderr y código de salida 7 por separado. La salida larga se truncó a 65 536 bytes combinados.
- Cancelar el bucle y alcanzar el plazo de dos segundos terminó el Worker de ejecución. El compilador pudo ejecutar la siguiente edición sin red con un Worker preparado.
- Una reserva de 65 MiB falló bajo el máximo declarado de 64 MiB para el programa. WASI denegó la lectura de un archivo del sistema anfitrión. La prueba usa stdin finito vacío, argumentos fijos y ningún directorio preabierto.

El informe JSON conserva la versión de navegador, entradas de red por archivo, los tiempos por fase y la memoria lineal observada. Las medidas de red local provienen de respuestas interceptadas de Playwright, ya que la sandbox impide abrir puertos. Chromium procesó los módulos reales. El consumo total de memoria del navegador sigue sin medir en este entorno. El móvil es emulado sobre el mismo equipo.

## Mediciones locales

Chromium 159.0.8154.6, macOS ARM64 en Apple M1 con 8 GiB de RAM. Se usaron cinco contextos nuevos por tamaño. Los tiempos de recompilación suman compilación, enlace y ejecución.

| Vista | Preparación mediana / máximo | Primera ejecución mediana / máximo | Recompilación mediana / máximo |
| --- | ---: | ---: | ---: |
| Escritorio · 1280 × 800 | 707 / 879 ms | 254 / 342 ms | 75 / 131 ms |
| Celular emulado · 390 × 844 | 650 / 663 ms | 242 / 249 ms | 78 / 88 ms |

El navegador recibió aproximadamente 24.8 MiB de cuerpos de respuestas para preparar la prueba. Clang y LLD usaron 138.3 y 134.3 MiB de memoria lineal en la primera ejecución de escritorio. Los valores son por módulo e incluyen su memoria inicial. [Muestras y hashes](chromium-local.json)

## Reproducción y licencias

GitHub Actions limitó la descarga de los binarios a 50 Mbps. Las cinco muestras por configuración dieron medianas de preparación de 4.73 s en Chromium de escritorio, 4.73 s en móvil emulado, 5.17 s en Firefox y 5.03 s en WebKit. Las medianas de recompilación fueron 81, 80, 51 y 62 ms, respectivamente. El artefacto de la corrida contiene las mediciones de procesos. [Informe de CI](https://github.com/adndvlp/AllDoc/actions/runs/46965055259/artifacts/15651662241)

Ejecutar `npm run prepare:c:browser` y después `npm run probe:c:browser`. La preparación descarga el paquete fijado si falta y escribe los archivos en `tmp/c-browser-probe/`. El informe queda en `tmp/c-browser-probe/report.json`. El workflow **Medir C en navegador** ejecuta la matriz en GitHub Actions, con tráfico HTTP local a 50 Mbps y sin compilar el sitio.

La preparación conserva el aviso MIT incluido en browsercc. LLVM, Clang y LLD se distribuyen bajo Apache-2.0 con la excepción LLVM. WASI SDK y wasi-libc incluyen los avisos de sus componentes, entre ellos musl y Cloudlibc. El glue procede del build de Emscripten. Su receta usa la versión que estaba marcada como `latest` al construir, por lo que el pin reproducible de esta prueba es el binario del paquete publicado. [LLVM 20.1.2](https://github.com/llvm/llvm-project/blob/llvmorg-20.1.2/LICENSE.TXT) · [WASI SDK 25](https://github.com/WebAssembly/wasi-sdk/tree/wasi-sdk-25) · [Avisos de wasi-libc](https://github.com/WebAssembly/wasi-libc/blob/main/LICENSE) · [Emscripten](https://github.com/emscripten-core/emscripten/blob/main/LICENSE) · [Receta del contenedor](https://github.com/BertalanD/browsercc/blob/main/Dockerfile)

El host WASI reutiliza cinco módulos de `browser_wasi_shim` de la misma revisión de Weblings que usa Rust. La preparación verifica cada blob contra el pin y registra su SHA-256. Para publicar se deben incorporar los avisos de terceros y revisar la distribución de fuentes correspondiente. [Revisión de Weblings](https://github.com/AngelOnFira/weblings/tree/d0cd7a9f3af7d8249b3948ac0e19d2afc0d01633/app/public/vendor/browser_wasi_shim) · [Licencias del shim](https://github.com/bjorn3/browser_wasi_shim)
