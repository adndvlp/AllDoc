# C# P17 · Versiones del lenguaje

Se añadieron ocho fichas y el catálogo de C# llegó a 305. Los ejemplos de las seis novedades estables usan SDK .NET 11.0.101 con C# 15.0. Las recetas base usan SDK .NET 10.0.405 y C# 14.0. Los ejemplos se descargan con su propio `global.json` y se ejecutan en el entorno local. [Apuntes](../csharp.md#versiones-del-lenguaje) · [Novedades de C# 15](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15) · [SDK .NET 11](https://dotnet.microsoft.com/en-us/download/dotnet/11.0)

## Fase roja

El 11 de diciembre de 2026 fallaron las pruebas de inventario, descarga y búsqueda porque faltaba el grupo `versiones`. La primera corrida de compilación también mostró que el modo C# 14 interpreta la declaración `union` como sintaxis inválida. El caso de la interfaz estática distinguió el diagnóstico del SDK 11 del que emite el SDK 10. Se corrigieron las expectativas con los diagnósticos de los compiladores fijados.

## Fase verde

- En macOS ARM64, los cinco ejemplos autónomos compilaron desde sus ZIP con C# 15 y produjeron las salidas especificadas. El mismo SDK con `LangVersion=14.0` los rechazó. El compilador emitió `CS1001` en la declaración `union` y `CS9327` en los otros cuatro casos. También se comprobó el rechazo del mismo código con SDK 10.0.405 y destino net10.0. [Pruebas nativas](../../tests/csharp-examples.native.mjs)
- La aplicación de destino net11.0 compiló y ejecutó el método estático concreto de la biblioteca netstandard2.0. Imprimió `240`. Al compilar la biblioteca con C# 14, el SDK 11.0.101 emitió `CS9327` y el SDK 10.0.405 emitió `CS8652`. Las cinco comprobaciones de la base C# 14 pasaron, incluidos `CS8304` y las regresiones de nullable, colecciones y bloques de extensión. [Prueba de la biblioteca](../../tests/csharp-static-interfaces.native.mjs) · [Proyecto](../../examples/csharp/interfaces-estaticas/README.md)
- Pasaron 51 pruebas de contenido y navegación, el cotejo de archivos generados y ambos chequeos de tipos. El build acotado a C# renderizó las fichas nuevas. Chromium aprobó 28 casos en siete tamaños, incluidos los ejemplos versionados, la descarga de la unión y la navegación del catálogo. [Pruebas del sitio](../../tests/ui/csharp.spec.ts)

GitHub Actions instala ambos SDK fijados y repite las seis comprobaciones de las novedades cuando cambia su material en `main`. [Workflow](../../.github/workflows/csharp-versions.yml)
