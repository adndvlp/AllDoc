# C++ · Punto 11. Ejercicios integradores

El grupo de siete fichas completa las 301 rutas previstas en el SDD. Desde Ejercicios integradores se llega a las recetas de mediciones, inventario, equipos polimórficos y biblioteca genérica en sus fichas originales. La búsqueda exacta «resumen de mediciones» muestra primero la nueva ficha de ejercicios y también conserva el resultado original. [Temario](../cpp-sdd.md#2-temario-y-dependencias) · [Apuntes](../cpp.md#ejercicios-integradores)

El inventario en memoria y el persistente usan la misma biblioteca en un ZIP de siete archivos. La descarga incluye el CSV de tres productos, las fuentes, la configuración de CMake y las pruebas de CTest. El ejecutable imprime `35500` en ambos modos y la copia de la semilla coincide byte por byte con el original. El lector admite LF y CRLF. La escritura valida todos los registros antes de preparar la copia. [Proyecto ZIP](../../static/practice/cpp/proyectos/ejercicios/proyecto-cmake/construir-inventario.zip) · [CMake](https://cmake.org/cmake/help/v3.20/command/add_library.html) · [CTest](https://cmake.org/cmake/help/v3.20/command/add_test.html)

## Evidencia TDD

- **Rojo sobre `58857c2`.** Fallaron el árbol completo de B1 a B5 y la comprobación que buscaba el grupo de ejercicios integradores. Las mismas aserciones pasaron después de generar las fichas y el ZIP. El contrato sigue rechazando una ficha de ejercicios que carezca de receta y de enlaces.
- **Verde en macOS arm64.** Se construyó el ZIP publicado desde limpio en modo Release con GCC 15.2.0, Apple Clang 21.0.0 y CMake/CTest 4.2.3. Se verificó que enlazar solo `src/main.cpp` deja `valor_total` sin resolver. Al incluir las dos unidades de la biblioteca, el ejecutable volvió a imprimir `35500`.
- Las cinco pruebas de CTest cubrieron el total, el inventario vacío, la cantidad negativa, el desbordamiento y la ida y vuelta del CSV. Una compilación separada con la suma alterada hizo fallar `valor_total`. También se verificaron el archivo ausente, la cabecera incorrecta, campos malformados, el id repetido y el desbordamiento a través de la CLI. La copia existente se conservó tras entradas inválidas y la semilla se protegió incluso al usar un enlace duro como destino. [Conversión con `from_chars`](https://timsong-cpp.github.io/cppwp/n4861/charconv.from.chars)
- Pasaron los dos chequeos de tipos, las 25 pruebas de regresión y el cotejo del contenido generado de C y C++. Playwright encontró 56 recorridos en siete tamaños. El build del sitio y los recorridos reales quedan para el workflow de apuntes. [CI de apuntes](../../.github/workflows/c-docs.yml)

```sh
npm run prepare:cpp -- --check
npm run prepare:c -- --check
CXX=g++-15 node --test --test-concurrency=1 --test-name-pattern='B5|el árbol|el generador|el contrato' tests/cpp-foundation.test.mjs
node --test tests/cpp-navigation.test.ts tests/practice-examples.test.ts tests/catalog.test.ts tests/cpp-practice.test.ts tests/cpp-web-recipes.test.mjs tests/c-publication.test.mjs
npm run typecheck
npm run typecheck:tests
npm run test:ui -- tests/ui/cpp.spec.ts --list
```
