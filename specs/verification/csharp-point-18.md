# C# P18 · Auditoría final

Verificación del 11 de diciembre de 2026 sobre `8424614` y los cambios de cierre. C# reúne 28 grupos, 305 fichas, 29 rutas cortas, 311 recetas y 250 ZIP. La auditoría coteja las rutas del sitemap, enlaces relacionados, instrucciones locales y los SHA-256 de las descargas con el temario. `CSHARP_PUBLICATION_REPORT` permite guardar una matriz con la ruta, ZIP, versión, resultado y disponibilidad de cada receta. [Temario](../csharp.md) · [Auditoría](../../scripts/verify-csharp-publication.mjs)

## Casos de regresión

| Fase roja | Corrección |
| --- | --- |
| Las cuatro primeras recetas del editor podían habilitarse sin repetir la matriz de los tres motores. | Las 32 recetas requieren evidencia vigente para su código original y editado, ligada a las fuentes y al manifiesto del compilador. |
| Un navegador sin Worker mostraba los dos controles de práctica. | Los controles aparecen solo tras comprobar las capacidades del navegador. La ficha conserva el código, instrucciones y ZIP. |
| La ruta del iframe tenía dos bloques de cabeceras y fallaba la auditoría que coteja CSP y caché. | Se genera un bloque único con CSP y `Cache-Control: no-store`. |
| El ZIP de Compose declaraba `ASPNETCORE_URLS`, pero Kestrel escuchaba en el puerto 5050 de `appsettings.json`. | El Dockerfile usa `URLS` para que el proceso escuche en el puerto 8080 del contenedor. La prueba nativa toma la variable del ZIP y verifica el enlace, HTTP, SQLite y el reinicio. [Precedencia de configuración de ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/?view=aspnetcore-10.0#host-variables) |

## Ejecución y distribución

- SDK .NET 10.0.405, runtime .NET 10.0.16 y Roslyn 5.0.0. Las 32 recetas pasaron con el código original y editado en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. Fueron 192 comprobaciones de compilación y ejecución sin red tras preparar el editor, más 36 casos de sugerencias semánticas. La sugerencia más lenta registró 245 ms frente al máximo de 750 ms. [Matriz del editor](../../scripts/verify-csharp-recipes.mjs)
- La vista previa integra 218 archivos de C# y verifica los hashes del manifiesto, los dos orígenes locales, CSP, caché y carga diferida. La compilación para publicación incluye las recetas y los ZIP y excluye el runtime. Las recetas de C# 15 usan su SDK en el entorno local. [Verificación de C# 15](csharp-point-17.md)
- Pasaron 72 pruebas de código, los tipos de aplicación y de pruebas, el cotejo del temario y la auditoría de los builds acotados. La suite del editor aprobó 56 casos en cinco perfiles, incluidos SQLite y Rust, la salida por teclado al 200 % de texto y las descargas en navegadores sin Worker. [Pruebas del editor](../../tests/ui/csharp-practice.spec.ts)
- Pasaron 91 casos de las fichas en siete tamaños de Chromium. Incluyeron rutas canónicas, búsqueda, favoritos, diagnósticos, navegación por teclado y descarga de proyectos. [Pruebas de apuntes](../../tests/ui/csharp.spec.ts)
- Las cuatro licencias y avisos de terceros de .NET y Roslyn se entregan con el runtime de vista previa. El empaquetado verifica los SHA-256 y exige revisar los avisos si cambia la versión de alguno de los componentes. [Manifiesto de licencias](../csharp/browser-probe/licenses/manifest.json) · [Licencias y avisos de .NET](https://github.com/dotnet/core/blob/main/license-information.md) · [Roslyn 5.0.0 en NuGet](https://www.nuget.org/packages/Microsoft.CodeAnalysis.CSharp/5.0.0)
- El build de los workflows de C# renderiza Lenguajes y las fichas de C#, SQL y Rust que necesitan sus pruebas. El anterior se canceló mientras generaba el sitio completo. La vista previa registra las aserciones fallidas como anotaciones de GitHub y guarda el informe de Playwright. [Configuración de la verificación](../csharp/verification.config.mjs) · [Corrida cancelada](https://github.com/adndvlp/AllDoc/actions/runs/48915100426) · [Workflow del editor](../../.github/workflows/csharp-editor.yml)

## Presupuesto del motor

`npm run probe:csharp:browser` aprobó P5.1–P5.8 en macOS ARM64. La medición fría va desde abrir la página del prototipo hasta que el motor queda listo. La transferencia se midió con el servidor local con gzip y una sesión de navegador nueva. Los 206 recursos del manifiesto suman 41 475 443 bytes sin comprimir.

| Perfil | Red | Carga fría | Bytes en frío | Compilación tras preparar |
| --- | --- | ---: | ---: | ---: |
| Chromium escritorio | 30 Mbps simulados | 4,37 s | 14 577 704 | 13,2 ms |
| Chromium Pixel 7 emulado | 30 Mbps simulados | 4,32 s | 14 577 704 | 12,6 ms |
| Firefox escritorio | Sin limitación artificial | 0,98 s | 14 580 428 | 17 ms |
| WebKit escritorio | Sin limitación artificial | 0,71 s | 14 580 428 | 11 ms |

La memoria lineal observada alcanzó 119 275 520 bytes. Los cuatro perfiles cumplieron el presupuesto medido de transferencia, compilación y memoria lineal. Chromium cumplió también el tiempo presupuestado a 30 Mbps. En la preparación con caché, Chromium dejó tres tamaños indeterminados por perfil, registrados por separado. El informe local incluye la traza de recursos, reinicio del Worker, límites de salida, cancelación y recuperación. [Prueba del presupuesto](../../scripts/probe-csharp-browser.mjs)

## Estado de publicación y CI

- El sitio público devolvió HTTP 404 en la ficha de Fundamentos y el origen de práctica en el iframe de C#. La auditoría quedó incorporada al CI antes de publicar y comprueba en producción las fichas, los ZIP y la ausencia del runtime de vista previa. [Workflow de publicación](../../.github/workflows/deploy.yml)
- Pasaron el build de apuntes, Windows Forms y Compose en el CI de `761ab4a`. El laboratorio de SQL Server y la matriz de C# 15 ya habían pasado. [Apuntes](https://github.com/adndvlp/AllDoc/actions/runs/48918524330) · [Windows Forms y Compose](https://github.com/adndvlp/AllDoc/actions/runs/48918524312) · [SQL Server](https://github.com/adndvlp/AllDoc/actions/runs/48905757363) · [C# 15](https://github.com/adndvlp/AllDoc/actions/runs/48915100531)
- El editor sigue restringido a vista previa local. Quedan fuera de esta verificación los dispositivos Android e iOS físicos, la memoria total del proceso y la entrega del runtime C# desde un CDN. Los proyectos de ASP.NET Core, SQL Server, WinForms, interoperabilidad nativa y C# 15 se ofrecen para ejecución en el entorno indicado por su receta.

## Correcciones tras el CI de `761ab4a`

- La prueba nativa reproducía la salida incorrecta de `leer-nombre` porque enviaba entrada y argumentos vacíos. Con el SDK 10.0.405 pasó al usar los datos declarados por la receta para las versiones original y editada. Pasaron las 32 recetas y los 12 oráculos de sugerencias con Roslyn del SDK. [Corrida que falló](https://github.com/adndvlp/AllDoc/actions/runs/48918524322) · [Prueba nativa](../../tests/csharp-probe-managed.native.mjs)
- El atajo de Firefox falló en 2 de 10 repeticiones locales. La traza confirmó que el cursor estaba en el prefijo y que Roslyn devolvía el resultado después del plazo de 1 s, con un máximo observado de 2,02 s. Se reprodujo la demora al resolver variables locales. El Worker inicializa las consultas de miembros y de variables antes de anunciar que está listo. [Fallo de Firefox en GitHub Actions](https://github.com/adndvlp/AllDoc/actions/runs/48918524341/job/150451554813) · [Preparación del Worker](../csharp/browser-probe/web/worker.mjs)
- Pasaron las 32 recetas y las 36 comprobaciones de autocompletado sin red en Chromium, Firefox y WebKit. Las sugerencias se miden antes de la primera ejecución. La primera de Firefox tardó 19 ms y la más lenta de toda la matriz, 251 ms, frente al presupuesto de 750 ms. [Matriz](../../scripts/verify-csharp-recipes.mjs)
- Pasaron las 10 repeticiones del atajo de Firefox en el editor integrado, sin reintentos. La prueba reemplaza el sufijo con Enter, comprueba los miembros de una lista y verifica que el código no se ejecutó. Queda por confirmar el resultado de estas correcciones en el CI de Linux. [Prueba de interfaz](../../tests/ui/csharp-practice.spec.ts)
- Pasaron 15 pruebas de código y las cuatro mediciones P5 del runtime actualizado. Con 30 Mbps simulados, Chromium quedó listo en 5,53 s en escritorio y 5,41 s en el móvil emulado frente al presupuesto de 10 s. La memoria lineal máxima siguió en 119 275 520 bytes. [Prueba del presupuesto](../../scripts/probe-csharp-browser.mjs)
