# Go · Punto 7. Concurrencia, canales y cancelación

12 de diciembre de 2026. Base `ffa72a5`. [SDD de Go](../go-sdd.md)

| Grupo | Fichas |
| --- | ---: |
| Goroutines y sincronización | 11 |
| Canales | 9 |
| Tiempo y cancelación | 8 |
| **Total** | **28** |

El bloque B5 añade 30 recetas de terminal y deja 196 fichas de Go en Lenguajes. El inventario concurrente y las dos variantes de la carrera de datos se pueden descargar como proyectos. [Fuente de las fichas](../go.md)

## Evidencia TDD

Cuatro pruebas fallaron antes de incorporar B5. Faltaban el inventario del bloque, las recetas de concurrencia y sus resultados, los grupos del catálogo y las búsquedas por sintaxis y diagnóstico. Las pruebas verdes conservan las mismas comprobaciones. [Contrato](../../tests/go-foundation.test.mjs) · [Búsqueda y navegación](../../tests/go-navigation.test.ts)

| Caso | Resultado esperado |
| --- | --- |
| Inventario con dos workers | Cada ID aparece una vez, los resultados se ordenan y el total es `16` unidades. |
| Cancelación en curso | Tras recibir dos señales de inicio, la prueba cancela el contexto. El productor y los workers terminan y no se entrega ningún resultado de esas operaciones en curso. |
| Cierre de canal | `4 true` para el dato pendiente y `0 false` al agotar el canal cerrado. |
| `select` y `default` | `disponible 4` y después `sin dato`. |
| `WithCancel` y temporizador | `context canceled` al solicitar cancelación y `context deadline exceeded` al vencer el plazo. |
| Carrera de datos | `WARNING: DATA RACE` con dos escrituras sin sincronización. Con un mutex, la prueba pasa con el detector y el programa imprime `2`. |
| Interbloqueo | El runtime informa `all goroutines are asleep - deadlock!`. Con un emisor, la recepción devuelve `4`. |

Se descomprimió el ZIP del inventario y se ejecutó `go test -race -v -count=10 ./...` con Go 1.27.4 en macOS ARM64 y Clang. Pasaron las diez repeticiones de cada caso de lote completo, lote vacío y cancelación en curso. La cancelación se coordina mediante canales. El temporizador de la prueba limita cuánto puede tardar un fallo. [Inventario ZIP](../../static/practice/go/proyectos/canales/worker-pool/procesar-inventario.zip) · [Pipelines y cancelación](https://go.dev/blog/pipelines) · [Detector de carreras](https://go.dev/doc/articles/race_detector)

Go 1.27.4 verificó 206 recetas desde los archivos publicados. Se comprobaron cinco rechazos de compilación y cuatro diagnósticos de ejecución intencionales, incluidos la carrera y el interbloqueo. Las variantes corregidas terminaron con código cero. La verificación incluye `gofmt` y `go vet` según la receta. [Prueba nativa](../../tests/go-examples.native.mjs)

Pasaron 55 pruebas de código, los tipos de aplicación y de pruebas, y el cotejo del generador. El build acotado a Lenguajes y SQL confirmó las 196 fichas, 22 redirecciones y los bytes de los proyectos descargables.

Pasaron 14 pruebas de Chromium en siete tamaños. El recorrido nuevo encuentra el inventario, comprueba su resultado, descarga el proyecto y abre el diagnóstico de la carrera y su corrección. También se comprobó la portada de Lenguajes en los siete tamaños. [Pruebas de Go](../../tests/ui/go.spec.ts) · [Catálogo de Lenguajes](../../tests/ui/sql-navigation.spec.ts)
