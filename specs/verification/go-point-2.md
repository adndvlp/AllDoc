# Go · Punto 2. Bloque B1

12 de diciembre de 2026. Base `58b9038`. [SDD de Go](../go-sdd.md)

| Grupo | Fichas |
| --- | ---: |
| Fundamentos | 9 |
| Variables y constantes | 9 |
| Tipos | 9 |
| Operadores | 7 |
| Control de flujo | 11 |
| Funciones | 10 |
| **Total B1** | **55** |

Las dos fichas de Slices de la entrega anterior siguen disponibles. Las 57 fichas comparten el catálogo, el menú y el índice de búsqueda. Cada receta ofrece el archivo `main.go`, el comando de terminal y el resultado esperado. [Fuente de las fichas](../go.md) · [Especificación de Go](https://go.dev/ref/spec)

## Evidencia TDD

- **Rojo.** Cuatro comprobaciones fallaron con las fichas del punto 1. Faltaban las claves de B1, las recetas de `:=` y de división, los grupos en Lenguajes y la ficha correspondiente al buscar `:=`. Las mismas comprobaciones pasaron al generar el contenido de B1. [Contrato](../../tests/go-foundation.test.mjs) · [Navegación y búsqueda](../../tests/go-navigation.test.ts)
- **Go nativo.** Go 1.27.4 en macOS ARM64 verificó 59 recetas en directorios temporales. `gofmt -l` confirmó el formato de los 59 archivos. La prueba comprobó stdout, stderr y código de salida en 57 ejecuciones válidas, y línea y mensaje en dos compilaciones rechazadas. También ejecutó el binario del ejemplo de `go build`. El entorno de prueba desactiva la resolución de dependencias externas. [Prueba nativa](../../tests/go-examples.native.mjs)

| Receta | Código | stdout | stderr |
| --- | ---: | --- | --- |
| Volver a declarar con `:=` | 1 | Vacío | `main.go:7` y `no new variables on left side of :=` |
| Asignar con `=` | 0 | `7\n` | Vacío |
| Variable declarada sin uso | 1 | Vacío | `main.go:4` y `declared and not used: existencias` |
| Usar la variable declarada | 0 | `4\n` | Vacío |
| División entera y decimal | 0 | `2 -2 1 2.5\n` | Vacío |

Pasaron 43 pruebas de catálogo, navegación, contrato y búsqueda, los tipos de aplicación y de pruebas y `npm run prepare:go -- --check`. El flujo de GitHub Actions queda configurado para comprobar la fuente y las recetas con Go 1.27.4 en Ubuntu cuando se suban cambios de Go. [Flujo de CI](../../.github/workflows/go-docs.yml)

El build acotado a Lenguajes y SQL produjo 57 fichas de Go en el sitemap y ocho redirecciones a las rutas canónicas. La revisión del HTML comprobó los enlaces relacionados, el resaltado y los comandos de terminal de cada receta.

Pasaron 49 casos de Chromium en los siete tamaños del proyecto. El recorrido de Go buscó `:=` en portada, abrió su ficha y consultó el diagnóstico y la salida corregida. También pasaron la navegación por el catálogo, la ruta de `append`, su favorito y los recorridos compartidos de SQL. Se revisó la captura del catálogo de Lenguajes que cambió en el tamaño más estrecho. Sobre el build definitivo pasaron de nuevo los siete casos de `:=` y la comparación de esa captura con la referencia guardada. [Pruebas de Go](../../tests/ui/go.spec.ts) · [Regresión de SQL](../../tests/ui/sql-navigation.spec.ts) · [Captura](../../tests/ui/__screenshots__/celular-pequeno/sql-languages-area.png)
