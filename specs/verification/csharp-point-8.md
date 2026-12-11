# C# P8 · Apuntes del bloque C

El bloque añade 67 fichas y 68 proyectos ZIP de patrones, delegados y eventos, LINQ, excepciones y recursos, biblioteca estándar y concurrencia. El catálogo de C# alcanza 215 fichas y 220 proyectos. Los ejemplos del bloque se ejecutan en el entorno local del lector. [Temario y ejemplos](../csharp.md#patrones) · [SDD](../csharp-sdd.md)

El informe integrador usa seis tareas y tres usuarios. Comprueba el filtro por propietario, el agrupamiento por prioridad, el orden por vencimiento con desempate por ID y la salida JSON. También comprueba que Eva conserve su resultado vacío, que se rechacen cuatro cambios inválidos y que la cancelación interrumpa la consulta pendiente. [Ficha y ejemplo](../csharp.md#cancellationtoken) · [Proyecto ZIP](../../static/practice/csharp/proyectos/asincronia-y-concurrencia/cancelacion/informe-cancelable-de-tareas.zip)

La fase roja detectó las fichas ausentes, el catálogo incompleto y la falta de resultados de búsqueda. Después de generar el bloque pasaron las 30 pruebas de contenido, catálogo y búsqueda, el cotejo de los archivos generados y los tipos de la aplicación y las pruebas.

Roslyn del SDK local .NET 8.0.203 compiló y ejecutó el código de 67 proyectos ZIP y cotejó su salida estándar, sus errores y su estado de salida. La propiedad de extensión requiere C# 14 y se comprobará con el SDK .NET 10.0.405 fijado en el workflow. [Pruebas de proyectos ZIP](../../tests/csharp-examples.native.mjs) · [Workflow](../../.github/workflows/csharp-docs.yml)

Pasaron 42 pruebas de Chromium en siete tamaños, con un build temporal que incluyó la portada, el catálogo de Lenguajes y las fichas de C#. En ese mismo build se revisaron las 67 páginas nuevas, sus 68 enlaces de descarga y la identidad de cada ZIP con su archivo fuente. El build del sitio completo alcanzó el límite local de memoria y queda para el workflow. [Pruebas de navegador](../../tests/ui/csharp.spec.ts)
