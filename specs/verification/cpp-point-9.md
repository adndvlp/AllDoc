# C++ · Punto 9. C++ moderno avanzado

El grupo `cpp-moderno` añade 12 fichas y 13 recetas locales en el orden del SDD. Cubre `if constexpr`, `consteval`, `constinit`, type traits, reenvío perfecto, Concepts, Ranges, Views, módulos y corutinas. `std::expected`, `std::print` y `std::println` declaran C++23 y precisan sus requisitos de biblioteca estándar. C++ reúne 271 fichas en 26 grupos. [Apuntes](../cpp.md#c-moderno-avanzado) · [SDD](../cpp-sdd.md#7-secuencia-de-entregas-y-tdd)

El módulo contiene `main.cpp` y `mediciones.cppm` en un ZIP. La receta crea la interfaz compilada antes de compilar el importador y enlaza ambos. Los comandos seleccionan la variante de GCC o Clang. En Apple Clang 21 se comprobó la opción `-Xclang -fcxx-modules` y se incluyó en esa variante. La corutina conserva su estado entre reanudaciones y libera el marco al destruir el objeto propietario. [GCC](https://gcc.gnu.org/onlinedocs/gcc-15.2.0/gcc/C_002b_002b-Modules.html) · [Clang](https://clang.llvm.org/docs/StandardCPlusPlusModules.html) · [Corutinas C++20](https://timsong-cpp.github.io/cppwp/n4861/dcl.fct.def.coroutine)

Las recetas se abren con **Ejecutar en tu entorno**. El perfil web existente conserva la lista acreditada de su vista previa C++20. [Punto 8](cpp-point-8.md)

## Evidencia TDD

- **Rojo sobre `a20505b`.** Fallaron el inventario de C++ moderno y la lista de recetas con modo C++23. Las mismas aserciones pasaron al generar el grupo.
- **Verde en macOS arm64.** GCC 15.2.0 con libstdc++ y Apple Clang 21.0.0 con libc++ cotejaron las 13 recetas. El Concept rechazó texto y aceptó el entero corregido. Ranges devolvió `18`, `21`, `24` en ese orden. La vista registró cero transformaciones antes de recorrerla y dos después. El módulo produjo `Muestra: 17` y el importador de un módulo ausente falló. La corutina dio primero `Inicio`, luego las dos lecturas y terminó en `Fin`.
- Ambos compiladores rechazaron las recetas de `expected` y `print` en modo C++20. En C++23, ambos informaron `__cpp_lib_expected=202211L`. GCC informó `__cpp_lib_print=202211L` y Apple Clang `202207L`. Los workflows de apuntes y despliegue seleccionan GCC 14 para estas dos recetas en Ubuntu. [Biblioteca de GCC 14](https://gcc.gnu.org/onlinedocs/gcc-14.3.0/libstdc%2B%2B/manual/manual/status.html#status.iso.2023) · [Herramientas de Ubuntu 24.04 en GitHub Actions](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md#language-and-runtime)
- Pasaron los chequeos de tipos, las 25 regresiones dirigidas de catálogo, búsqueda, editor y publicación, y el cotejo del generador de C y C++. Playwright encontró 42 casos de C++ en siete tamaños. La compilación del sitio y la descarga desde el navegador quedan para el workflow de apuntes. [CI de apuntes](../../.github/workflows/c-docs.yml)

```sh
npm run prepare:cpp -- --check
npm run prepare:c -- --check
CXX=g++-15 node --test --test-name-pattern='C\+\+ moderno|el árbol|el generador|el contrato' tests/cpp-foundation.test.mjs
node --test tests/cpp-navigation.test.ts tests/practice-examples.test.ts tests/catalog.test.ts tests/cpp-practice.test.ts tests/cpp-web-recipes.test.mjs tests/c-publication.test.mjs
npm run typecheck
npm run typecheck:tests
npm run test:ui -- tests/ui/cpp.spec.ts --list
```
