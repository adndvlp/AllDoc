# C# P7 · Práctica del bloque B

La ampliación propone doce recetas concretas de clases, interfaces, records, genéricos, colecciones y algoritmos. El proyecto del gestor de tareas y las demás variantes siguen disponibles como recetas locales. [Selección y ediciones](../../src/practice/adapters/csharp/block-b.ts) · [SDD](../csharp-sdd.md)

El workflow ejecuta el original y una edición de cada receta en el Worker de Roslyn, con la red desactivada tras preparar .NET. Cada caso coteja stdout, stderr y código de salida, o el ID, la severidad y la línea del error esperado. Las restricciones genéricas comprueban `CS0452` y luego la salida del código corregido. Chromium, Firefox y WebKit aportan 72 comprobaciones en conjunto.

El build de la vista previa verifica la huella del informe contra las fuentes, las reglas de edición y el paquete preparado. Habilita cada receta con evidencia coincidente de ambas variantes en los tres motores. El resto conserva el enlace y el ZIP local. La referencia adicional `System.Collections.dll` habilita `List`, `Dictionary` y el recorrido del árbol. La versión del entorno se actualiza y las claves de borrador se conservan.

**Evidencia local.** La fase roja detectó la ausencia del perfil en una ficha de records. Pasaron la resolución de recetas, el rechazo de evidencia incompleta y los tipos. Roslyn local ejecutó 11 originales y sus ediciones con el SDK .NET 8 instalado. El ejemplo de `field` y la matriz real requieren el SDK fijado de CI. Playwright descubrió 26 casos del panel y regresiones, incluida la colección editada y la variante acreditada de restricciones. [Workflow](../../.github/workflows/csharp-editor.yml)
