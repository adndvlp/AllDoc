# C# · Punto 1. Inventario, contrato y referencias anulables

11 de diciembre de 2026. Base `bb1a44c`. [SDD de C#](../csharp-sdd.md)

El inventario del SDD contiene 28 grupos y 305 fichas previstas. La prueba comprueba el bloque, el orden de los prerrequisitos, la primera ficha «Definición» y la unicidad de las claves. Los bloques A–F prevén 85, 63, 67, 36, 46 y 8 fichas respectivamente. La guía de Microsoft Learn respalda las reglas del lenguaje, C# Ya aporta la secuencia didáctica y las referencias de ASP.NET Core y arquitectura se reservan para los proyectos posteriores. [Inventario de fuentes](../csharp-sdd.md#inventario-de-las-fuentes-y-destino-editorial) · [Árbol previsto](../csharp-sdd.md#2-temario-y-dependencias)

Se publican dos fichas del grupo Tipos y variables. La identidad lógica de Referencias anulables es `lenguajes/csharp/tipos-y-variables/nullable-referencia`. Su ruta es `/apuntes/lenguajes/csharp/tipos-y-variables/nullable-referencia`. Las entradas cortas de C# y del grupo llevan a la ficha de definición publicada. El catálogo, el sidebar, la búsqueda, favoritos y recientes comparten esa identidad. [Fuente publicable](../csharp.md)

El generador conserva la estructura común de grupos, fichas y recetas. Cada ejemplo muestra `Program.cs`, los pasos de terminal, la configuración `Ejemplo.csproj` y el `global.json` del ZIP. Los proyectos declaran C# 14, .NET 10, `Nullable` habilitado y SDK `10.0.405` exacto. La receta de diagnóstico describe una advertencia de compilación con su ID y línea, y ofrece **Ejecutar en tu entorno**. [Versión del lenguaje](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-versioning) · [SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) · [CS8602](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/compiler-messages/nullable-warnings)

## Evidencia TDD

- **Rojo.** El catálogo devolvía `undefined` para C# y `CS8602` carecía de ficha. Las mismas comprobaciones pasaron al registrar la herramienta, sus rutas y sus términos de búsqueda. Las pruebas también cubren `C Sharp`, `CSharp`, `string?`, `?.` y `??`, y comprueban que dos visitas a la misma ruta producen un solo reciente. [Pruebas de navegación](../../tests/csharp-navigation.test.ts)
- **Verde.** Pasaron 34 pruebas dirigidas con Node 26.13.1 en macOS arm64, los dos chequeos de tipos y la regeneración verificable de las fichas de C#, C y C++. Los casos negativos comprueban Definición, claves, rutas internas y la configuración de compilación. [Pruebas de contenido](../../tests/csharp-foundation.test.mjs)
- Docusaurus compiló y renderizó ambas fichas en un build local acotado a C#. La auditoría comprobó el sitemap, las dos redirecciones, el resaltado de C#, XML y JSON, la referencia, el diagnóstico con línea y los SHA-256 de los tres ZIP. El HTML inicial carece de un panel o botón de práctica de C#.
- Las fuentes de los tres ejemplos se compilaron con el SDK disponible, .NET 8.0.203, cambiando a `net8.0` y C# 12 solo en archivos temporales. Las recetas imprimieron `12`, y `0` seguido de `3`. La compilación del ejemplo diagnóstico emitió `CS8602` en `Program.cs:9` y la advertencia desapareció tras aplicar `?.` y `??`. La compilación de los ZIP con su SDK publicado y los recorridos de Playwright quedan en CI. El servidor local está bloqueado por `EPERM` y el CDN de .NET falla al resolver DNS en este entorno. [Verificación de proyectos](../../tests/csharp-examples.native.mjs) · [CI de apuntes](../../.github/workflows/csharp-docs.yml)

```sh
npm run prepare:csharp -- --check
npm run prepare:c -- --check
npm run prepare:cpp -- --check
npm run typecheck
npm run typecheck:tests
node --test --test-concurrency=1 tests/csharp-foundation.test.mjs tests/csharp-navigation.test.ts tests/cpp-navigation.test.ts tests/catalog.test.ts tests/search-store.test.ts tests/c-publication.test.mjs tests/cpp-publication.test.mjs
npm run test:ui -- tests/ui/csharp.spec.ts --list
```
