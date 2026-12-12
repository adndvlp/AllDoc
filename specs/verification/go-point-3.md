# Go · Punto 3. Bloque B2

12 de diciembre de 2026. Base `b622ee3`. [SDD de Go](../go-sdd.md)

| Grupo | Fichas |
| --- | ---: |
| Texto y Unicode | 9 |
| Arrays | 6 |
| Slices | 10 |
| Mapas | 9 |
| Punteros | 6 |
| Estructuras | 9 |
| **Total B2** | **49** |

Go suma 104 fichas entre B1 y B2. Se incorporaron 47 fichas y se integraron las dos de Slices del punto 1 con sus claves, rutas y recetas originales. El catálogo y el índice de búsqueda se generan desde el Markdown. Cada ejemplo incluye código completo y un comando de terminal. [Fuente de las fichas](../go.md)

## Evidencia TDD

Cuatro pruebas fallaron antes de escribir las fichas. Faltaban el inventario de B2, las recetas de referencia, los grupos del catálogo y los resultados de búsqueda. Las mismas pruebas pasaron con B2 generado. El buscador encuentra los seis grupos y las rutas directas de grupo conducen a «Definición». La ficha de `append` conserva su URL y tiene como fichas contiguas Slicing y `copy`. [Contrato](../../tests/go-foundation.test.mjs) · [Navegación y búsqueda](../../tests/go-navigation.test.ts)

| Receta | Salida esperada |
| --- | --- |
| UTF-8 y `range` | `5 bytes, 4 runas` y `0:C 1:a 2:f 3:é` |
| Copia de un array | `true false [4 7] [9 7]` |
| `append` con capacidad reservada | `[4 7] 2 3` |
| Slicing, memoria compartida y copia | `[9 7 5] [9 7] [4 7]` |
| Slice nil y slice vacío | `true false 0 0` |
| Mapa nil e inicializado | `true 0 0 false` y `false 4` |
| Guardar y comprobar un puntero | `true false 4` |
| Literal con campo promovido y literal explícito | `Café 4 true` |

La receta de selectores usa `Stock: 4` como clave del campo promovido y compara el resultado con `Inventario: Inventario{Stock: 4}`. El diagnóstico con `-gcflags=-lang=go1.26` confirma el requisito de Go 1.27 usando el mismo compilador. `new(expr)` indica por separado su versión mínima, Go 1.26. [Selectores en literales](https://go.dev/ref/spec#Composite_literals) · [Notas de Go 1.26](https://go.dev/doc/go1.26)

Go nativo 1.27.4 para macOS ARM64 comprobó las 106 recetas de B1 y B2 en directorios temporales. Las 104 válidas pasaron `go vet` y coincidieron en stdout, stderr y código de salida. Los dos ejemplos inválidos de B1 devolvieron la línea y el diagnóstico esperados. `gofmt -l` pasó en todos los archivos. El flujo existente de GitHub Actions repite esta comprobación en Ubuntu al subir cambios de Go. [Prueba nativa](../../tests/go-examples.native.mjs) · [Flujo de CI](../../.github/workflows/go-docs.yml)

Pasaron las 45 pruebas de código, los tipos de aplicación y de pruebas y el cotejo del generador. El build acotado a Lenguajes y SQL incluyó las 104 fichas de Go en el sitemap y 13 redirecciones. El HTML contiene las recetas, su resaltado y los enlaces relacionados.

Pasaron 42 pruebas de Chromium en siete tamaños. El recorrido nuevo busca `utf-8 range Go` desde la portada, comprueba bytes, runas e índices en la salida y abre la receta del literal que requiere Go 1.27. También pasan los recorridos de `append`, `:=`, el catálogo de Lenguajes y el árbol de SQL. [Pruebas de Go](../../tests/ui/go.spec.ts) · [Navegación compartida](../../tests/ui/sql-navigation.spec.ts)
