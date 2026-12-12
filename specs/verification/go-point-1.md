# Go · Punto 1. Inventario, contrato y muestra

11 de diciembre de 2026. Base `5c82cce`. [SDD de Go](../go-sdd.md)

El árbol del SDD contiene 26 grupos y 232 fichas previstas. Los bloques B1–B7 contienen 55, 49, 39, 25, 28, 31 y 5 fichas respectivamente. La prueba comprueba las claves, la primera ficha «Definición» de cada grupo y que los prerrequisitos precedan al grupo que los usa. Publica Fundamentos, Slices y `append` como tres fichas en los dos grupos de muestra. [Inventario comprobado](../../tests/go-foundation.test.mjs) · [Fuente de las fichas](../go.md)

La fuente Markdown reutiliza el contrato del generador de lenguajes compilados. Cada receta declara una clave estable, un archivo `main.go`, requisitos, un comando local y su salida estándar, error estándar y código de salida esperados. El catálogo, el menú y el buscador apuntan a las mismas rutas. La raíz `/apuntes/lenguajes/go` abre Fundamentos y `/apuntes/lenguajes/go/slices` abre la definición de Slices. Los ejemplos se ejecutan en una terminal. [Guía editorial](../guia-apuntes-herramientas.md) · [Generador](../../scripts/prepare-go-notes.mjs)

## Fuentes y versión

- *El Pequeño Libro de Go*, de Karl Seguin y traducido por Raúl Expósito, orienta el orden didáctico. El autor y el traductor identifican la licencia CC BY-NC-SA 4.0. Las tres fichas y sus ejemplos se redactaron para AllDoc. [Libro original](https://github.com/karlseguin/the-little-go-book#license) · [Edición en castellano](https://raulexposito.com/the-little-go-book-en-castellano.html)
- El repositorio de AllDoc incluye la guía editorial y los SDD de SQL, Rust y práctica. El inventario de Go conserva como parciales las referencias a la traducción del Tour y a Go Ya. La especificación oficial respalda las fichas de muestra. [Guía editorial](../guia-apuntes-herramientas.md) · [Inventario de fuentes](../go-sdd.md#inventario-y-transformación-de-las-fuentes) · [Especificación de Go](https://go.dev/ref/spec)
- Se comprobó Go 1.27.4, el parche fijado por el SDD, con el archivo oficial para macOS ARM64 y su SHA-256 `91a44a2b8a716600ad94a4f143e156116620db8828086a6e3602291be9bd0bb4`. El registro oficial ya incluye el parche 1.27.5. [Descargas](https://go.dev/dl/#go1.27.4) · [Historial oficial](https://go.dev/doc/devel/release#go1.27.0)

## Evidencia TDD

- **Rojo.** Go faltaba en Lenguajes y la búsqueda por `Golang` carecía de una ficha. La misma prueba pasó con el catálogo, las rutas y los términos generados desde el Markdown. El parser rechaza una Definición ausente, claves incorrectas, archivos de otro lenguaje y resultados mal formados. [Navegación](../../tests/go-navigation.test.ts) · [Contrato](../../tests/go-foundation.test.mjs)
- **Nativo.** En macOS ARM64, `go version` confirmó Go 1.27.4. `gofmt -l` devolvió una lista vacía y `go run main.go` terminó con código 0 y stderr vacío en los tres casos. Las salidas fueron `Inventario listo`, `[7 9] 2 2` y `[4 7] 2 3`. El entorno de prueba bloquea la resolución de dependencias externas. [Prueba nativa](../../tests/go-examples.native.mjs)
- **Build y código.** Pasaron 41 pruebas, los tipos de aplicación y de pruebas y el cotejo de los generadores de Go, C, C++ y C#. El build acotado a Lenguajes y SQL incluyó las tres fichas de Go en el sitemap, sus tres redirecciones y el resaltado de los programas. [Pruebas de catálogo](../../tests/catalog.test.ts)
- **Navegador.** Pasaron 42 casos en siete tamaños. Se comprobaron la navegación por teclado, la ruta de `append`, la receta local, el favorito al recargar y los recorridos compartidos de SQL. Las ocho capturas actualizadas del catálogo de Lenguajes coincidieron al repetir sus pruebas con las referencias guardadas. [Pruebas de Go](../../tests/ui/go.spec.ts) · [Regresión de SQL](../../tests/ui/sql-navigation.spec.ts)
