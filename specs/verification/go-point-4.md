# Go · Punto 4. Métodos, interfaces y errores

12 de diciembre de 2026. Base `acab360`. [SDD de Go](../go-sdd.md)

| Grupo | Fichas nuevas |
| --- | ---: |
| Métodos | 6 |
| Interfaces | 11 |
| Errores y defer | 11 |
| **Total** | **28** |

Go tiene 132 fichas en Lenguajes. Las 28 de esta entrega contienen 30 recetas locales. Las fichas de conjunto de métodos y de type assertion muestran un ejemplo que falla junto a su corrección. [Fuente de las fichas](../go.md)

## Evidencia TDD

Cuatro pruebas fallaron con el contenido del punto 3 por la ausencia de los nuevos grupos, recetas y resultados de búsqueda. Al incorporar las fichas, la prueba del diagnóstico de type assertion detectó que la coma dividía el mensaje escrito en la lista de términos. El generador de Go ahora incorpora el fragmento completo desde la receta, por lo que se puede buscar sin duplicarlo en la ficha. [Contrato](../../tests/go-foundation.test.mjs) · [Búsqueda y rutas](../../tests/go-navigation.test.ts) · [Generador](../../scripts/lib/go-notes.mjs)

| Receta | Resultado comprobado |
| --- | --- |
| Receptor por valor y receptor por puntero | `7 4` al comparar copia y original, seguido de `7` tras modificar por puntero |
| Conjunto de métodos | `method Reponer has pointer receiver` en `main.go:15` y `7` tras asignar el puntero a la interfaz |
| Interfaz con puntero tipado nil | `false true true` para interfaz nil, coincidencia de tipo y puntero nil |
| Type assertion | `interface conversion: interface {} is int, not string` en ejecución. Con comma-ok, `"Café" true` y `"" false` |
| `errors.Is` y `errors.As` | `true true Café` después de envolver el error |
| `defer` | `trabajo`, `cerrar`, `liberar` |
| `panic` y `recover` | `liberar` en stdout y el diagnóstico en stderr al terminar con panic. Con recuperación, `liberar`, `recuperado: estado de inventario inválido`, `continuar` |
| Cierre de recursos | `true true` al comprobar el error de operación y el del cierre |

Go nativo 1.27.4 en macOS ARM64 verificó 136 recetas en directorios temporales. De ellas, 131 terminaron con código 0, tres fueron rechazadas al compilar y dos produjeron un panic intencional. Para estos últimos, `go run` devolvió código 1 e informó `exit status 2` del programa. La prueba distingue las dos fases y comprueba los mensajes sin depender del contenido completo de las trazas. Pasaron `gofmt -l` y `go vet` donde aplica. [Prueba nativa](../../tests/go-examples.native.mjs) · [Métodos en la especificación](https://go.dev/ref/spec#Method_sets) · [Manejo de panic](https://go.dev/ref/spec#Handling_panics) · [Paquete errors](https://pkg.go.dev/errors@go1.27.4)

Pasaron 47 pruebas de código, los tipos de aplicación y de pruebas y el cotejo del generador. El build de prueba incluyó Go, SQL y la portada de Lenguajes. El cotejo del HTML confirmó las 132 fichas en el sitemap, sus recetas, el resaltado, los enlaces relacionados y las 16 redirecciones a rutas canónicas.

Chromium aprobó 42 casos en siete tamaños. El caso nuevo localiza en portada los diagnósticos de receptor puntero y type assertion y muestra en el lector su fase y corrección. Se repitió la portada de Lenguajes en los siete tamaños con el menú completo. La referencia del celular más estrecho muestra los 1921 conceptos del catálogo y pasó la comparación sin actualizarla. [Pruebas de Go](../../tests/ui/go.spec.ts) · [Captura del catálogo](../../tests/ui/__screenshots__/celular-pequeno/sql-languages-area.png)
