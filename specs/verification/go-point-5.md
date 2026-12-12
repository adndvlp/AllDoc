# Go · Punto 5. Genéricos e iteradores

12 de diciembre de 2026. Base `67e44f9`. [SDD de Go](../go-sdd.md)

Las 11 fichas nuevas completan B3. Go suma 143 fichas en Lenguajes. Genéricos incluye 14 recetas de terminal sobre parámetros de tipo, conjuntos de tipos, `any`, `comparable`, uniones, inferencia, tipos, alias, receptores, métodos e iteradores. [Fuente de las fichas](../go.md)

## Evidencia TDD

Cuatro pruebas fallaron antes de generar las fichas. Faltaban el inventario de Genéricos, los ejemplos y sus versiones mínimas, el grupo en el catálogo y resultados de búsqueda por sintaxis o diagnóstico. Las mismas pruebas pasaron con el contenido generado. [Contrato](../../tests/go-foundation.test.mjs) · [Navegación y búsqueda](../../tests/go-navigation.test.ts)

| Caso | Resultado esperado |
| --- | --- |
| Restricción de enteros | El compilador rechaza `sumar(2.5, 3.5)` con `float64 does not satisfy Cuenta`. La llamada corregida imprime `7`. |
| Instanciación e inferencia | La llamada con `int` explícito y la que infiere `string` imprimen `4 Café`. La inferencia dentro del literal imprime `4 unidades`. |
| Alias genérico | La asignación al tipo original y la igualdad imprimen `Café true`. |
| Método genérico y función alternativa | Cada receta transforma el entero y escribe `4 unidades`. |
| Iterador | El `break` hace que `yield` devuelva `false`. La salida es `4`, `7` y `visitados: 2`. |

Los ejemplos distinguen los métodos de tipos genéricos, disponibles desde Go 1.18, de los métodos con parámetros de tipo propios, que requieren Go 1.27. La receta equivalente con una función genérica tiene como requisito Go 1.18. [Declaraciones de métodos](https://go.dev/ref/spec#Method_declarations) · [Métodos genéricos](https://go.dev/blog/generic-methods)

Go nativo 1.27.4 en macOS ARM64 verificó 150 recetas en directorios temporales. Pasaron 144 ejecuciones válidas y se comprobaron cuatro rechazos de compilación y dos diagnósticos de ejecución intencionales. La prueba cotejó stdout, stderr, estado, `gofmt` y `go vet` según el tipo de receta. [Prueba nativa](../../tests/go-examples.native.mjs)

| Receta | Modo de lenguaje aceptado | Rechazo verificado |
| --- | --- | --- |
| Inferencia a partir de argumentos | Go 1.18 | |
| Inferencia de una función dentro de un literal | Go 1.27 | |
| Alias genérico | Go 1.24 | |
| `range` sobre un iterador | Go 1.23 | Go 1.22 |
| Método con sus propios parámetros de tipo | Go 1.27 | Go 1.26 |
| Función genérica alternativa | Go 1.18 | |

Los modos de la tabla se ejecutaron con `-gcflags=-lang=go<versión>` en Go 1.27.4. Para alias e inferencia en literales, las versiones mínimas se basan en las notas oficiales. El compilador instalado también acepta muestras de esas sintaxis en modos anteriores. [Go 1.23](https://go.dev/doc/go1.23) · [Go 1.24](https://go.dev/doc/go1.24) · [Go 1.27](https://go.dev/blog/go1.27)

Pasaron 49 pruebas de código, los tipos de aplicación y de pruebas y el cotejo del generador. El build acotado a Lenguajes y SQL confirmó las 143 fichas en el sitemap y 17 redirecciones. Se comprobó el HTML de las recetas, el resaltado, las instrucciones de terminal y sus enlaces relacionados.

Pasaron 49 casos de Chromium en siete tamaños. El recorrido nuevo encuentra `float64 does not satisfy Cuenta` en la búsqueda, muestra el diagnóstico y el resultado corregido, y comprueba los requisitos de las dos formas de transformar la caja. La referencia del celular más estrecho muestra 1932 conceptos en Lenguajes y pasó la comparación con la captura guardada. [Pruebas de Go](../../tests/ui/go.spec.ts) · [Captura del catálogo](../../tests/ui/__screenshots__/celular-pequeno/sql-languages-area.png)
