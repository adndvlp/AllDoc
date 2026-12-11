# C++ · Punto 10. Concurrencia, interoperabilidad y herramientas

El bloque B4 queda completo con 23 fichas y 25 recetas locales nuevas. C++ reúne 294 fichas en 29 grupos. Las recetas de hilos muestran los resultados después de un punto de sincronización. La cancelación de `jthread` usa una espera que acepta el token y los ejemplos de `atomic` y mutex comprueban totales independientes de la planificación. [Apuntes](../cpp.md#concurrencia) · [SDD](../cpp-sdd.md#7-secuencia-de-entregas-y-tdd) · [Biblioteca de hilos](https://timsong-cpp.github.io/cppwp/n4861/thread)

El proyecto de interoperabilidad incluye la cabecera, la implementación compilada como C17 y el importador en C++20. La ficha de sockets ofrece un intercambio de un byte mediante `socketpair` en POSIX y un ciclo de inicialización, apertura y cierre con Winsock en Windows. Las recetas usan **Ejecutar en tu entorno**. [Enlace de lenguaje](https://timsong-cpp.github.io/cppwp/n4861/dcl.link) · [Inicialización de Winsock](https://learn.microsoft.com/en-us/windows/win32/winsock/initializing-winsock)

Las herramientas incluyen proyectos descargables para Make y CMake, un paquete de cabeceras incluido en el ZIP, un punto de interrupción resuelto por nombre y dos pruebas con CTest. El ejemplo de optimización comprueba la misma suma con `-O0` y `-O2`. La ficha de sanitizadores conserva los diagnósticos de fallo y los cambios mínimos que permiten volver a ejecutar ambos programas instrumentados. [CMake y paquetes](https://cmake.org/cmake/help/latest/command/find_package.html) · [CTest](https://cmake.org/cmake/help/latest/command/add_test.html) · [AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html) · [UndefinedBehaviorSanitizer](https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html)

## Evidencia TDD

- **Rojo sobre `5f00a85`.** La prueba del árbol encontró solo los 26 grupos anteriores y la del contador atómico obtuvo `undefined` en lugar de `2000`. Las mismas aserciones pasaron tras incorporar las fichas.
- **Verde en macOS arm64.** GCC 15.2.0 y Apple Clang 21.0.0 ejecutaron las 22 recetas positivas de POSIX y del entorno local. Se verificaron seis ejecuciones de cada receta de concurrencia por compilador. El enlazador rechazó el proyecto mixto al quitar el enlace C de la cabecera y el proyecto corregido escribió `Canales activos: 2`. El par POSIX devolvió `Recibido: S`.
- GNU Make 3.81, CMake y CTest 4.2.3, y LLDB 2103.0.34.103 se usaron para reproducir los ejercicios de herramientas. CTest detectó la regresión del caso `cantidad_valida` al compilar la mutación desde otro directorio. ASan informó `heap-buffer-overflow` y UBSan `signed integer overflow` con Apple Clang 21.0.0. Ambas correcciones terminaron con código cero y sin diagnóstico.
- Pasaron los tipos, 25 pruebas de regresión y el cotejo del contenido generado de C y C++. Playwright encontró 49 casos de C++ en siete tamaños. La ejecución de esos recorridos y el build del sitio quedan para el workflow de apuntes. La receta de Winsock se omite en macOS y el job de Windows la ejecuta con MSVC. [CI de apuntes](../../.github/workflows/c-docs.yml)

```sh
npm run prepare:cpp -- --check
npm run prepare:c -- --check
CXX=g++-15 node --test --test-concurrency=1 --test-name-pattern='B4 nativo|C\+\+ moderno declara|el árbol|el generador|el contrato' tests/cpp-foundation.test.mjs
node --test tests/cpp-navigation.test.ts tests/practice-examples.test.ts tests/catalog.test.ts tests/cpp-practice.test.ts tests/cpp-web-recipes.test.mjs tests/c-publication.test.mjs
npm run typecheck
npm run typecheck:tests
npm run test:ui -- tests/ui/cpp.spec.ts --list
```
