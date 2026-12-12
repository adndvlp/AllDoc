# C# P15 · Seguridad e integración web

El catálogo de C# llega a 278 fichas con Autenticación e Identity, Autorización y Seguridad HTTP. Las tres enlazan al ZIP de `todo-web`. El proyecto usa ASP.NET Core Identity 10.0.16 con EF Core y SQLite, y se ejecuta localmente con el SDK .NET 10.0.405. [Apuntes](../csharp.md#autenticación-e-identity) · [Proyecto](../../examples/csharp/todo-web/README.md)

## Fase roja

El 11 de diciembre de 2026, las pruebas de catálogo y búsqueda fallaron porque las tres fichas y sus recetas todavía faltaban. En la aplicación del punto 14, `AnonymousClientsGetApiUnauthorizedAndMvcSignInRedirect` recibió `200` en `GET /api/todo` y esperaba `401`.

## Fase verde

- Las 24 pruebas de la solución pasaron en macOS ARM64. Cubren inicio y cierre de sesión, roles, DTO, protección antiforgery en API y MVC, y aislamiento entre dos editores. Una base creada con `InitialCreate` se abre con `AddIdentity` y la tarea agregada antes de la migración sigue perteneciendo a la misma cuenta. [Pruebas HTTP y de seguridad](../../examples/csharp/todo-web/Todo.Web.Tests/TodoSecurityTests.cs)
- El ZIP se restauró con los lockfiles, compiló, aplicó las dos migraciones y pasó el cotejo del modelo. Kestrel respondió `401` sin sesión. El cliente inició sesión, envió el token, creó y actualizó una tarea. Un segundo proceso abrió la misma base, recuperó la cuenta y permitió borrar la tarea persistida. La prueba desactiva la reutilización de procesos de MSBuild después de un timeout durante la primera corrida de EF CLI. [Prueba del ZIP](../../tests/csharp-todo-web.native.mjs)
- Pasaron 47 pruebas de contenido y navegación, los tipos de aplicación y pruebas y el cotejo de archivos generados. El build local acotado a C# renderizó el catálogo y sus fichas. Chromium aprobó 28 casos en siete tamaños, incluidos Identity, ASP.NET Core, acceso a datos y navegación de catálogo. [Pruebas del sitio](../../tests/ui/csharp.spec.ts)

Ana y Luis reciben el rol `Editor`. Eva recibe `Lector`. La cuenta comparte el ID del propietario en SQLite. El proyecto toma las contraseñas iniciales del entorno y guarda sus hashes en SQLite. La API usa `401` para ausencia de sesión, `403` para falta de permiso, `404` para tareas ajenas o ausentes y `400` para entradas inválidas o tokens rechazados. [Autorización de roles](https://learn.microsoft.com/en-us/aspnet/core/security/authorization/roles?view=aspnetcore-10.0) · [Estados de la API con cookies](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/api-endpoint-auth?view=aspnetcore-10.0) · [Antiforgery](https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0)
