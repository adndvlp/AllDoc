# C# P5 · Prueba de Roslyn y WebAssembly

El prototipo y sus comprobaciones están en el repositorio. **Decisión pendiente** hasta ejecutar la matriz en navegador y medir los presupuestos del SDD. La verificación local del motor administrado pasó. La integración con el editor público se evalúa en P6. [SDD de C#](../csharp-sdd.md#prueba-técnica-acotada-p5-gono-go)

## Evidencia local

- La fase roja detectó que faltaban la validación de entradas y el controlador del Worker. Las pruebas finales cubren límites en UTF-8, resolución de recursos, cabeceras CSP, cancelación, plazos separados, recuperación y descarte de respuestas del Worker anterior.
- El ensayo administrado compiló y ejecutó C# en macOS arm64 con el SDK .NET 8.0.203 y Roslyn 4.9.0.0 disponibles. Comprobó salida `5` y `10` tras editar, `CS0029` con rango UTF-16, excepción en ejecución, espera de `Task.Delay`, entrada y argumentos, stderr y código de salida. También comprobó el tope combinado de 64 KiB y 20 corridas alternadas.
- Pasaron 18 pruebas de código y regresión, los tipos de la aplicación y los tipos de pruebas. `npm run probe:csharp:browser -- --prepare` registró `incomplete` porque falta .NET SDK 10.0.405. El servidor local también está bloqueado por el entorno de ejecución.

## Medición en navegador

El flujo **Medir C# en navegador** se ejecuta en los pushes de `main` que afectan al prototipo. Fija .NET SDK 10.0.405, .NET 10.0.16 y Roslyn 5.0.0 para `browser-wasm`, con tres referencias de compilación y sin hilos, AOT ni trimming. Adjunta el manifiesto con hashes, dependencias y tamaños por archivo, y el informe con tiempos, tráfico, capturas y memoria lineal si está disponible. [Workflow](../../.github/workflows/csharp-browser-probe.yml) · [Roslyn 5.0.0](https://www.nuget.org/packages/Microsoft.CodeAnalysis.CSharp/5.0.0)

La primera corrida en CI compiló el prototipo y generó 206 recursos, con 14 596 235 bytes comprimidos en el inventario. Los cuatro perfiles se detuvieron al abrir `/` porque el servidor entregó el HTML como `application/octet-stream`. La prueba de regresión reprodujo la cabecera incorrecta y pasó después de corregirla a `text/html; charset=utf-8`. [Primera corrida en CI](https://github.com/adndvlp/AllDoc/actions/runs/48745188040)

La segunda corrida abrió la portada. Chromium de escritorio y móvil emulado prepararon .NET en 4,7 s y fallaron al compilar P5.1 con `Cannot wait on monitors on this runtime`. La regresión administrada confirmó que Roslyn tenía activada la compilación concurrente por defecto. El prototipo ahora la desactiva para el Worker de un solo hilo. [Segunda corrida en CI](https://github.com/adndvlp/AllDoc/actions/runs/48747277371) · [Opción de concurrencia de Roslyn](https://learn.microsoft.com/en-us/dotnet/api/microsoft.codeanalysis.compilationoptions.concurrentbuild?view=roslyn-dotnet-5.0.0)

La tercera corrida registró que `worker-src 'none'` bloqueaba `resources.mjs` en WebKit. Firefox volvió a fallar durante el arranque y Chromium agotó el plazo de preparación con la importación dinámica de `dotnet.js`. Se recuperó la importación estática que había iniciado Chromium y se acotaron `script-src` y `worker-src` a las URLs de los módulos del inventario y `resources.mjs`. Cada módulo permitido recibe la misma política con `connect-src 'none'`. Las pruebas de regresión verifican esas cabeceras y que se informe un fallo al inicializar .NET. La matriz real sigue pendiente de CI. [Tercera corrida en CI](https://github.com/adndvlp/AllDoc/actions/runs/48751030880) · [Listas de URLs de CSP](https://www.w3.org/TR/CSP3/#source-lists)

La matriz ejecuta P5.1–P5.8 en Chromium de escritorio y móvil emulado, Firefox y WebKit de escritorio. Incluye compilación offline tras preparar, bloqueo de red del Worker, aislamiento respecto al padre, recuperación tras fallo de carga, cancelación y reciclado. Chromium configura 30 Mbps mediante CDP. Firefox y WebKit usan la red del runner.

Un resultado `candidate-pending-physical-devices` indica que pasó la matriz automatizada dentro de los presupuestos observables. Safari en dispositivos Apple y Chrome en Android físico requieren evidencia propia. El informe deja la memoria de proceso sin valor cuando el navegador no la expone. La revisión de avisos de todas las dependencias distribuidas queda ligada al manifiesto de la compilación real. [Licencia MIT de Roslyn](https://github.com/dotnet/roslyn/blob/main/License.txt) · [Licencias y avisos de .NET](https://github.com/dotnet/core/blob/main/license-information.md)
