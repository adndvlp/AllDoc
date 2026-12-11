# C++ · Punto 6. Herencia, polimorfismo y operadores

Se añadieron 29 fichas y 35 recetas locales distribuidas en Herencia, Polimorfismo y Sobrecarga de operadores. C++ reúne 198 fichas en 19 grupos. Cada grupo abre su Definición desde la ruta corta. La búsqueda encuentra `dynamic_cast`, `object slicing`, `<=>` y `diamond inheritance` en sus fichas. [Apuntes](../cpp.md#herencia) · [Temario](../cpp-sdd.md#2-temario-y-dependencias)

El reto de equipos polimórficos recorre un `vector<unique_ptr<Equipo>>` con un sensor y un actuador. Cada tipo ofrece su propia implementación. El programa retira los elementos desde el final para verificar el orden de destrucción. La prueba agrega un repetidor mediante la misma interfaz y verifica que el recorrido también lo atiende, con el orden de destrucción correspondiente. [Reto en Destructor virtual](../cpp.md#destructor-virtual)

Las fichas muestran el acceso a bases públicas, protegidas y privadas, la base virtual compartida, el recorte al copiar por valor, los resultados de `dynamic_cast` y el despacho durante la construcción y la destrucción. Los cinco diagnósticos tienen una corrección comprobable. [Despacho durante construcción y destrucción](https://timsong-cpp.github.io/cppwp/n4861/class.cdtor) · [Funciones virtuales](https://timsong-cpp.github.io/cppwp/n4861/class.virtual) · [Sobrecarga de operadores](https://timsong-cpp.github.io/cppwp/n4861/over.oper)

## Evidencia TDD

- **Rojo sobre `6f5131d`.** Las pruebas encontraron los 16 grupos anteriores y detectaron que faltaban los tres grupos del punto 6 y la receta `equipos-polimorficos`.
- **Verde en macOS arm64.** GCC 15.2.0 y Apple Clang 21.0.0 cotejaron las 212 recetas publicadas. El reto dio la salida esperada tanto con los dos equipos originales como con el repetidor. [Pruebas nativas](../../tests/cpp-foundation.test.mjs)
- GCC 15.2.0 y Apple Clang 21.0.0 rechazaron las cinco variantes intencionales y aceptaron sus correcciones. Los casos cubren conversión por herencia privada, ausencia de `const` en `override`, redefinición de un método `final`, instanciación abstracta y sobrecarga con dos operandos enteros.
- El generador cotejó las 198 fichas. Pasaron los dos chequeos de tipos y las 17 pruebas dirigidas de catálogo, publicación, inventario de recetas y editor.
- Playwright encontró 28 recorridos de C++ en siete tamaños. El recorrido nuevo verifica la ruta corta de Polimorfismo, el diagnóstico de `override` y la salida del reto. El build del sitio y la ejecución en Chromium se verifican en el workflow de apuntes. [CI de apuntes](../../.github/workflows/c-docs.yml)

```sh
npm run prepare:cpp -- --check
CXX=g++-15 node --test --test-concurrency=1 tests/cpp-foundation.test.mjs tests/cpp-navigation.test.ts
node --test tests/catalog.test.ts tests/practice-examples.test.ts tests/c-publication.test.mjs tests/cpp-practice.test.ts
npm run typecheck
npm run typecheck:tests
npm run test:ui -- tests/ui/cpp.spec.ts --list
```
