# C# · Punto 4. Tipos, colecciones y gestor de tareas

11 de diciembre de 2026. Base `f27a438`. [SDD de C#](../csharp-sdd.md#7-secuencia-de-entregas-y-tdd)

| Grupo de B | Fichas nuevas | Proyectos ZIP nuevos |
| --- | ---: | ---: |
| Clases y objetos | 16 | 16 |
| Herencia e interfaces | 12 | 13 |
| Struct, enum y records | 8 | 8 |
| Genéricos | 6 | 7 |
| Colecciones | 12 | 12 |
| Estructuras y algoritmos | 9 | 9 |
| Total | 63 | 65 |

Los bloques A y B suman 148 fichas y 152 proyectos locales. El gestor se encuentra en Herencia e interfaces → Composición e inyección por constructor. `ReporteTareas` recibe `ITodoService`, el servicio en memoria valida `UserId` y los títulos, y un `SortedDictionary<int, TodoItem>` mantiene el orden por ID y rechaza duplicados. La semilla incluye los tres usuarios y las seis tareas del SDD. [Apuntes](../csharp.md) · [Proyecto del gestor](../../static/practice/csharp/proyectos/herencia-e-interfaces/composicion/gestionar-tareas-en-memoria.zip)

## Evidencia TDD

- **Rojo.** El catálogo terminaba en Arrays y tuplas. Faltaban el gestor, el oráculo de despacho virtual y las rutas de genéricos, colecciones y árboles. **Verde.** Las mismas pruebas pasaron con el inventario completo de B y las recetas locales. [Pruebas de contenido](../../tests/csharp-foundation.test.mjs) · [Pruebas de navegación](../../tests/csharp-navigation.test.ts)
- El gestor confirmó cuatro pendientes con IDs `1,3,4,6`, dos de Ana, una vencida, 9.5 horas pendientes y cero tareas de Eva. La consulta del ID 99 devolvió ausencia. También verificó el título repetido, la fecha faltante y el empate de fecha. Los intentos de agregar un ID duplicado, un propietario inexistente y un título vacío conservaron las seis tareas originales.
- El despacho eligió la implementación derivada. Las pruebas distinguieron la copia de un `struct`, la igualdad de dos records y la referencia compartida tras `with`. Pasar `int` a `where T : class, new()` produjo `CS0452` en la línea 3. El árbol devolvió `2,4,6,8,12` en inorden y `8,4,2,6,12` en preorden. [Records](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record) · [Restricciones de genéricos](https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/generics/constraints-on-type-parameters)
- Pasaron 41 pruebas de código y regresión y ambos chequeos de tipos. El build local acotado a C# cotejó 148 fichas, 14 rutas cortas y los SHA-256 de los 152 ZIP. Playwright encontró 35 casos en siete tamaños.
- Pasaron 64 proyectos con el SDK local .NET 8.0.203, en serie y cambiando la configuración a `net8.0` y C# 12 solo en copias temporales. La receta de `field` requiere C# 14 y se comprobará en CI junto con los demás proyectos usando el SDK .NET 10.0.405 fijado. Quedan pendientes el build completo y los recorridos de Playwright. El servidor local devuelve `EPERM`. [Palabra contextual `field`](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/field) · [CI de C#](../../.github/workflows/csharp-docs.yml)

```sh
npm run prepare:csharp -- --check
node --test --test-concurrency=1 tests/csharp-foundation.test.mjs tests/csharp-navigation.test.ts tests/cpp-navigation.test.ts tests/catalog.test.ts tests/search-store.test.ts tests/c-publication.test.mjs tests/cpp-publication.test.mjs
npm run typecheck
npm run typecheck:tests
npm run test:ui -- tests/ui/csharp.spec.ts --list
```
