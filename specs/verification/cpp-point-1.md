# C++ · Punto 1. Inventario, contrato y primeras fichas

Validación local del 3 de diciembre de 2026 sobre `ec4b377` en macOS arm64. El inventario A1–A9 y el orden de publicación se toman de las secciones 1 y 2 del SDD aportado. La prueba comprueba 30 grupos, 301 claves de ficha, Definición al inicio de cada grupo y dependencias anteriores a cada grupo. B1 contiene 66 fichas previstas, B2 tiene 103, B3 tiene 90, B4 tiene 35 y B5 tiene 7. [Inventario y árbol](../cpp-sdd.md#2-temario-y-dependencias)

La fuente publicable es `specs/cpp.md`. El generador común produce dos fichas de Funciones, su metadata y sus términos de búsqueda. «Referencias `T&`» usa `lenguajes/cpp/funciones/referencias` y la receta tiene la clave `cpp/funciones/referencias/modificar-valor`. Las entradas cortas `/apuntes/lenguajes/cpp` y `/apuntes/lenguajes/cpp/funciones` abren `/apuntes/lenguajes/cpp/funciones/definicion`. El título de cada ficha puede evolucionar con la misma clave. Las recetas de este punto usan C++20 en terminal. [Fuente de fichas](../cpp.md) · [Identidad, rutas y favoritos](../../tests/cpp-navigation.test.ts) · [WG21 N4860](https://isocpp.org/files/papers/N4860.pdf)

El contrato reutiliza las reglas de C con bloques `cpp`, archivo `main.cpp`, perfil `cpp20-hosted` y una clave por receta en el campo `Clave`. Cada ejemplo declara objetivo, requisitos, comando y resultado estructurado. [Parser de C++](../../scripts/lib/cpp-notes.mjs) · [Generador](../../scripts/prepare-cpp-notes.mjs)

## Evidencia TDD

- Rojo. El catálogo carecía de C++ y buscar `T&` devolvía primero la ficha ASM «AT&T». Con el parser anterior, la receta de la muestra falló con `Receta de C incompleta`. Las pruebas de navegación conservan sus aserciones tras registrar la nueva herramienta.
- Verde. Pasaron 24 pruebas dirigidas de C++, catálogo, navegación de C, IDs de recetas y publicación. El generador cotejó las dos fichas de C++ y las 261 de C. El parser rechazó una Definición incorrecta, fichas y recetas duplicadas, archivos fuera de ruta, un perfil de C y un estado de salida inválido. [Pruebas de C++](../../tests/cpp-foundation.test.mjs)
- GCC 15.2.0 y Apple Clang 21.0.0 compilaron las dos recetas con `-std=c++20 -Wall -Wextra -Wpedantic -pedantic-errors`. Cada compilador produjo `6`, `5` y `10` seguidos por salto de línea, con stderr vacío y estado 0. Ambos rechazaron `incrementar(4)` al compilar.
- También pasaron cuatro regresiones del parser de C, cinco de descubrimiento de Playwright y ambos chequeos de tipos. Playwright detectó los 77 casos de la suite del flujo de apuntes, incluida la comprobación de C++ en siete tamaños. La ejecución E2E y las capturas que cambia el catálogo se comprobarán en GitHub Actions. [Caso Playwright](../../tests/ui/cpp.spec.ts) · [Workflow](../../.github/workflows/c-docs.yml)

```sh
CXX=g++-15 node --test --test-concurrency=1 tests/cpp-foundation.test.mjs tests/cpp-navigation.test.ts tests/c-navigation.test.ts tests/catalog.test.ts tests/practice-examples.test.ts tests/c-publication.test.mjs
npm run prepare:cpp -- --check
npm run prepare:c -- --check
```
