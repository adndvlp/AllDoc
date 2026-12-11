# C++ · Punto 7. Plantillas y biblioteca estándar

El punto completa B3 con 61 fichas y 63 recetas nuevas en Plantillas, Contenedores de la STL, Iteradores, Callables y lambdas, Algoritmos estándar y Utilidades de biblioteca. C++ reúne 259 fichas en 25 grupos. Las fichas de Contenedores enlazan a las rutas originales de `std::vector` y `std::array`. [Apuntes](../cpp.md#plantillas) · [Temario](../cpp-sdd.md#2-temario-y-dependencias)

El reto de biblioteca genérica filtra por existencias, ordena por precio con desempate por id y busca con una función de plantilla que devuelve `std::optional`. La semilla devuelve primero Cable USB y luego Sensor. Adaptador queda fuera por tener cero unidades y la búsqueda del id 99 devuelve ausencia. Los casos adicionales cubren inventario vacío, falta de existencias, empate de precios, búsqueda presente, campos inválidos e identificadores repetidos. [Reto en sort y stable_sort](../cpp.md#sort-stable_sort)

Las recetas muestran cómo deducir e instanciar plantillas, elegir contenedores, conservar la validez de un iterador y usar un comparador estricto. Los ejemplos de búsqueda ordenada y eliminación de duplicados comprueban los límites y el orden resultante. El conteo instrumentado verifica una llamada al predicado por elemento del intervalo. [Búsquedas binarias](https://timsong-cpp.github.io/cppwp/n4861/alg.binary.search) · [Algoritmos de ordenación](https://timsong-cpp.github.io/cppwp/n4861/alg.sorting)

## Evidencia TDD

- **Rojo sobre `deff0d0`.** La prueba del árbol encontró solo los 19 grupos anteriores y la prueba de B3 señaló la ausencia de `biblioteca-generica`.
- **Verde en macOS arm64.** GCC 15.2.0 y Apple Clang 21.0.0 cotejaron las 275 recetas publicadas con sus entradas, archivos, salidas y diagnósticos. Pasaron los 12 casos de la corrida, incluidos el reto, la instanciación inválida y su corrección.
- El generador cotejó las 259 fichas y sus rutas. Pasaron los dos chequeos de tipos y las 17 pruebas dirigidas de navegación, catálogo, inventario de recetas y editor.
- Playwright encontró 35 recorridos de apuntes de C++ en siete tamaños. El recorrido nuevo comprueba los enlaces canónicos desde Contenedores y el orden y la ausencia en la salida del reto. La verificación en Chromium y el build del sitio quedan en el workflow de apuntes. [CI de apuntes](../../.github/workflows/c-docs.yml)

```sh
npm run prepare:cpp -- --check
CXX=g++-15 node --test --test-concurrency=1 tests/cpp-foundation.test.mjs tests/cpp-navigation.test.ts
node --test tests/cpp-navigation.test.ts tests/practice-examples.test.ts tests/catalog.test.ts tests/cpp-practice.test.ts
npm run typecheck
npm run typecheck:tests
npm run test:ui -- tests/ui/cpp.spec.ts --list
```
