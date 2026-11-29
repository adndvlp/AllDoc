# Rust · Unsafe y FFI

El grupo **Lenguajes → Rust → Unsafe y FFI** añade ocho fichas sobre punteros crudos, contratos de funciones `unsafe`, envolturas seguras, ABI C, `repr(C)`, `CString` y enlace con C. Rust alcanza 135 fichas en los 27 grupos previstos.

Rust nativo reprodujo los nueve ejemplos nuevos. Ocho también pasaron con WASIp1, incluido `E0133` al llamar a una `unsafe fn` fuera del bloque requerido. La matriz del temario reúne 131 ejemplos habilitados en el navegador. [Fuente de las fichas](../rust.md) · [Matriz WASI](../rust/wasip1-examples.json) · [Unsafe Rust](https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html)

El proyecto Cargo llama a una función C con un `Lote` por valor y un puntero a una cadena terminada en cero. Los cuatro archivos incluyen `c/inventario.c`. La biblioteca se compila y archiva con `cc` y `ar`, se enlaza de forma estática y devuelve `Unidades de CAJA-04: 24` en macOS. La ficha ofrece los comandos para el entorno propio. [Bloques externos y ABI](https://doc.rust-lang.org/reference/items/external-blocks.html) · [Scripts de compilación de Cargo](https://doc.rust-lang.org/cargo/reference/build-scripts.html)

La prueba editorial falló primero por la ausencia del grupo y pasó con las fichas y la matriz. La suite nativa aprobó 154 pruebas, incluidos los nueve casos nuevos.

Pasaron las 529 pruebas de código y los controles de tipos. El build incluyó las ocho fichas nuevas en las 5,245 páginas HTML generadas.

Chromium aprobó 91 casos en siete tamaños. Se verificaron la búsqueda de `E0133`, la acción de práctica y el acceso a los cuatro archivos y comandos del proyecto FFI. La captura actualizada de Lenguajes muestra 501 conceptos en total y 135 de Rust en el celular de 320 px.

## Reproducción

```sh
npm run prepare:rust -- --check
npm run test:rust
npm run test:rust:wasi
npm run build:ui
PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:rust
```
