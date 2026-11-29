# Rust · Punto 5. Compilación en navegador

La prueba usa Weblings en la revisión `d0cd7a9f3af7d8249b3948ac0e19d2afc0d01633` y los binarios `artifacts-test-7`. El binario identifica `rustc 1.96.0-dev`, Cranelift `0.130.0` y host `wasm32-wasip1`. La prueba compila un único `main.rs` en edición 2024 hacia `wasm32-wasip1`. [Código fijado de Weblings](https://github.com/AngelOnFira/weblings/tree/d0cd7a9f3af7d8249b3948ac0e19d2afc0d01633) · [Binarios publicados](https://github.com/AngelOnFira/wasm-rustc/releases/tag/artifacts-test-7) · [Destino WASIp1](https://doc.rust-lang.org/rustc/platform-support/wasm32-wasip1.html)

## Archivos y costo

| Artefacto | Bytes reconstruidos | Partes de hasta 16 MiB | SHA-256 reconstruido |
| --- | ---: | ---: | --- |
| `rustc.wasm` | 87,871,387 | 6 | `41412081eefc3e08ec5664ed0748902a7e575e1f267898dcc64d412702df7e83` |
| `sysroot-wasip1.bundle` | 71,313,335 | 5 | `6dba13d6077cb7936ed6661cd1087bc9e92dc1d8b35903ecf22881c97ac3980b` |

Son 151.8 MiB reconstruidos. Los dos archivos de origen comprimidos suman 57.8 MiB, usados al preparar la prueba. El servidor local entrega las 11 partes sin compresión y el navegador comprueba el tamaño y SHA-256 de cada parte y del archivo reconstruido. Cada parte cabe bajo el máximo de 25 MiB de Workers Static Assets y Pages. La transferencia y la memoria con el CDN y en un celular físico requieren mediciones propias. [Preparación fijada y hashes de origen](../../scripts/lib/rust-browser-assets.mjs) · [Límite de Workers Static Assets](https://developers.cloudflare.com/workers/platform/limits/) · [Límite de Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/)

Weblings declara licencia MIT. El compilador deriva de Rust y el adaptador WASI proviene de `browser_wasi_shim`, ambos con licencias MIT y Apache-2.0. Los binarios y el Worker original se preparan en `tmp/` para la medición. Antes de cualquier distribución se debe completar el inventario de avisos de los componentes del binario y del sysroot. [Licencia de Weblings](https://github.com/AngelOnFira/weblings/blob/main/LICENSE) · [Fork de Rust utilizado](https://github.com/AngelOnFira/rust/tree/riw-wasm20) · [Licencias del shim WASI](https://github.com/bjorn3/browser_wasi_shim)

## Resultado técnico

El primer programa devuelve `salida inicial`. Con la red desactivada, la edición crea un `String`, procesa un `Vec` con una función y control de flujo, y devuelve `texto editado: 7`. La compilación detecta `E0382` en la línea 1, columna 74 del programa de prueba. `panic!` llega como fallo de ejecución con su mensaje. Chromium, Firefox y WebKit completaron la prueba sin red con cero peticiones. El frame usa la CSP actual del runtime y un hostname separado del documento padre. Los tres motores confirmaron que el frame no podía leer el documento padre, en un contexto seguro con `crossOriginIsolated` desactivado. [Protocolo de la prueba](../../scripts/probe-rust-browser.mjs) · [CSP del runtime](../../src/practice/isolation/policy.ts)

El Worker de origen devolvió 1,048,608 bytes de salida y recortaba el fin de línea. La variante probada limita la captura de compilación, `stdout` y `stderr` a 1 MiB compartido antes de acumularlos, marca el recorte y preserva el salto de línea. En Chromium devolvió 1,048,495 bytes en el caso de un canal y 1,048,494 bytes en el caso mixto UTF‑8. La cancelación terminó el Worker y el temporizador detuvo el bucle tras 10,001 ms. Un Worker nuevo ejecutó el siguiente programa y devolvió `recuperado`. La prueba mide los bytes capturados. El presupuesto del mensaje serializado y la memoria de la VM pertenecen a la integración. [Captura acotada](../../scripts/lib/rust-browser-output.mjs) · [Worker original](https://github.com/AngelOnFira/weblings/blob/d0cd7a9f3af7d8249b3948ac0e19d2afc0d01633/app/public/worker.js)

## Compatibilidad

Los tiempos son mediciones individuales con un servidor local. La preparación incluye descarga, verificación, compilación del módulo WebAssembly de `rustc` y arranque del Worker. La última columna mide compilar y ejecutar el código editado.

| Motor | Pantalla | Preparación local | Recompilación y ejecución sin red |
| --- | --- | ---: | ---: |
| Chromium 159.0.8154.6 | Escritorio, 1280 × 800 | 1,569 ms | 228 ms |
| Chromium 159.0.8154.6 | Tableta emulada, 820 × 1180 | 1,152 ms | 175 ms |
| Chromium 159.0.8154.6 | Celular emulado, 390 × 844 | 698 ms | 171 ms |
| Firefox 159.0 | Escritorio, 1280 × 800 | 2,973 ms | 182 ms |
| WebKit 27.2 | Escritorio, 1280 × 800 | 1,862 ms | 267 ms |

Rubrc requiere COOP y COEP. Forge añade aislamiento `cross-origin` y Workers `blob:`. Ambas configuraciones requieren cambios en la política actual. Code-playpad documenta que, si el compilador desborda la pila del Worker, reintenta en el hilo de la página sin posibilidad de interrumpir ese intento. El playground de rustd omite los diagnósticos de préstamos y moves. [Rubrc](https://github.com/oligamiq/rubrc#features) · [Forge](https://github.com/wasm-oj/forge#browser-host) · [Límites de code-playpad](https://code-playpad.swengr.com/rust.html) · [Playground de rustd](https://github.com/DioxusLabs/rustd/blob/main/docs/playground.md)

## Reproducción

```sh
node scripts/lib/rust-browser-assets.mjs
npm run probe:rust:browser
node --test tests/rust-browser-probe.test.mjs
```

La prueba registra el manifiesto y los resultados en `tmp/rust-browser-probe/report.json`. Para esta verificación se conservaron los tres recorridos de Chromium en `report-chromium.json` antes de medir Firefox y WebKit. Ambas corridas usaron el mismo manifiesto y la misma variante del Worker. `npm run probe:rust:browser -- --upstream` reproduce la comparación con el Worker de origen. El punto 6 cubrirá la conexión con el panel, el protocolo de sesión y la selección de ejemplos aptos. [SDD de Rust](../rust-sdd.md)
