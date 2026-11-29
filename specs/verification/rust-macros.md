# Rust · Macros

El grupo **Lenguajes → Rust → Macros** añade ocho fichas sobre expansión, `macro_rules!`, fragmentos, repeticiones, higiene, visibilidad y `$crate`. Rust alcanza 127 fichas en 26 grupos.

Rust nativo reprodujo los nueve ejemplos nuevos. Ocho también pasaron con WASIp1, incluidos `E0425` al intentar leer una variable introducida por una macro y `E0308` por el tipo que deja una expansión. La matriz del temario alcanza 123 ejemplos habilitados para el navegador. [Fuente de las fichas](../rust.md) · [Matriz WASI](../rust/wasip1-examples.json) · [Macros declarativas en The Rust Reference](https://doc.rust-lang.org/reference/macros-by-example.html)

El proyecto procedural incluye un binario y un crate `proc-macro` local. Verifica una invocación con `!`, un `derive` y un atributo con cuatro archivos y `cargo run --quiet --offline`. La ficha ofrece esos archivos y los comandos para el entorno propio. [Macros procedimentales en The Rust Reference](https://doc.rust-lang.org/reference/procedural-macros.html)

La prueba editorial falló primero por la ausencia del grupo y pasó con las fichas y la matriz. La suite nativa aprobó 145 pruebas, incluidos los nueve casos de Macros.

Pasaron las 528 pruebas de código y los controles de tipos. El build incluyó las ocho fichas de Macros en las 5,237 páginas HTML generadas.

Chromium aprobó 84 casos en siete tamaños, incluida la búsqueda de `E0308`, la posibilidad de probar el diagnóstico en el navegador y el acceso a los cuatro archivos y al comando Cargo del proyecto procedural.

## Reproducción

```sh
npm run prepare:rust -- --check
npm run test:rust
npm run test:rust:wasi
npm run build:ui
PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:rust
```
