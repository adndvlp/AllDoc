# C# · Punto 2. Fundamentos, tipos y operadores

11 de diciembre de 2026. Base `915e823`. [SDD de C#](../csharp-sdd.md#7-secuencia-de-entregas-y-tdd)

| Grupo de A1 | Fichas | Proyectos ZIP |
| --- | ---: | ---: |
| Fundamentos | 9 | 9 |
| Tipos y variables | 19 | 20 |
| Operadores | 13 | 13 |
| Total | 41 | 42 |

La entrada corta de C# abre Fundamentos. Las rutas de Tipos y variables y de Referencias anulables conservan su identidad. El catálogo y el buscador llevan a las fichas publicadas y los enlaces conectan la división entera, las conversiones y el diagnóstico de asignación. Las recetas locales comparten `Ejemplo.csproj` y cada ZIP incluye el proyecto, el código y el SDK .NET 10.0.405 fijado. [Apuntes](../csharp.md) · [Proyecto común](../csharp/Ejemplo.csproj) · [SDK fijado](../csharp/global.json)

## Evidencia TDD

- **Rojo.** El inventario y el catálogo solo reconocían dos fichas. Las comprobaciones de `CS0029`, las nuevas búsquedas y la entrada de Fundamentos fallaron. Tras incorporar el bloque A1, agregar el tipo `string` expuso que el buscador le daba prioridad para la consulta `string?`. La coincidencia literal con la anotación ahora tiene prioridad, y la consulta `string` mantiene el resultado del tipo. [Pruebas de contenido](../../tests/csharp-foundation.test.mjs) · [Pruebas de navegación](../../tests/csharp-navigation.test.ts)
- **Verde local.** Pasaron 36 pruebas de código y regresión y ambos chequeos de tipos en macOS arm64 con Node 26.13.1. Un build de Docusaurus acotado a C# cotejó las 41 fichas, cuatro rutas cortas y 42 ZIP, incluidos los bytes descargables y la ausencia de práctica integrada en el HTML.
- Con .NET 8.0.203 se verificaron los 42 proyectos de forma secuencial. Se cambiaron a `net8.0` y C# 12 solamente las copias temporales. El código de los apuntes conservó su configuración para .NET 10. El ejemplo de `Main` detectó un `using System` ausente y pasó al repetirlo después de añadir la importación. El caso de consola leyó `Ana` por stdin y conservó `aula norte` como un solo argumento.
- La conversión produjo `42` y `-3`. La división mostró `2`, `1`, `-2`, `-1` y `2.5`. `CS0029` impidió la compilación en `Program.cs:3` y `CS8602` apareció como advertencia en `Program.cs:9`. Las dos correcciones volvieron a compilar sin sus respectivos diagnósticos. [Conversiones](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/numeric-conversions) · [División](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/arithmetic-operators) · [CS0029](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/cs0029) · [CS8602](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/nullable-warnings)
- El CI del punto 1 compiló sus tres ZIP con .NET 10.0.405. En Playwright, el texto `Ejemplo.csproj` coincidía con el control desplegable y con el título del bloque de código. La prueba ahora abre el `summary` y comprueba el código dentro de ese desplegable. Playwright descubrió 21 casos en siete tamaños. Quedan pendientes la ejecución de estos casos y la comprobación de los 42 ZIP con el SDK fijado en el CI de este cambio. El entorno local devuelve `EPERM` al abrir el servidor de pruebas. [CI del punto 1](https://github.com/adndvlp/AllDoc/actions/runs/48732896260/job/149806214973) · [Verificación de C#](../../.github/workflows/csharp-docs.yml)

```sh
npm run prepare:csharp -- --check
node --test --test-concurrency=1 tests/csharp-foundation.test.mjs tests/csharp-navigation.test.ts tests/cpp-navigation.test.ts tests/catalog.test.ts tests/search-store.test.ts tests/c-publication.test.mjs tests/cpp-publication.test.mjs
npm run typecheck
npm run typecheck:tests
npm run test:ui -- tests/ui/csharp.spec.ts --list
```
