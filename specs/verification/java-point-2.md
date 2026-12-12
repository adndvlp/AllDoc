# Java · Punto 2. Fundamentos

12 de diciembre de 2026. Base `9b69b03`. [SDD de Java](../java-sdd.md)

El bloque A publica las 97 fichas previstas en diez grupos, de Introducción y entorno a Cadenas de texto. La raíz de Java abre Introducción. Las rutas de Cadenas y los identificadores de sus dos recetas iniciales se conservan. Cada ficha enlaza a una referencia oficial de Java SE 21 y ofrece al menos una receta para la terminal. [Fuente editorial](../java.md) · [Pruebas de catálogo y búsqueda](../../tests/java-navigation.test.ts)

## Rojo y verde

| Fase | Comando | Resultado observado |
| --- | --- | --- |
| Roja | `node --test tests/java-foundation.test.mjs tests/java-navigation.test.ts` | Cuatro pruebas fallaron por las 95 fichas faltantes, el recorrido incompleto y los alias sin destino. |
| Verde | `node --test --test-concurrency=1 tests/java-foundation.test.mjs tests/java-navigation.test.ts tests/java-examples.native.mjs` | Ocho pruebas aprobadas. El verificador compiló las 100 recetas con el destino de referencia y con el mínimo declarado. |
| Generación | `npm run prepare:java -- --check` | Las 97 fichas coinciden con la fuente. |
| Tipos | `npm run typecheck` y `npm run typecheck:tests` | Ambas comprobaciones aprobadas. |

## Compilación y ejecución

Se usó Microsoft OpenJDK 25.0.2 en macOS ARM64. Hubo 194 compilaciones válidas y ejecuciones con código 0. La prueba comprobó la versión del bytecode, stdout y stderr. Los tres ejemplos erróneos se compilaron dos veces cada uno y devolvieron código 1. La prueba confirmó archivo, línea y diagnóstico sin lanzar esas clases. La configuración de CI usa Temurin 21. [Prueba nativa](../../tests/java-examples.native.mjs) · [CI de Java](../../.github/workflows/java-docs.yml)

| Receta | Evidencia observada |
| --- | --- |
| División entera y decimal | stdout `"1\n1.5\n-1\n"`. |
| Cortocircuito con divisor cero | stdout `"false\ntrue\n"`. |
| Desbordamiento y precisión | stdout `"-2147483648\n0.30000000000000004\n0.3\n"`. |
| Identidad y contenido de String | stdout `"false\ntrue\n"`. |
| Límites de un array | stdout `"7\nArrayIndexOutOfBoundsException\n"`. |
| Paso por valor al modificar un array | stdout `"[8]\n"`. |
| ErrorLocal.java, línea 4 | `compiler.err.var.might.not.have.been.initialized: total`. |
| ErrorTipo.java, línea 3 | `compiler.err.prob.found.req: (compiler.misc.inconvertible.types: java.lang.String, int)`. |
| ErrorFinal.java, línea 5 | `compiler.err.var.might.already.be.assigned: cantidad`. |

Los resultados de JVM se observaron con Java 25. Los destinos antiguos comprueban compatibilidad de compilación con `--release`. La ejecución en JVM antiguas queda fuera de estas mediciones.

Se comprobaron también el lanzamiento de `Main.java`, la llamada a `println` en `javap -c` y el HTML generado con Javadoc. JShell evaluó `cajas * 6` y devolvió `24` con ejecución local y preferencias en memoria.

## Publicación local

El build de producción acotado a Java, Go y SQL terminó con el menú completo de Lenguajes. Se comprobaron 97 fichas renderizadas, la ruta canónica de cada una y las 11 redirecciones de Java y de sus grupos. Las doce pruebas de regresión seleccionadas de catálogo y contratos de C, C++, C# y Go pasaron.

Se ejecutó `node tmp/java-p2/verify-ui.mjs` desde la terminal local con Chromium. Pasaron 14 casos al regenerar las referencias y 21 al comparar sin actualizarlas en los siete tamaños. Se guardaron 11 capturas con cambios. La referencia de escritorio muestra las diez categorías del menú y las 97 fichas de Java. La captura del árbol SQL en iPad horizontal quedó desplazada hasta mantener visible el grupo WHERE enfocado.

[Prueba del lector de Java](../../tests/ui/java.spec.ts) · [Pruebas del catálogo de Lenguajes](../../tests/ui/sql-navigation.spec.ts)
