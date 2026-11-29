# Rust · Punto 3. Propiedad, datos y errores

El temario incorpora 30 fichas en siete grupos. Lenguajes → Rust reúne 75 fichas en 15 grupos. Las nuevas fichas usan el mismo catálogo, sidebar y buscador, con una ruta única por concepto. Los ejemplos se reproducen con `rustc` y la biblioteca estándar. [Fuente editorial](../rust.md)

## Pruebas de contenido

Las primeras dos comprobaciones fallaron porque el catálogo solo contenía las fichas del punto 2 y aún faltaban los ejemplos de move, préstamos, `Option` y `Result`. Tras generar las fichas, pasaron las comprobaciones de catálogo, rutas, sidebar, búsqueda y resultados.

Rust **1.99.1**, con edición 2024, comprobó los 36 casos nuevos.

- 30 salidas exactas. Incluyen `Some` y `None`, `Ok` y `Err`, propagación con `?`, conversiones fuera de rango y comportamiento de `Vec` y `HashMap`.
- Cuatro diagnósticos con ubicación primaria. `E0382` por uso tras un move, `E0499` por préstamos mutables simultáneos, `E0502` por escritura durante un préstamo compartido y `E0004` por un `match` incompleto. Cada caso tiene una variante corregida en la misma ficha.
- Dos fallos de ejecución intencionales. Un corte en medio de un carácter UTF-8 y una capacidad inválida que provoca `panic!`.

```sh
npm run prepare:rust -- --check
npm run test:rust
```

## Navegación

Pasaron las 516 pruebas de código y las comprobaciones de tipos. El build optimizado generó 5,184 rutas. Se cotejaron las 75 rutas de Rust del sitemap, el HTML de sus 83 ejemplos y el orden de sus 15 grupos en el catálogo.

Pasaron los 56 casos de Chromium en siete tamaños. La suite comprobó el catálogo, la búsqueda por `E0499`, los ejemplos corregidos y la lectura de `Option` y `Result`. Se revisó la captura actualizada del catálogo a 320 px. [Pruebas de Chromium](../../tests/ui/rust.spec.ts)

Con un build vigente en `.ui-build`, se puede ejecutar la suite con `PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:rust`.
