# C# P9 · Práctica del bloque C

La vista previa incorpora 16 recetas de patrones, delegados, LINQ, excepciones, biblioteca estándar y asincronía. Para mostrar **Probar este ejemplo**, el build exige evidencia de la fuente original y la editada en Chromium, Firefox y WebKit con la red bloqueada. Los ejemplos con archivos, HTTP, hilos y proveedores externos conservan su ejecución local. [Recetas y oráculos](../../src/practice/adapters/csharp/block-c.ts)

Las cinco recetas que incluyen los usuarios y las tareas muestran **Datos** sobre el editor con la etiqueta **Semilla original**. El programa editado determina el resultado de cada ejecución. La semilla reúne seis tareas y tres usuarios, incluido el usuario sin tareas. El puente valida la referencia de datos que corresponde a cada receta.

La matriz comprueba el filtro editado, el orden con desempate, la agrupación, el join, la ejecución diferida, JSON con la advertencia `CS8602` ubicada, una espera con `Task.Delay` y la cancelación cooperativa del informe. Las pruebas del panel comprueban también detener una espera, recuperar el editor y conservar el borrador. [Workflow del editor](../../.github/workflows/csharp-editor.yml) · [Pruebas del panel](../../tests/ui/csharp-practice.spec.ts)

**Evidencia.** La fase roja detectó que el catálogo del editor omitía las recetas de C. Pasaron las pruebas de contratos y los tipos. La comprobación con el SDK .NET 10.0.405 acreditó las 28 recetas de B y C en Chromium, Firefox y WebKit. El primer paso de UI en CI detectó que la clave de persistencia no admitía el dataset de tareas. La regresión exige que el borrador de cada receta acepte su dataset y rechace uno incompatible. [Corrida de GitHub Actions](https://github.com/adndvlp/AllDoc/actions/runs/48869921967/job/150283310900)
