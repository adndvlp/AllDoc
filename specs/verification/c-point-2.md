# C · Punto 2. Navegación, búsqueda y colecciones

Lenguajes incluye **C → Punteros → Definición e Indirección `*`**. Las fichas conservan sus identificadores de `lenguajes/c` y usan las rutas directas de la muestra del punto 1. El catálogo parte contraído. El sidebar abre C y Punteros al entrar en una ficha de ese grupo. La búsqueda reconoce `*` y `desreferencia`, y los favoritos y recientes usan el mismo identificador del documento. [Catálogo](../../src/content/catalog.ts) · [Pruebas de navegación](../../tests/c-navigation.test.ts)

Cada ficha muestra el archivo `main.c`, los comandos para ejecutarlo en el entorno del lector y la salida esperada por canal, además del estado de salida. [Fuente editorial](../c.md)

## TDD

- Rojo. C faltaba en Lenguajes, las rutas carecían de metadata, la búsqueda de `*` priorizaba una ficha de Excel y el almacén descartaba el identificador de C al guardar un favorito.
- Verde. Pasaron las 50 pruebas de C, catálogo, SQL, Rust y colecciones de la selección, ambos chequeos de tipos y `npm run prepare:c -- --check`.
- Un build acotado de Docusaurus generó las dos rutas. Se mantuvo el sidebar completo de Lenguajes y se incluyeron las dos ubicaciones de las fichas de SQL para la regresión. El puerto local devolvió `EPERM`, así que Playwright sirvió el HTML y los recursos del build por interceptación de peticiones.
- Chromium 159.0.8154.6 aprobó 42 casos en siete tamaños. Se comprobaron el catálogo, la ruta directa y las colecciones de C, la navegación compartida de SQL y la receta de Cargo. Se actualizó la captura de Lenguajes en celular y se repitieron las comparaciones visuales con las referencias guardadas. [Pruebas del navegador](../../tests/ui/c.spec.ts)

```sh
node --test --test-concurrency=1 tests/c-navigation.test.ts tests/c-foundation.test.mjs tests/catalog.test.ts tests/sql-navigation.test.ts tests/rust-foundation.test.mjs tests/personal-library.test.ts
```
