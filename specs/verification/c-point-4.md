# C · Punto 4. Fundamentos de C17

El bloque A añade 68 fichas a Lenguajes. Los seis grupos siguen el orden del SDD. Con las dos fichas de Punteros, C suma 70 fichas y 72 recetas locales. [Temario](../c-sdd.md#2-temario-y-dependencias) · [Fuente editorial](../c.md)

| Grupo | Fichas |
| --- | ---: |
| Introducción | 9 |
| Tipos de datos | 16 |
| Variables y constantes | 12 |
| Operadores y expresiones | 13 |
| Salida estándar | 8 |
| Control de flujo | 10 |

Las recetas de Identificadores y de `const` muestran errores de compilación intencionales con archivo, línea y fragmento verificables. Las recetas con ejecución publican stdout, stderr y código de salida. La acción de las fichas es **Ejecutar en tu entorno**.

## Verificación

- Rojo. Las pruebas encontraron solo Punteros, rutas y términos ausentes, y rechazo del resultado de tipo diagnóstico.
- Verde. Pasaron 65 pruebas dirigidas de C, catálogo, búsqueda, colecciones, SQL y Rust. Apple Clang 21.0.0 y GCC 15.2.0 comprobaron las 72 recetas en modo C17 estricto. Para los errores se verificaron el estado de compilación, la ubicación y el fragmento estable del diagnóstico.
- El buscador distingue `?:` y `!=`, reconoce `sizeof`, `%d`, `switch` y `for`, y devuelve tanto multiplicación como indirección para `*`. [Pruebas](../../tests/c-navigation.test.ts)
- Pasaron los chequeos de tipos de la aplicación y las pruebas. El generador coincide con las fichas publicadas. Un build acotado de Docusaurus incluyó Lenguajes y las dos ubicaciones de SQL y produjo las 70 rutas de C.
- Pasaron 19 casos de Chromium. En celular y laptop se comprobaron C y las regresiones de navegación de SQL y Rust. El diagnóstico de C pasó en los siete tamaños. Playwright sirvió por interceptación el HTML y los recursos del mismo build. [Pruebas del navegador](../../tests/ui/c.spec.ts)

```sh
npm run prepare:c -- --check
CC=gcc-15 node --test --test-concurrency=1 tests/c-foundation.test.mjs tests/c-navigation.test.ts tests/catalog.test.ts tests/sql-navigation.test.ts tests/rust-foundation.test.mjs tests/personal-library.test.ts tests/search-store.test.ts tests/search.test.ts
```
