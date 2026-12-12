# Go · Punto 6. Módulos, proyectos y pruebas

12 de diciembre de 2026. Base `7d6732b`. [SDD de Go](../go-sdd.md)

El bloque B4 incorpora 25 fichas y 26 recetas. Go suma 168 fichas en Lenguajes. El proyecto de inventario incluye `go.mod`, `cmd/inventario/main.go`, un paquete de lógica en `internal/inventario` y sus pruebas de tabla. La ficha permite consultar cada archivo y descargar el ZIP. [Fuente de las fichas](../go.md)

## Evidencia TDD

Cinco comprobaciones fallaron antes de la implementación. Faltaban las fichas de B4, el inventario con sus variantes, el soporte de archivos de proyecto, las entradas del catálogo y los resultados de búsqueda. La comprobación de descarga coteja cada ruta y cada archivo del ZIP del inventario con la fuente. [Contrato y archivo](../../tests/go-foundation.test.mjs) · [Navegación y búsqueda](../../tests/go-navigation.test.ts)

| Proyecto o receta | Comportamiento esperado |
| --- | --- |
| Inventario modular | `go test ./...` pasa el caso de 16 unidades y el caso vacío. `go vet ./...` y `go build ./cmd/inventario` pasan. El comando imprime `16`. |
| Ciclo entre paquetes | `go build .` informa `import cycle not allowed`. El proyecto corregido imprime `4`. |
| `go.work` | `go work sync` prepara dos módulos del ZIP. `go run ./app` imprime `11`. |
| Versión y hashes | El proxy de archivos contiene `example.com/alldoc/etiqueta@v1.0.0`. `go mod download`, `go mod tidy` y `go mod verify` usan el módulo y sus hashes fijados en `go.sum`. |
| Etiquetas de compilación | La ejecución ordinaria imprime `resumen`. `-tags detallado` imprime `detallado`. |
| Pruebas y herramientas | Las recetas incluyen subtests, `ExampleTotal`, cobertura, benchmark, fuzzing acotado y un perfil de CPU. |

La consulta DNS del registro público falló desde el entorno de trabajo. Los ejemplos de dependencias usan un módulo didáctico con una versión fija y un proxy `file://` empacado en el ZIP. Go verifica los mismos hashes que muestra la ficha. [Referencia de módulos](https://go.dev/ref/mod) · [Espacios de trabajo](https://go.dev/doc/tutorial/workspaces) · [Paquete testing](https://pkg.go.dev/testing@go1.27.4)

Pasaron 53 pruebas de código, los tipos de aplicación y de pruebas, y el cotejo de los generadores de Go, C y C++. El build acotado a Lenguajes y SQL confirmó 168 fichas, 19 redirecciones, 24 archivos ZIP de proyectos y el ZIP del proxy local. Se comprobó la coincidencia de sus bytes con los archivos generados desde la fuente.

Go 1.27.4 en macOS ARM64 verificó 176 recetas, con cinco rechazos de compilación y dos diagnósticos de ejecución intencionales. Los proyectos se ejecutaron desde sus ZIP. La prueba también ejecutó los binarios del inventario y del ejemplo de `go install`, verificó ambas etiquetas de compilación, cubrió `Total` al 100%, ejecutó un benchmark y fuzzing acotado y leyó un perfil con `pprof`. La corrida terminó con la limpieza de sus directorios temporales. [Prueba nativa](../../tests/go-examples.native.mjs)

Pasaron 56 casos de Chromium en siete tamaños. El nuevo recorrido encuentra el inventario desde la portada, abre `go.mod`, consulta los comandos y la salida `16`, y descarga `inventario-modular.zip`. Los recorridos anteriores de Go y el catálogo de Lenguajes también pasaron. [Prueba del lector](../../tests/ui/go.spec.ts) · [Inventario ZIP](../../static/practice/go/proyectos/paquetes-modulos/internal-cmd/inventario-modular.zip)
