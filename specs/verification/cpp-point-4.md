# C++ · Punto 4. Tipos compuestos, recursos y archivos

B2 añade 103 fichas en diez grupos, con el orden y las rutas del SDD. Cada ficha contiene al menos una receta para ejecutar en el entorno local. C++ reúne 169 fichas en 16 grupos. [Apuntes](../cpp.md) · [Temario](../cpp-sdd.md#2-temario-y-dependencias)

El reto de inventario calcula **35 500 centavos** para Sensor, Cable USB y Adaptador. El ZIP contiene `main.cpp`, `inventario.h` e `inventario.cpp`. La receta lee las filas por stdin, valida identificadores, nombres, precios y unidades y comprueba el desbordamiento antes de acumular. Las pruebas cubren el inventario vacío, una sola fila, precios iguales, existencias en cero, identificadores repetidos, campos inválidos y desbordamiento del total. [Ficha del inventario](../cpp.md#colecciones-iniciales-y-algoritmos-manuales) · [Proyecto](../../static/practice/cpp/proyectos/colecciones-basicas/definicion/valorar-inventario.zip)

Las recetas muestran el orden de destrucción con retorno temprano y con excepciones, el estado de punteros y vistas prestadas, la lectura de la última línea sin salto, el rechazo de un dato no numérico y la escritura de bytes exactos. El preprocesador se practica con cabeceras, guardas, macros, unidades compiladas por separado y enlace estático y dinámico. Se cotejaron siete ZIP y tres archivos de entrada.

## Evidencia

- **Rojo sobre `061cec1`.** La prueba del árbol encontró solo los seis grupos de B1 y la del proyecto no encontró la receta de inventario. La primera pasada de GCC sobre el contenido nuevo también detectó que el ejemplo de desbordamiento producía un aviso aun con la rama peligrosa inalcanzable. El ejemplo final comprueba las dos rutas mediante un parámetro.
- **Verde en macOS arm64.** GCC 15.2.0 y Apple Clang 21.0.0 cotejaron las 177 recetas de B1 y B2, incluidos los diagnósticos, los estados de error y los cuatro archivos de salida. Los dos compiladores reprodujeron el enlace estático y dinámico en macOS. La rama Linux figura en los mismos comandos y la ejecuta CI. [Pruebas nativas](../../tests/cpp-foundation.test.mjs)
- **Navegación y regresiones.** Pasaron las cuatro pruebas de rutas, búsqueda y biblioteca personal de C++, y otras 12 de catálogo, publicación de C e IDs de práctica. El generador cotejó las 169 fichas, sus rutas y los archivos descargables.
- **Navegador.** Playwright encontró los 21 recorridos de C++ en los siete tamaños. El build completo y su ejecución en navegador corresponden al workflow de apuntes. [Verificación del sitio](../../.github/workflows/c-docs.yml)

```sh
npm run prepare:cpp -- --check
CXX=g++-15 node --test --test-concurrency=1 tests/cpp-foundation.test.mjs tests/cpp-navigation.test.ts
node --test tests/catalog.test.ts tests/practice-examples.test.ts tests/c-publication.test.mjs
npm run test:ui -- tests/ui/cpp.spec.ts --list
```
