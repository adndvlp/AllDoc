# C# P10 · Sugerencias del editor

El modo básico ofrece palabras clave, fragmentos y las operaciones de consola conocidas. Reemplaza la palabra completa cuando el cursor está en medio y evita sugerencias dentro de comentarios, cadenas y literales crudos. Ctrl+Espacio abre el menú, Enter inserta la opción y Tab permite salir del editor.

El modo semántico usa el mismo Worker y las mismas referencias que el compilador de la práctica. Roslyn resuelve el tipo del receptor y los símbolos en alcance. La respuesta incluye el rango UTF-16 y la identidad de la revisión solicitada. El editor descarta respuestas obsoletas. [Analizador](../../specs/csharp/browser-probe/ProbeCompletion.cs) · [Casos](../../specs/csharp/browser-probe/completion-cases.json)

CI mide diez consultas con la red bloqueada, después de preparar el motor, en Chromium, Firefox y WebKit. La vista previa muestra **Sugerencias semánticas verificadas** cuando una evidencia vigente registra cada caso correcto y una respuesta de hasta 750 ms en los tres motores. Si la evidencia falta o supera ese plazo, queda disponible el modo básico. [Workflow](../../.github/workflows/csharp-editor.yml)

**Evidencia local.** Las pruebas rojas reprodujeron sugerencias dentro de un literal crudo y después de un receptor desconocido separado por un salto de línea. Roslyn del SDK .NET 8.0.203 pasó los diez casos, incluida la inferencia de `List<int>` y el descarte de variables fuera de alcance. Chromium a 390 px confirmó Ctrl+Espacio, Enter, Tab y el reemplazo en medio de la palabra sobre CodeMirror, con un emoji en la línea anterior. La medición del motor WebAssembly y la prueba del panel completo quedan pendientes en CI con .NET 10.0.405.
