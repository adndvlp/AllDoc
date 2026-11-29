# Rust · Concurrencia

El grupo **Lenguajes → Rust → Concurrencia** añade ocho fichas sobre hilos, `join`, `thread::scope`, canales, `Arc` y `Mutex`, `Send` y `Sync`, atómicos e interbloqueos. Rust reúne 111 fichas en 24 grupos. La nueva sección empieza contraída, y cada ficha se puede abrir desde el catálogo, el menú y la búsqueda.

Rust nativo reprodujo los 12 ejemplos nuevos. El verificador WASI confirmó cinco de ellos. La transferencia por un canal desde el mismo hilo, la comprobación de bounds y el incremento atómico producen su salida en el panel. Los ejemplos de capturas y `Rc` muestran los diagnósticos `E0373` y `E0277` durante la compilación. Los siete programas que crean hilos conservan los comandos de ejecución local, porque el destino WASIp1 del editor carece de creación de hilos. [Fuente de las fichas](../rust.md) · [Matriz WASI](../rust/wasip1-examples.json) · [Biblioteca estándar en WASIp1](https://doc.rust-lang.org/rustc/platform-support/wasm32-wasip1.html)

La prueba de disponibilidad falló inicialmente por la ausencia del grupo. Pasó con las fichas y la matriz generadas. Después pasaron las 526 pruebas de código y los controles de tipos. El build generó 5,221 páginas HTML. Playwright aprobó 70 casos en siete tamaños de Chromium. La captura que cambió muestra 477 conceptos en Lenguajes y 111 en Rust en el celular de 320 px.

## Reproducción

```sh
npm run prepare:rust -- --check
npm run test:rust
npm run test:rust:wasi
npm run build:ui
PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:rust
```
