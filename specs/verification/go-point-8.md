# Go · Punto 8. Compilación local en navegador

12 de diciembre de 2026. Base `856e35a`. [SDD de Go](../go-sdd.md#prueba-técnica-de-viabilidad-punto-8)

El candidato usa las herramientas oficiales de Go 1.27.4 del tag `go1.27.4`. El verificador de fuente, `cmd/compile` y `cmd/link` se construyen para `wasip1/wasm`. El navegador toma un `main.go` editable, genera un objeto nuevo, lo enlaza e instancia el binario WASI para obtener su salida y código de terminación. El servidor entrega únicamente archivos estáticos. [Go y WASI](https://go.dev/blog/wasi) · [Versión de la distribución comprobada](go-point-1.md#fuentes-y-versión)

Los paquetes directos disponibles son `bytes`, `errors`, `fmt`, `math`, `slices`, `sort`, `strconv`, `strings`, `unicode` y `unicode/utf8`. El manifiesto registra los archivos exportados de sus dependencias transitivas, el tamaño y SHA-256 de cada archivo y la revisión del shim WASI de Weblings. La licencia de Go acompaña los binarios y la del shim acompaña sus módulos. [Preparación](../../scripts/lib/go-browser-assets.mjs) · [Licencia de Go](https://go.dev/LICENSE) · [Licencia del shim](https://github.com/bjorn3/browser_wasi_shim/blob/main/LICENSE-MIT)

## Comprobaciones

- En rojo, las dos pruebas de límites fallaron al faltar el contrato de Go. En verde comprobaron el máximo de memoria de un módulo real y el límite compartido de salida con UTF-8. [Pruebas de código](../../tests/go-browser-probe.test.mjs)
- Pasaron 21 pruebas de Go, incluidos el inventario y la navegación. Después de mostrar el resultado y el diagnóstico en la página de prueba, se repitió una muestra funcional en los cinco perfiles con esos textos visibles.
- La prueba del navegador parte de `2+3` y obtiene `5`. Edita a `2+7` y obtiene `9`. Comprueba `undefined: noExiste` en `main.go:3:27`, corrige el código y luego compila `2+8` sin red para obtener `10`. Compara cinco salidas y cuatro diagnósticos con Go nativo fijado. Una parte con SHA-256 incorrecto provoca un error recuperable en Chromium. [Prueba del navegador](../../scripts/probe-go-browser.mjs)
- El origen de práctica usa un iframe de origen separado y un Worker por etapa. El programa recibe únicamente stdin vacío y los descriptores de salida. El compilador y enlazador reciben archivos en memoria, bibliotecas de solo lectura y un archivo de salida de hasta 16 MiB. El Worker tiene `connect-src 'none'`. La prueba comprueba que el frame carece de acceso al DOM, a la cookie y al almacenamiento del sitio, y que el mensaje de un frame externo se ignora. La política de imports WASI y el verificador de fuente bloquean red, archivos del host y puente JavaScript. [Host WASI](../../scripts/lib/go-browser-wasi.mjs) · [Perfil de fuente](../../scripts/lib/go-browser-check.go)
- El fuente y la salida combinada tienen 64 KiB de presupuesto cada uno. La prueba fuerza truncamiento con caracteres multibyte, un panic, un agotamiento de memoria y un bucle infinito. Comprueba la cancelación, conserva el texto y vuelve a ejecutar otro programa. El máximo lineal es 32 MiB para el verificador y el invitado y 128 MiB para el compilador y el enlazador. Los plazos para compilar y enlazar juntos y para ejecutar son 10 s y 3 s respectivamente. [Límites](../../scripts/lib/go-browser-contract.mjs) · [Supervisión](../../scripts/lib/go-browser-frame.mjs)

## Recursos

| Recurso | Bytes reconstruidos | Bytes transferidos |
| --- | ---: | ---: |
| Verificador | 3 344 088 | 941 067 |
| Compilador | 52 519 096 | 10 484 511 |
| Enlazador | 12 276 133 | 3 254 567 |
| Archivos de biblioteca e `importcfg` | 23 172 150 | 5 145 458 |
| **Total** | **91 311 467** | **19 825 603** |

El archivo transferido mayor ocupa 10 MiB. El generador admite fragmentos de hasta 16 MiB y el navegador verifica cada fragmento y el recurso reconstruido. La comprobación de 25 MiB aplica a los archivos que se servirían, incluidos los módulos JavaScript. La cifra transferida de la tabla corresponde a los cuatro recursos binarios y excluye el HTML, el manifiesto y el arranque JavaScript. [Límite de Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/platform/limits/#static-assets)

## Medición local

Cinco contextos nuevos por perfil en macOS 27.0.1, ARM64 y 8 GiB de RAM. El servidor limita la transferencia binaria a 50 Mbps por conexión. La preparación mide la descarga, validación, descompresión y compilación de los módulos de herramientas. La revisión caliente mide desde editar el texto hasta recibir la salida, con esos módulos ya listos. Cada par de tiempos expresa mediana y p95 en milisegundos.

| Perfil | Versión | Preparación | Revisión caliente | Cancelación |
| --- | --- | ---: | ---: | ---: |
| Chromium de escritorio | 159.0.8154.6 | 3560 / 3574 | 332 / 351 | 3,7 |
| Chromium, tableta emulada | 159.0.8154.6 | 3548 / 3568 | 330 / 355 | 6,2 |
| Chromium, celular emulado | 159.0.8154.6 | 3544 / 3559 | 328 / 345 | 4,4 |
| Firefox de escritorio | 159.0 | 4145 / 4185 | 306 / 344 | 6,6 |
| WebKit de escritorio | 27.2 | 3587 / 3621 | 269 / 286 | 4,0 |

El tiempo de cada etapa se mide dentro de su Worker. Las cifras se muestran como mediana y p95 en milisegundos.

| Perfil | Compilar en frío | Enlazar en frío | Ejecutar en frío | Compilar en caliente | Enlazar en caliente | Ejecutar en caliente |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Chromium de escritorio | 324 / 354 | 279 / 314 | 11 / 12 | 63 / 68 | 152 / 163 | 11 / 12 |
| Chromium, tableta emulada | 337 / 378 | 267 / 296 | 11 / 11 | 60 / 67 | 149 / 170 | 11 / 12 |
| Chromium, celular emulado | 310 / 331 | 261 / 263 | 11 / 11 | 55 / 60 | 157 / 168 | 11 / 11 |
| Firefox de escritorio | 42 / 46 | 167 / 219 | 1 / 2 | 33 / 39 | 136 / 155 | 1 / 2 |
| WebKit de escritorio | 115 / 135 | 217 / 238 | 7 / 8 | 49 / 51 | 140 / 153 | 6 / 8 |

La memoria lineal observada en el ejemplo simple llegó a 27,75 MiB al compilar y 67,5 MiB al enlazar. La ejecución normal usó 2,81 MiB y el ejemplo de asignaciones falló con 31,5 MiB. El límite lineal deja fuera el código compilado del motor, el heap de JavaScript, sus copias de archivos y el consumo total de la pestaña.

## Decisión

Se selecciona el compilador oficial con WASI como candidato para el punto 9. Cumplió los plazos del SDD, ejecutó ediciones sin solicitudes HTTP y se recuperó después de cancelación, timeout y agotamiento de memoria en los cinco perfiles medidos. La matriz se ejecutó en Playwright. Queda por medir el consumo total, Edge y Safari con sus aplicaciones de escritorio, y el comportamiento en iOS y Android físicos antes de decidir la cobertura pública.

## Repetición

```sh
npm run prepare:go:browser
npm run probe:go:browser
```

Ambos comandos admiten `ALLDOC_GO_BIN` para indicar la ruta al Go 1.27.4. La prueba guarda el informe en `tmp/go-browser-probe/report.json` y el manifiesto en `tmp/go-browser-probe/dist/manifest.json`. El workflow recoge los dos archivos y se activa con cambios en el prototipo. [Medir Go en navegador](../../.github/workflows/go-browser-probe.yml)
