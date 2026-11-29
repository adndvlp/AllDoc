# Rust · Async

El grupo **Lenguajes → Rust → Async** añade ocho fichas sobre futuros, `async fn`, `.await`, `async move`, `Poll`, `Waker`, `Pin`, ejecutores, concurrencia cooperativa y cancelación. Rust alcanza 119 fichas en 25 grupos.

Rust nativo reprodujo los nueve ejemplos nuevos. Ocho también pasaron con WASIp1, incluido el diagnóstico `E0728`, la alternancia entre dos futuros y la liberación de un recurso al cancelar. El ejecutor didáctico usa un hilo del sistema y una variable de condición, por lo que ofrece «Ejecutar en tu entorno». La matriz del temario alcanza 115 ejemplos habilitados en el navegador. [Fuente de las fichas](../rust.md) · [Matriz WASI](../rust/wasip1-examples.json) · [Protocolo de Future](https://doc.rust-lang.org/std/future/trait.Future.html)

La prueba editorial falló primero por la ausencia del grupo y pasó con las fichas y su matriz. La suite nativa pasó 136 pruebas, incluidos los nueve casos de Async.

Pasaron las 527 pruebas de código y los controles de tipos. El build generó las ocho fichas de Async dentro del sitio estático de 5,229 páginas HTML.

Chromium aprobó 77 casos en siete tamaños, incluida la búsqueda de `E0728` y la disponibilidad de práctica según el ejemplo. La captura actualizada de Lenguajes muestra 485 conceptos en total y 119 de Rust en el celular de 320 px.

## Reproducción

```sh
npm run prepare:rust -- --check
npm run test:rust
npm run test:rust:wasi
npm run build:ui
PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:rust
```
