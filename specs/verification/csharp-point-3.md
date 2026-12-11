# C# · Punto 3. Cadenas, control de flujo, métodos y arrays

11 de diciembre de 2026. Base `72f7170`. [SDD de C#](../csharp-sdd.md#7-secuencia-de-entregas-y-tdd)

| Grupo de A2 | Fichas | Proyectos ZIP |
| --- | ---: | ---: |
| Cadenas | 14 | 14 |
| Control de flujo | 9 | 9 |
| Métodos | 11 | 11 |
| Arrays y tuplas | 10 | 11 |
| Total nuevo | 44 | 45 |

El bloque A queda cubierto con 85 fichas y 87 proyectos locales. El ejercicio de tareas usa los seis estados del SDD en orden de ID. Queda en Arrays y tuplas → Length y recorrido. Se puede encontrar con «conteo de tareas» y desde las fichas de `foreach` y firma de métodos. Cada práctica conserva `Program.cs`, `Ejemplo.csproj` y el SDK fijado en `global.json`. [Apuntes](../csharp.md) · [Ejercicio integrador y semilla](../csharp-sdd.md#ejercicio-integrador-gestor-de-tareas)

## Evidencia TDD

- **Rojo.** El inventario y el catálogo terminaban en Operadores. Faltaban el ejercicio de conteo, los oráculos de cadenas y arrays y el resultado de buscar `raw strings`. **Verde.** Las mismas aserciones pasaron con las cuatro secciones nuevas. El buscador también localiza `StringComparison.Ordinal`, `ref out in`, recursividad y `collection expressions`. [Pruebas de contenido](../../tests/csharp-foundation.test.mjs) · [Pruebas de navegación](../../tests/csharp-navigation.test.ts)
- Pasaron 38 pruebas de código y regresión y ambos chequeos de tipos. El build local de Docusaurus se limitó a C# y se cotejaron las 85 fichas, ocho rutas cortas y los SHA-256 de los 87 ZIP. Playwright descubrió 28 casos en siete tamaños.
- Los 45 proyectos nuevos pasaron de forma secuencial con Node 26.13.1 y .NET 8.0.203 en macOS arm64. Para esa comprobación se cambiaron a `net8.0` y C# 12 las copias temporales de los ZIP. Los proyectos publicados conservan C# 14 y .NET 10.0.405. Se verificaron la entrada hasta EOF con una línea inválida, los parámetros `ref`, `out` e `in`, el segmento vacío y los límites de arrays, y la recursión con caso base y rechazo de negativos. [Pruebas de los ZIP](../../tests/csharp-examples.native.mjs) · [Parámetros](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/method-parameters) · [Índices y rangos](https://learn.microsoft.com/es-es/dotnet/csharp/tutorials/ranges-indexes)
- El conteo dio 2 completadas y 4 pendientes para la semilla, 0 y 0 para el array vacío, 2 y 0 cuando todas están completadas, y 0 y 2 cuando todas están pendientes. El ZIP reproduce los cuatro casos en terminal. [Proyecto del ejercicio](../../static/practice/csharp/proyectos/arrays-y-tuplas/recorrido/contar-tareas.zip)
- El build completo, los recorridos de Playwright y la comprobación de los proyectos con el SDK fijado se ejecutan en CI. El servidor de pruebas local devuelve `EPERM`. [CI de C#](../../.github/workflows/csharp-docs.yml)

```sh
npm run prepare:csharp -- --check
node --test --test-concurrency=1 tests/csharp-foundation.test.mjs tests/csharp-navigation.test.ts tests/cpp-navigation.test.ts tests/catalog.test.ts tests/search-store.test.ts tests/c-publication.test.mjs tests/cpp-publication.test.mjs
npm run typecheck
npm run typecheck:tests
npm run test:ui -- tests/ui/csharp.spec.ts --list
```
