# C# P16 · Windows Forms, arquitectura y despliegue

Se añadieron 19 fichas y el catálogo de C# llegó a 297. Las recetas de arquitectura enlazan los apuntes existentes de ASP.NET Core, Identity, acceso a datos y pruebas. Los ZIP incluyen un formulario de escritorio y un despliegue local de la misma aplicación `todo-web`. [Windows Forms](../csharp.md#windows-forms) · [Arquitectura y despliegue](../csharp.md#arquitectura-y-despliegue)

## Pruebas ejecutadas

El 11 de diciembre de 2026, las tres pruebas iniciales fallaron por los grupos ausentes, los proyectos sin empaquetar y la búsqueda sin ruta para `Button PerformClick`. Pasaron 49 pruebas de contenido y navegación, ambos chequeos de tipos y el cotejo de los archivos generados. El ZIP de Compose contiene el mismo `todo-web` que la descarga independiente, comprobado archivo por archivo.

El build estático acotado a C# renderizó las 19 fichas nuevas. Chromium aprobó 28 casos en siete tamaños, incluidas las dos descargas nuevas, la navegación de catálogo y los recorridos de Identity y ASP.NET Core. [Pruebas de contenido](../../tests/csharp-foundation.test.mjs) · [Pruebas de navegador](../../tests/ui/csharp.spec.ts)

## Verificación nativa

- El job de Windows abre el formulario del ZIP en un hilo STA y activa el botón con `PerformClick`. Comprueba el título vacío, el cambio de etiqueta, la prioridad exclusiva y la lectura de la categoría y del estado. MSBuild local confirmó el destino `net10.0-windows`. La compilación local se bloqueó con `NETSDK1045` porque el SDK disponible es 8.0.203. El CDN del SDK fijado devolvió `ENOTFOUND`, y el formulario requiere Windows para ejecutarse. [Prueba del formulario](../../examples/csharp/windows-forms/WinForms.Checks/Program.cs)
- El job de Compose espera `GET /health` con `200`, inicia sesión, crea una tarea y compara los IDs de contenedor antes y después de recrearlo. Luego comprueba la misma sesión, una escritura con el token previo y un inicio de sesión nuevo frente a la base persistente. El entorno local devolvió `ENOENT` al buscar Docker. [Prueba del contenedor](../../tests/csharp-todo-deploy.native.mjs)
- Ambos jobs se disparan automáticamente al subir el cambio a `main`. Sus resultados nativos quedan por confirmar en GitHub Actions. El despliegue a Azure se documenta con la referencia oficial y queda fuera de la comprobación local. [Workflow](../../.github/workflows/csharp-desktop-deploy.yml) · [Azure App Service](https://learn.microsoft.com/en-us/azure/app-service/quickstart-dotnetcore)
