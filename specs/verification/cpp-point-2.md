# C++ · Punto 2. Fundamentos y reto de mediciones

El bloque B1 incorpora 66 fichas en los seis grupos del SDD. Hay 69 recetas con código completo, comandos locales y resultados separados por `stdout`, `stderr` y estado. El grupo Introducción distingue un error de compilación, una advertencia y un error de enlace. La raíz de C++ abre Introducción y la ruta corta de cada grupo abre su Definición. Las dos fichas del punto 1 conservan sus rutas. [Apuntes](../cpp.md) · [Temario](../cpp-sdd.md#2-temario-y-dependencias)

El reto vive en [Validación, centinelas y acumuladores](../cpp.md#validación-centinelas-y-acumuladores). Con `4 12 0 12 4` imprime `Cuenta: 4`, `Suma: 28`, `Máximo: 12` y `Media: 7`. Admite mediciones negativas y verifica que la suma pueda mantenerse dentro del rango de `long long`. Se probaron once entradas inválidas, incluidos un recuento fuera de rango, un entero fuera de rango, texto pegado a un número, una lista incompleta y datos sobrantes. Cada rechazo produce un diagnóstico por stderr, estado 1 y stdout vacío.

## Evidencia TDD

- Rojo sobre `a488822`. La prueba del bloque B1 encontró un grupo de los seis y la prueba de la semilla detectó que faltaba la receta `cpp/control-flujo/patrones-secuencias/resumen-mediciones`.
- Verde en macOS arm64. GCC 15.2.0 y Apple Clang 21.0.0 aprobaron las 69 recetas con los comandos de la ficha y los casos adicionales de entrada y edición. Los dos compiladores confirmaron los tres diagnósticos por fase y fragmento, así como el rechazo de un literal para el parámetro `int&`. [Pruebas nativas](../../tests/cpp-foundation.test.mjs)
- Pasaron 21 pruebas dirigidas y ambos chequeos de tipos. El generador cotejó las 66 fichas y las siete rutas cortas. También se cotejaron las 261 fichas de C. Playwright descubrió los 84 casos del flujo de apuntes, incluidos los dos recorridos de C++ en siete tamaños. La ejecución en navegador y el build completo corresponden a GitHub Actions. [Pruebas UI](../../tests/ui/cpp.spec.ts) · [CI de apuntes](../../.github/workflows/c-docs.yml)

```sh
CXX=g++-15 node --test --test-concurrency=1 tests/cpp-foundation.test.mjs
node --test --test-concurrency=1 tests/cpp-navigation.test.ts tests/catalog.test.ts tests/practice-examples.test.ts tests/c-publication.test.mjs
npm run prepare:cpp -- --check
npm run typecheck
npm run typecheck:tests
```
