# Java · Punto 3. POO, genéricos, colecciones y excepciones

12 de diciembre de 2026. Base `116aa3b`. [SDD de Java](../java-sdd.md)

El bloque B añade 72 fichas en seis grupos. Cada ficha incorpora un programa para la terminal y una referencia oficial. El catálogo de Java reúne 169 fichas en dieciséis grupos y conserva las rutas del bloque A. [Fuente editorial](../java.md) · [Rutas y búsqueda](../../tests/java-navigation.test.ts)

## Rojo y verde

| Fase | Comando | Resultado observado |
| --- | --- | --- |
| Roja | `node --test tests/java-foundation.test.mjs tests/java-navigation.test.ts` | Cuatro pruebas fallaron por las 72 fichas ausentes, los casos de aceptación sin receta, los grupos faltantes y la transición entre bloques. |
| Verde | `node --test --test-concurrency=1 tests/java-foundation.test.mjs tests/java-navigation.test.ts tests/java-examples.native.mjs` | Diez pruebas aprobadas. El verificador cotejó los bloques A y B. |
| Catálogo | `node --test --test-name-pattern='catálogo|metadata canónica' tests/catalog.test.ts` | Cinco pruebas aprobadas. |
| Generación | `npm run prepare:java -- --check` | Las 169 fichas coinciden con la fuente. |
| Tipos | `npm run typecheck` y `npm run typecheck:tests` | Ambas comprobaciones aprobadas. |

## Recetas locales

El bloque B contiene 76 recetas. Se observaron 141 ejecuciones exitosas y siete rechazos de compilación al comprobar el destino de referencia y el mínimo de cada receta. El total del curso fue de 348 intentos de compilación para 176 recetas. El verificador comprobó stdout, stderr, código de salida y versión de bytecode en las recetas válidas. Para los rechazos comprobó código de salida 1, archivo, línea y señal de javac. [Verificador nativo](../../tests/java-examples.native.mjs)

| Caso | Resultado observado |
| --- | --- |
| Sobrecarga y despacho dinámico | `"sobrecarga base\nexpress\n"` en stdout. |
| Igualdad y hash | `"true\ntrue\n1\n"` en stdout tras insertar dos valores iguales en HashSet. |
| List y duplicados | `"[A, B, A]\nB\n"` en stdout. |
| Factorías no modificables | `"[1, 2]\nUnsupportedOperationException\ntrue\n2\n"` en stdout. |
| Clases selladas y switch exhaustivo | `"abierto 4\nabierto vacío\ncerrado\nsin estado\n"` en stdout con destino Java 21. |
| Cierre y excepción suprimida | `"abrir\nprocesar\ncerrar\nprincipal: lectura\nsuprimida: cierre\n"` en stdout. |
| Switch sin una variante | `ErrorExhaustividad.java:8:21: compiler.err.not.exhaustive`. |
| Asignación invariante | `ErrorInvarianza.java:7:32` indica conversión incompatible de `List<Integer>` a `List<Number>`. |
| Array genérico | `ErrorArrayGenerico.java:5:32: compiler.err.generic.array.creation`. |
| Excepción checked sin manejar | `ErrorChecked.java:9:15: compiler.err.unreported.exception.need.to.catch.or.throw: java.io.IOException`. |

Se usó Microsoft OpenJDK 25.0.2 en macOS ARM64 con `--release 21` y los destinos mínimos indicados. Las ejecuciones se observaron con la JVM 25. El workflow de Java usa Eclipse Temurin 21 para comprobar el entorno de referencia tras el push. [Configuración de CI](../../.github/workflows/java-docs.yml)

## Publicación local

El build acotado a Java, Go y SQL conservó el menú completo de Lenguajes. Se verificaron las 169 fichas renderizadas y sus rutas canónicas, además de las 17 redirecciones del catálogo de Java.

Se ejecutó `node tmp/java-p3/verify-ui.mjs` desde la terminal local con Chromium. Pasaron los 14 casos de regeneración y los 28 casos de la comparación posterior en los siete tamaños. Cambiaron 11 capturas. La referencia de escritorio muestra las 169 fichas de Java y las diez categorías de Lenguajes. [Pruebas del lector](../../tests/ui/java.spec.ts) · [Pruebas del catálogo](../../tests/ui/sql-navigation.spec.ts)
