# C++ · Punto 8. Práctica de B2 y B3 en vista previa

La matriz cubre 38 recetas de un solo `main.cpp`, 17 de B2 y 21 de B3. Incluye vectores, `unique_ptr`, RAII sin excepciones, herencia virtual, RTTI, plantillas, `span`, lambdas, algoritmos y `std::format`. En la ficha de ordenación se evalúa el reto de biblioteca genérica con su entrada publicada. [Lista de recetas](../../scripts/lib/cpp-web-recipes.mjs)

El workflow prueba las recetas con Chromium de escritorio y móvil emulado, Firefox y WebKit de escritorio. Prepara los binarios una vez por configuración, bloquea la red y comprueba cada salida, stderr y código de salida. Guarda las versiones, tiempos, SHA-256 del módulo generado y resultados por receta. El sitio y el iframe incorporan las mismas claves al compilar con `PRACTICE_CPP_PREVIEW=1`. Cada clave requiere una coincidencia en toda la matriz para el código, la entrada, la salida esperada y los binarios vigentes. [Workflow del editor](../../.github/workflows/cpp-editor.yml)

Todas las fichas conservan **Ejecutar en tu entorno**. Las recetas con diagnósticos intencionales, excepciones, archivos de usuario o varias unidades de traducción conservan esa vía. `std::stringstream` sí entra en la matriz porque trabaja con datos en memoria. [Criterios del SDD](../cpp-sdd.md#7-secuencia-de-entregas-y-tdd)

## Evidencia

- **Rojo sobre `8eea6d0`.** La ficha de ordenación devolvió `undefined` al resolver la receta de biblioteca genérica solicitada para la vista previa. La misma aserción pasó al compartir la lista verificada con el selector y el iframe.
- **Verde con Workers de Node 26.13.1 en macOS arm64.** Clang y LLD 20.1.2 compilaron y ejecutaron las 38 recetas con la red bloqueada. `unique_ptr` escribió `true 18` y después `true 25` al editar el literal. Con la semilla del inventario aparecieron Cable USB y Sensor en orden, y el identificador 99 quedó ausente. Al cambiar la entrada a una fila con el id 99, la búsqueda encontró Termómetro. `std::format` escribió `Ref 0007 · 2.5 V`.
- El mismo motor devolvió el diagnóstico de excepciones desactivadas para la ficha de `throw`, rechazó los datos virtuales de `ifstream` y rechazó el inventario con dos unidades de traducción. Las tres puertas siguen locales.
- Pasaron 38 pruebas dirigidas, ambos chequeos de tipos, el cotejo de las 259 fichas y el build del runtime de vista previa. Las pruebas de admisión cubren evidencia incompleta, resultados incorrectos y huellas anteriores. Docusaurus carga la misma lista para el servidor y el cliente. Playwright encontró 27 recorridos del panel en los tres tamaños de CI, incluidos los de regresión de C, Rust y SQLite.
- El puerto local devolvió `EPERM` en este entorno. Faltan la corrida real de la matriz y los recorridos integrados en CI. El informe de Node es evidencia del motor y queda fuera de la admisión de recetas. El workflow genera y adjunta `cpp-recetas-navegadores` al ejecutar la matriz.

```sh
npm run prepare:cpp:browser
npm run verify:cpp:recipes -- --node
npm run verify:cpp:recipes
npm run prepare:cpp -- --check
node --test tests/cpp-practice.test.ts tests/cpp-web-recipes.test.mjs tests/c-practice.test.ts tests/cpp-navigation.test.ts tests/browser-cpp.test.mjs tests/practice-context.test.ts
npm run typecheck
npm run typecheck:tests
```
