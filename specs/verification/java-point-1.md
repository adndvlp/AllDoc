# Java · Punto 1. Inventario, contrato y muestra

12 de diciembre de 2026. Base `82112b9`. [SDD de Java](../java-sdd.md)

El inventario tiene 30 grupos y 316 fichas previstas. Los bloques A–E contienen 97, 72, 73, 66 y 8 fichas respectivamente. La prueba coteja las claves, los conteos por grupo, la primera ficha y el orden de los prerrequisitos. [Contrato del temario](../../tests/java-foundation.test.mjs)

La muestra publica dos fichas del grupo Cadenas de texto. La raíz de Java y la ruta corta de Cadenas abren su definición. La comparación conserva la ruta `/apuntes/lenguajes/java/cadenas/equals`, tanto en el catálogo como en el buscador. [Fuente editorial](../java.md) · [Navegación](../../tests/java-navigation.test.ts)

Las recetas usan los campos del generador de AllDoc e identifican el archivo, la clase principal, la versión mínima, las dependencias, el comando y su resultado. El perfil inicial ejecuta `javac --release 21 -encoding UTF-8 Main.java` y `java Main` en la terminal. [Generador](../../scripts/prepare-java-notes.mjs) · [API de String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html) · [Identidad de referencias](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.21.3)

## Verificación

La prueba de inventario pasó en la fase roja. Las otras cuatro fallaron porque faltaban la fuente de muestra, el parser, el catálogo y el índice de Java. Pasaron al generar las dos fichas. Las pruebas negativas comprueban el perfil local, la clase principal, la ruta del archivo, la versión mínima y el rechazo de comandos con preview.

El JDK disponible en macOS ARM64 fue Microsoft OpenJDK 25.0.2. Ambas recetas se compilaron con `--release 21` y `--release 8`. La prueba comprobó las versiones 65 y 52 de los archivos de clase y ejecutó los dos resultados con la JVM 25. La primera receta imprimió `Java` y `JAVA`. La segunda imprimió `false` y `true`. Las cuatro ejecuciones devolvieron código 0 y stderr vacío. La CI está configurada con Eclipse Temurin 21 para verificar el JDK de referencia. [Prueba nativa](../../tests/java-examples.native.mjs) · [CI de Java](../../.github/workflows/java-docs.yml)

Pasaron 20 pruebas de código, catálogo y regresión del parser, el cotejo de los generadores de Java, C, C++, C# y Go, y los tipos de aplicación y pruebas. El build acotado a Java, Go y SQL renderizó las dos fichas con resaltado de Java y emitió las dos redirecciones del catálogo.

Pasó la comparación del catálogo de Lenguajes en los siete tamaños de Chromium. Se actualizaron cinco capturas con las dos fichas de Java y los conteos vigentes. Las referencias de iPad horizontal, laptop y escritorio se revisaron con el menú lateral completo. La prueba comprueba también las diez categorías del menú en tamaños de escritorio. [Prueba de catálogo](../../tests/ui/sql-navigation.spec.ts)
