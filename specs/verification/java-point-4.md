# Java · Punto 4. Streams, archivos, módulos y pruebas

12 de diciembre de 2026. Base `f1e8189`. [SDD de Java](../java-sdd.md)

El bloque C añade 73 fichas en seis grupos. Java alcanza 242 fichas en 22 grupos. Los archivos descargables incluyen la semilla UTF-8 del inventario, un texto con acentos y una muestra binaria. Los diez ZIP contienen las fuentes completas para compilar por classpath, empaquetar un JAR, resolver módulos y ejecutar JUnit. [Fuente editorial](../java.md) · [Pruebas del bloque C](../../tests/java-block-c.test.mjs)

## Fase roja

`node --test tests/java-block-c.test.mjs tests/java-foundation.test.mjs tests/java-navigation.test.ts` produjo cinco fallos. Faltaban las fichas del bloque C, la semilla, los proyectos y sus nuevas rutas en el catálogo. La búsqueda de `foreach` se mantuvo para el bucle mejorado y `Stream.forEach` identifica la ficha de streams. [Prueba de búsqueda](../../tests/java-navigation.test.ts)

## Ejecución local

Los proyectos de pruebas fijan JUnit Jupiter 5.12.2, Maven Resources 3.3.1, Maven Compiler 3.14.1 y Surefire 3.5.6. Cada ZIP incluye su POM, la clase de producción y la clase de pruebas. [Guía de JUnit 5.12.2](https://docs.junit.org/5.12.2/user-guide/) · [Referencia de JPMS](https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html)

Se verificaron 252 recetas en 498 combinaciones de receta y destino, con 17 rechazos de compilación esperados. La primera ejecución detectó que el comprobador buscaba una ruta relativa completa en el diagnóstico modular. javac escribe el nombre del archivo. Al corregir la comparación se repitieron los grupos de módulos y pruebas, y pasaron las 15 comprobaciones focalizadas de código, navegación y ejecución. También pasaron nueve pruebas de regresión del catálogo y de los contratos compartidos de C, C++ y Go. [Verificador nativo](../../tests/java-examples.native.mjs)

Las ejecuciones usaron Microsoft OpenJDK 25.0.2 en macOS ARM64 con destino `--release 21` y el mínimo de cada receta. Maven 3.10.0 ejecutó los dos proyectos con las dependencias disponibles localmente. Surefire registró dos pruebas ordinarias y tres parametrizadas, con cero errores, fallos u omisiones. La CI está configurada para Temurin 21 y Maven. [Workflow](../../.github/workflows/java-docs.yml)

| Caso | Resultado observado |
| --- | --- |
| Pipeline por precio y código | `[P3, P4, P1, P5]`. |
| Fecha bisiesta y suma de minutos | `"2024-03-01\n10:05\n"`. |
| Lectura UTF-8 y escritura | Se leyeron `"Lápices\nCafé\n"` y se escribieron los bytes de `"Inicio\nLlegó café\n"`. |
| Files.lines | `"2\ncerrado\n"`. |
| CSV de inventario | `"14000\n10750\n"`. Los dos archivos de entrada conservaron sus bytes. |
| Import a un paquete sin exportar | `ErrorAcceso.java:3:12: compiler.err.package.not.visible`. javac devolvió 1. |
| Aserción fallida con -ea | `AssertionError: stock negativo` en stderr y código de salida 1. |

## Build y navegador

Pasaron el cotejo de los archivos generados y las dos comprobaciones de tipos. El build acotado a Java, Go y SQL conservó el menú completo de Lenguajes. Se comprobaron las 242 fichas y sus rutas canónicas, y las 23 redirecciones del catálogo de Java.

Se ejecutó `node tmp/java-p4/verify-ui.mjs` desde la terminal local con Chromium. Pasaron 14 casos de regeneración y 21 de comparación con descargas en los siete tamaños. Se actualizaron 11 capturas. La referencia de escritorio muestra las 242 fichas de Java y las diez categorías de Lenguajes. [Pruebas del lector](../../tests/ui/java.spec.ts) · [Pruebas del catálogo](../../tests/ui/sql-navigation.spec.ts)
