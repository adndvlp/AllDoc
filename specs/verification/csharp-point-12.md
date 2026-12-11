# C# P12 · Metaprogramación, memoria e interoperabilidad

El bloque D2 incorpora ocho fichas de metaprogramación y nueve de memoria e interoperabilidad en el orden del SDD. Los ejemplos se ejecutan localmente con el SDK .NET 10.0.405. La ficha de punteros habilita `AllowUnsafeBlocks` en su proyecto descargable. [Temario](../csharp.md#metaprogramación) · [SDD](../csharp-sdd.md)

La fase roja del 11 de diciembre de 2026 detectó las dos secciones ausentes, las recetas sin resultados y las rutas que el buscador todavía no devolvía. Después de generar las fichas pasaron 32 pruebas de contenido, navegación y catálogo, los dos chequeos de tipos y el cotejo reproducible de los ZIP.

En macOS ARM64 se ejecutaron las 14 recetas de un solo programa con el SDK fijado. Se comprobó la salida de reflexión, `Span<T>` y `Memory<T>`, el diagnóstico `CS8352` al devolver una referencia `scoped` y la emisión de documentación XML. [Pruebas nativas](../../tests/csharp-examples.native.mjs)

También se extrajeron y ejecutaron los tres proyectos completos. Roslyn encontró el método `Contar`, devolvió `CS1002` para el código incompleto, generó la etiqueta `tareas` y emitió `ALLDOC001` para el método temporal. P/Invoke compiló y cargó el `.dylib` de prueba y devolvió `2 + 3 = 5`. El binario publicado con Native AOT imprimió `Suma: 5` y `Código dinámico: False`. [Prueba de los proyectos](../../tests/csharp-advanced.native.mjs)

El build local incluyó C#, la portada y el catálogo de Lenguajes. Las 17 fichas renderizaron, y cada enlace sirvió los mismos bytes de su ZIP generado. Pasaron 21 casos de Chromium en siete tamaños que cubren el catálogo y las descargas de P/Invoke y `todo-console`. [Pruebas de interfaz](../../tests/ui/csharp.spec.ts)

El workflow de C# avanzado ejecuta los tres proyectos descargados en runners de Linux, macOS y Windows. La verificación local de esta entrega corresponde a macOS ARM64. [Matriz nativa](../../.github/workflows/csharp-advanced.yml)
