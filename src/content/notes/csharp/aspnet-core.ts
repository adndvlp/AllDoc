// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/aspnet-core/definicion",
    "remember": "En `todo-web`, MVC y la API consultan el mismo servicio de tareas respaldado por SQLite.",
    "related": [
      "lenguajes/csharp/proyectos-y-paquetes/definicion",
      "lenguajes/csharp/aspnet-core/hosting"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "id": "csharp/aspnet-core/definicion/definicion-todo-web",
        "title": "Abrir el proyecto todo-web",
        "instructions": "Restaura y compila. Inicializa la contraseña de práctica según el README del ZIP e inicia la aplicación. Entra como Ana desde `/cuenta/entrar` y abre `/todo` y `/api/todo`.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`/todo` muestra las tareas de Ana. `/api/todo` devuelve `200` con las tareas `1`, `2` y `3` de la misma semilla."
        },
        "textOutput": "`/todo` muestra las tareas de Ana. `/api/todo` devuelve `200` con las tareas `1`, `2` y `3` de la misma semilla.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/hosting",
    "remember": "Registra servicios antes de `Build` y mapea las rutas antes de `Run`. La dirección del ejemplo se fija en `appsettings.json`.",
    "related": [
      "lenguajes/csharp/aspnet-core/configuracion"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/kestrel?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Program.cs",
        "language": "csharp",
        "code": "using System.Security.Claims;\nusing System.Text.Json.Serialization;\nusing Microsoft.AspNetCore.Antiforgery;\nusing Microsoft.AspNetCore.DataProtection;\nusing Microsoft.AspNetCore.Identity;\nusing Microsoft.EntityFrameworkCore;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\nusing Todo.Web.Services;\n\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddControllersWithViews();\nbuilder.Services.AddProblemDetails();\nbuilder.Services.AddValidation();\nbuilder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);\nbuilder.Services.ConfigureHttpJsonOptions(options =>\n    options.SerializerOptions.UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow);\n\nbuilder.Services.AddOptions<TodoOptions>()\n    .BindConfiguration(\"Todo\")\n    .Validate(options => !string.IsNullOrWhiteSpace(options.Heading), \"Configura un encabezado.\")\n    .ValidateOnStart();\nbuilder.Services.AddDbContext<TodoDbContext>(options =>\n    options.UseSqlite(builder.Configuration.GetConnectionString(\"Todo\")\n        ?? throw new InvalidOperationException(\"Configura ConnectionStrings:Todo.\")));\nbuilder.Services.AddScoped<TodoService>();\nbuilder.Services.AddIdentity<IdentityUser<int>, IdentityRole<int>>(options => options.Password.RequiredLength = 12)\n    .AddEntityFrameworkStores<TodoDbContext>();\nbuilder.Services.ConfigureApplicationCookie(options =>\n{\n    options.LoginPath = \"/cuenta/entrar\";\n    options.Cookie.Name = \"AllDoc.TodoWeb\";\n    options.Events.OnRedirectToAccessDenied = context =>\n    {\n        context.Response.StatusCode = StatusCodes.Status403Forbidden;\n        return Task.CompletedTask;\n    };\n});\nbuilder.Services.AddAuthorization(options =>\n    options.AddPolicy(TodoAccess.EditPolicy, policy => policy.RequireRole(TodoAccess.EditorRole)));\nbuilder.Services.AddAntiforgery(options => options.HeaderName = TodoAccess.AntiforgeryHeader);\nbuilder.Services.AddDataProtection().SetApplicationName(\"AllDoc.TodoWeb\").PersistKeysToFileSystem(\n    new DirectoryInfo(Path.Combine(builder.Environment.ContentRootPath, \".keys\")));\n\nvar app = builder.Build();\nawait using (var scope = app.Services.CreateAsyncScope())\n{\n    var database = scope.ServiceProvider.GetRequiredService<TodoDbContext>();\n    await database.Database.MigrateAsync();\n    await TodoAccounts.ProvisionAsync(scope.ServiceProvider, app.Configuration);\n}\napp.UseExceptionHandler();\napp.UseStatusCodePages();\napp.UseRouting();\napp.UseAuthentication();\napp.UseAuthorization();\n\napp.MapGet(\"/\", () => TypedResults.Redirect(\"/todo\"));\napp.MapGet(\"/health\", () => TypedResults.Text(\"ok\"));\napp.MapControllers();\n\nconst string tasksPath = \"/api/todo\";\nvar api = app.MapGroup(tasksPath).DisableCookieRedirect().RequireAuthorization();\napi.MapGet(\"/antiforgery\", (HttpContext context, IAntiforgery antiforgery) =>\n    TypedResults.Ok(new { requestToken = antiforgery.GetAndStoreTokens(context).RequestToken }));\napi.MapGet(\"/\", async (ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    TypedResults.Ok(await tasks.ListAsync(TodoAccess.OwnerId(user), token)));\napi.MapGet(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.FindAsync(TodoAccess.OwnerId(user), id, token) is { } task ? Results.Ok(task) : Results.NotFound());\n\nvar edits = api.MapGroup(\"\").RequireAuthorization(TodoAccess.EditPolicy).AddEndpointFilter<TodoAntiforgeryFilter>();\nedits.MapPost(\"/\", async (CreateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n{\n    var task = await tasks.CreateAsync(TodoAccess.OwnerId(user), input, token);\n    return TypedResults.Created($\"{tasksPath}/{task.Id}\", task);\n});\nedits.MapPut(\"/{id:int}\", async (int id, UpdateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.UpdateAsync(TodoAccess.OwnerId(user), id, input, token) ? Results.NoContent() : Results.NotFound());\nedits.MapDelete(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.DeleteAsync(TodoAccess.OwnerId(user), id, token) ? Results.NoContent() : Results.NotFound());\n\napp.Run();\n\npublic partial class Program { }",
        "id": "csharp/aspnet-core/hosting/hosting-todo-web",
        "title": "Iniciar el host y consultar su salud",
        "instructions": "Ejecuta `todo-web` y verifica la dirección que anuncia Kestrel antes de llamar a `/health`.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile\n# En otra terminal\ncurl -i http://127.0.0.1:5050/health",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Kestrel escucha en `http://127.0.0.1:5050`. `GET /health` devuelve `200` y `ok`."
        },
        "textOutput": "Kestrel escucha en `http://127.0.0.1:5050`. `GET /health` devuelve `200` y `ok`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/middleware",
    "remember": "Coloca el manejo de excepciones y de estados antes de los endpoints que generan esas respuestas.",
    "related": [
      "lenguajes/csharp/aspnet-core/routing"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Program.cs",
        "language": "csharp",
        "code": "using System.Security.Claims;\nusing System.Text.Json.Serialization;\nusing Microsoft.AspNetCore.Antiforgery;\nusing Microsoft.AspNetCore.DataProtection;\nusing Microsoft.AspNetCore.Identity;\nusing Microsoft.EntityFrameworkCore;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\nusing Todo.Web.Services;\n\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddControllersWithViews();\nbuilder.Services.AddProblemDetails();\nbuilder.Services.AddValidation();\nbuilder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);\nbuilder.Services.ConfigureHttpJsonOptions(options =>\n    options.SerializerOptions.UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow);\n\nbuilder.Services.AddOptions<TodoOptions>()\n    .BindConfiguration(\"Todo\")\n    .Validate(options => !string.IsNullOrWhiteSpace(options.Heading), \"Configura un encabezado.\")\n    .ValidateOnStart();\nbuilder.Services.AddDbContext<TodoDbContext>(options =>\n    options.UseSqlite(builder.Configuration.GetConnectionString(\"Todo\")\n        ?? throw new InvalidOperationException(\"Configura ConnectionStrings:Todo.\")));\nbuilder.Services.AddScoped<TodoService>();\nbuilder.Services.AddIdentity<IdentityUser<int>, IdentityRole<int>>(options => options.Password.RequiredLength = 12)\n    .AddEntityFrameworkStores<TodoDbContext>();\nbuilder.Services.ConfigureApplicationCookie(options =>\n{\n    options.LoginPath = \"/cuenta/entrar\";\n    options.Cookie.Name = \"AllDoc.TodoWeb\";\n    options.Events.OnRedirectToAccessDenied = context =>\n    {\n        context.Response.StatusCode = StatusCodes.Status403Forbidden;\n        return Task.CompletedTask;\n    };\n});\nbuilder.Services.AddAuthorization(options =>\n    options.AddPolicy(TodoAccess.EditPolicy, policy => policy.RequireRole(TodoAccess.EditorRole)));\nbuilder.Services.AddAntiforgery(options => options.HeaderName = TodoAccess.AntiforgeryHeader);\nbuilder.Services.AddDataProtection().SetApplicationName(\"AllDoc.TodoWeb\").PersistKeysToFileSystem(\n    new DirectoryInfo(Path.Combine(builder.Environment.ContentRootPath, \".keys\")));\n\nvar app = builder.Build();\nawait using (var scope = app.Services.CreateAsyncScope())\n{\n    var database = scope.ServiceProvider.GetRequiredService<TodoDbContext>();\n    await database.Database.MigrateAsync();\n    await TodoAccounts.ProvisionAsync(scope.ServiceProvider, app.Configuration);\n}\napp.UseExceptionHandler();\napp.UseStatusCodePages();\napp.UseRouting();\napp.UseAuthentication();\napp.UseAuthorization();\n\napp.MapGet(\"/\", () => TypedResults.Redirect(\"/todo\"));\napp.MapGet(\"/health\", () => TypedResults.Text(\"ok\"));\napp.MapControllers();\n\nconst string tasksPath = \"/api/todo\";\nvar api = app.MapGroup(tasksPath).DisableCookieRedirect().RequireAuthorization();\napi.MapGet(\"/antiforgery\", (HttpContext context, IAntiforgery antiforgery) =>\n    TypedResults.Ok(new { requestToken = antiforgery.GetAndStoreTokens(context).RequestToken }));\napi.MapGet(\"/\", async (ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    TypedResults.Ok(await tasks.ListAsync(TodoAccess.OwnerId(user), token)));\napi.MapGet(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.FindAsync(TodoAccess.OwnerId(user), id, token) is { } task ? Results.Ok(task) : Results.NotFound());\n\nvar edits = api.MapGroup(\"\").RequireAuthorization(TodoAccess.EditPolicy).AddEndpointFilter<TodoAntiforgeryFilter>();\nedits.MapPost(\"/\", async (CreateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n{\n    var task = await tasks.CreateAsync(TodoAccess.OwnerId(user), input, token);\n    return TypedResults.Created($\"{tasksPath}/{task.Id}\", task);\n});\nedits.MapPut(\"/{id:int}\", async (int id, UpdateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.UpdateAsync(TodoAccess.OwnerId(user), id, input, token) ? Results.NoContent() : Results.NotFound());\nedits.MapDelete(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.DeleteAsync(TodoAccess.OwnerId(user), id, token) ? Results.NoContent() : Results.NotFound());\n\napp.Run();\n\npublic partial class Program { }",
        "id": "csharp/aspnet-core/middleware/middleware-todo-web",
        "title": "Obtener detalles para un recurso ausente",
        "instructions": "Observa `UseStatusCodePages` después de `Build`. Con la sesión de Ana abierta, consulta `/api/todo/99` en el navegador e inspecciona la respuesta HTTP.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Recibes `404` con `application/problem+json`. El cuerpo contiene `status` con valor `404`."
        },
        "textOutput": "Recibes `404` con `application/problem+json`. El cuerpo contiene `status` con valor `404`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/routing",
    "remember": "Una ruta puede coincidir y aun así devolver `404` si la búsqueda del recurso termina sin resultado.",
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/routing?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Program.cs",
        "language": "csharp",
        "code": "using System.Security.Claims;\nusing System.Text.Json.Serialization;\nusing Microsoft.AspNetCore.Antiforgery;\nusing Microsoft.AspNetCore.DataProtection;\nusing Microsoft.AspNetCore.Identity;\nusing Microsoft.EntityFrameworkCore;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\nusing Todo.Web.Services;\n\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddControllersWithViews();\nbuilder.Services.AddProblemDetails();\nbuilder.Services.AddValidation();\nbuilder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);\nbuilder.Services.ConfigureHttpJsonOptions(options =>\n    options.SerializerOptions.UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow);\n\nbuilder.Services.AddOptions<TodoOptions>()\n    .BindConfiguration(\"Todo\")\n    .Validate(options => !string.IsNullOrWhiteSpace(options.Heading), \"Configura un encabezado.\")\n    .ValidateOnStart();\nbuilder.Services.AddDbContext<TodoDbContext>(options =>\n    options.UseSqlite(builder.Configuration.GetConnectionString(\"Todo\")\n        ?? throw new InvalidOperationException(\"Configura ConnectionStrings:Todo.\")));\nbuilder.Services.AddScoped<TodoService>();\nbuilder.Services.AddIdentity<IdentityUser<int>, IdentityRole<int>>(options => options.Password.RequiredLength = 12)\n    .AddEntityFrameworkStores<TodoDbContext>();\nbuilder.Services.ConfigureApplicationCookie(options =>\n{\n    options.LoginPath = \"/cuenta/entrar\";\n    options.Cookie.Name = \"AllDoc.TodoWeb\";\n    options.Events.OnRedirectToAccessDenied = context =>\n    {\n        context.Response.StatusCode = StatusCodes.Status403Forbidden;\n        return Task.CompletedTask;\n    };\n});\nbuilder.Services.AddAuthorization(options =>\n    options.AddPolicy(TodoAccess.EditPolicy, policy => policy.RequireRole(TodoAccess.EditorRole)));\nbuilder.Services.AddAntiforgery(options => options.HeaderName = TodoAccess.AntiforgeryHeader);\nbuilder.Services.AddDataProtection().SetApplicationName(\"AllDoc.TodoWeb\").PersistKeysToFileSystem(\n    new DirectoryInfo(Path.Combine(builder.Environment.ContentRootPath, \".keys\")));\n\nvar app = builder.Build();\nawait using (var scope = app.Services.CreateAsyncScope())\n{\n    var database = scope.ServiceProvider.GetRequiredService<TodoDbContext>();\n    await database.Database.MigrateAsync();\n    await TodoAccounts.ProvisionAsync(scope.ServiceProvider, app.Configuration);\n}\napp.UseExceptionHandler();\napp.UseStatusCodePages();\napp.UseRouting();\napp.UseAuthentication();\napp.UseAuthorization();\n\napp.MapGet(\"/\", () => TypedResults.Redirect(\"/todo\"));\napp.MapGet(\"/health\", () => TypedResults.Text(\"ok\"));\napp.MapControllers();\n\nconst string tasksPath = \"/api/todo\";\nvar api = app.MapGroup(tasksPath).DisableCookieRedirect().RequireAuthorization();\napi.MapGet(\"/antiforgery\", (HttpContext context, IAntiforgery antiforgery) =>\n    TypedResults.Ok(new { requestToken = antiforgery.GetAndStoreTokens(context).RequestToken }));\napi.MapGet(\"/\", async (ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    TypedResults.Ok(await tasks.ListAsync(TodoAccess.OwnerId(user), token)));\napi.MapGet(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.FindAsync(TodoAccess.OwnerId(user), id, token) is { } task ? Results.Ok(task) : Results.NotFound());\n\nvar edits = api.MapGroup(\"\").RequireAuthorization(TodoAccess.EditPolicy).AddEndpointFilter<TodoAntiforgeryFilter>();\nedits.MapPost(\"/\", async (CreateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n{\n    var task = await tasks.CreateAsync(TodoAccess.OwnerId(user), input, token);\n    return TypedResults.Created($\"{tasksPath}/{task.Id}\", task);\n});\nedits.MapPut(\"/{id:int}\", async (int id, UpdateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.UpdateAsync(TodoAccess.OwnerId(user), id, input, token) ? Results.NoContent() : Results.NotFound());\nedits.MapDelete(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.DeleteAsync(TodoAccess.OwnerId(user), id, token) ? Results.NoContent() : Results.NotFound());\n\napp.Run();\n\npublic partial class Program { }",
        "id": "csharp/aspnet-core/routing/routing-todo-web",
        "title": "Comparar una ruta válida y dos rutas sin resultado",
        "instructions": "Con la sesión de Ana abierta, consulta `/api/todo/1`, `/api/todo/99` y `/api/todo/texto` en el navegador.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`/api/todo/1` devuelve `200`. `/api/todo/99` devuelve `404` al buscar la tarea. `/api/todo/texto` devuelve `404` porque el segmento incumple la restricción."
        },
        "textOutput": "`/api/todo/1` devuelve `200`. `/api/todo/99` devuelve `404` al buscar la tarea. `/api/todo/texto` devuelve `404` porque el segmento incumple la restricción.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/minimal-apis",
    "remember": "Al crear un recurso, `Created` devuelve `201` y permite indicar dónde consultarlo con `Location`.",
    "related": [
      "lenguajes/csharp/aspnet-core/model-binding"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Program.cs",
        "language": "csharp",
        "code": "using System.Security.Claims;\nusing System.Text.Json.Serialization;\nusing Microsoft.AspNetCore.Antiforgery;\nusing Microsoft.AspNetCore.DataProtection;\nusing Microsoft.AspNetCore.Identity;\nusing Microsoft.EntityFrameworkCore;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\nusing Todo.Web.Services;\n\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddControllersWithViews();\nbuilder.Services.AddProblemDetails();\nbuilder.Services.AddValidation();\nbuilder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);\nbuilder.Services.ConfigureHttpJsonOptions(options =>\n    options.SerializerOptions.UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow);\n\nbuilder.Services.AddOptions<TodoOptions>()\n    .BindConfiguration(\"Todo\")\n    .Validate(options => !string.IsNullOrWhiteSpace(options.Heading), \"Configura un encabezado.\")\n    .ValidateOnStart();\nbuilder.Services.AddDbContext<TodoDbContext>(options =>\n    options.UseSqlite(builder.Configuration.GetConnectionString(\"Todo\")\n        ?? throw new InvalidOperationException(\"Configura ConnectionStrings:Todo.\")));\nbuilder.Services.AddScoped<TodoService>();\nbuilder.Services.AddIdentity<IdentityUser<int>, IdentityRole<int>>(options => options.Password.RequiredLength = 12)\n    .AddEntityFrameworkStores<TodoDbContext>();\nbuilder.Services.ConfigureApplicationCookie(options =>\n{\n    options.LoginPath = \"/cuenta/entrar\";\n    options.Cookie.Name = \"AllDoc.TodoWeb\";\n    options.Events.OnRedirectToAccessDenied = context =>\n    {\n        context.Response.StatusCode = StatusCodes.Status403Forbidden;\n        return Task.CompletedTask;\n    };\n});\nbuilder.Services.AddAuthorization(options =>\n    options.AddPolicy(TodoAccess.EditPolicy, policy => policy.RequireRole(TodoAccess.EditorRole)));\nbuilder.Services.AddAntiforgery(options => options.HeaderName = TodoAccess.AntiforgeryHeader);\nbuilder.Services.AddDataProtection().SetApplicationName(\"AllDoc.TodoWeb\").PersistKeysToFileSystem(\n    new DirectoryInfo(Path.Combine(builder.Environment.ContentRootPath, \".keys\")));\n\nvar app = builder.Build();\nawait using (var scope = app.Services.CreateAsyncScope())\n{\n    var database = scope.ServiceProvider.GetRequiredService<TodoDbContext>();\n    await database.Database.MigrateAsync();\n    await TodoAccounts.ProvisionAsync(scope.ServiceProvider, app.Configuration);\n}\napp.UseExceptionHandler();\napp.UseStatusCodePages();\napp.UseRouting();\napp.UseAuthentication();\napp.UseAuthorization();\n\napp.MapGet(\"/\", () => TypedResults.Redirect(\"/todo\"));\napp.MapGet(\"/health\", () => TypedResults.Text(\"ok\"));\napp.MapControllers();\n\nconst string tasksPath = \"/api/todo\";\nvar api = app.MapGroup(tasksPath).DisableCookieRedirect().RequireAuthorization();\napi.MapGet(\"/antiforgery\", (HttpContext context, IAntiforgery antiforgery) =>\n    TypedResults.Ok(new { requestToken = antiforgery.GetAndStoreTokens(context).RequestToken }));\napi.MapGet(\"/\", async (ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    TypedResults.Ok(await tasks.ListAsync(TodoAccess.OwnerId(user), token)));\napi.MapGet(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.FindAsync(TodoAccess.OwnerId(user), id, token) is { } task ? Results.Ok(task) : Results.NotFound());\n\nvar edits = api.MapGroup(\"\").RequireAuthorization(TodoAccess.EditPolicy).AddEndpointFilter<TodoAntiforgeryFilter>();\nedits.MapPost(\"/\", async (CreateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n{\n    var task = await tasks.CreateAsync(TodoAccess.OwnerId(user), input, token);\n    return TypedResults.Created($\"{tasksPath}/{task.Id}\", task);\n});\nedits.MapPut(\"/{id:int}\", async (int id, UpdateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.UpdateAsync(TodoAccess.OwnerId(user), id, input, token) ? Results.NoContent() : Results.NotFound());\nedits.MapDelete(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.DeleteAsync(TodoAccess.OwnerId(user), id, token) ? Results.NoContent() : Results.NotFound());\n\napp.Run();\n\npublic partial class Program { }",
        "id": "csharp/aspnet-core/minimal-apis/minimal-apis-todo-web",
        "title": "Crear una tarea y consultar la ubicación devuelta",
        "instructions": "Ejecuta la prueba HTTP del alta. Lee el título que envía el cliente autenticado y sigue la cabecera `Location`.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet test Todo.Web.slnx --no-build --no-restore --filter FullyQualifiedName~JsonCreationReturnsLocationAndUpdatesTheMvcView",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El `POST` devuelve `201` con `Location: /api/todo/7`. La consulta de esa URL devuelve `200` y el título `Preparar informe`."
        },
        "textOutput": "El `POST` devuelve `201` con `Location: /api/todo/7`. La consulta de esa URL devuelve `200` y el título `Preparar informe`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/mvc",
    "remember": "El controlador prepara el modelo. La vista lo representa y las reglas de tareas permanecen en el servicio.",
    "related": [
      "lenguajes/csharp/aspnet-core/controladores",
      "lenguajes/csharp/aspnet-core/razor"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/mvc/overview?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Controllers/TodoController.cs",
        "language": "csharp",
        "code": "using Microsoft.AspNetCore.Authorization;\nusing Microsoft.AspNetCore.Mvc;\nusing Todo.Web.Models;\nusing Todo.Web.Services;\n\nnamespace Todo.Web.Controllers;\n\n[Authorize]\n[Route(\"todo\")]\npublic sealed class TodoController(TodoService tasks) : Controller\n{\n    [HttpGet]\n    public async Task<IActionResult> Index(CancellationToken token) => View(await PageAsync(new CreateTodoDto(), token));\n\n    [HttpPost(\"crear\")]\n    [Authorize(Policy = TodoAccess.EditPolicy)]\n    [ValidateAntiForgeryToken]\n    public async Task<IActionResult> Create(CreateTodoDto input, CancellationToken token)\n    {\n        if (!ModelState.IsValid)\n        {\n            Response.StatusCode = StatusCodes.Status400BadRequest;\n            return View(nameof(Index), await PageAsync(input, token));\n        }\n\n        await tasks.CreateAsync(TodoAccess.OwnerId(User), input, token);\n        return RedirectToAction(nameof(Index));\n    }\n\n    [HttpPost(\"{id:int}/completar\")]\n    [Authorize(Policy = TodoAccess.EditPolicy)]\n    [ValidateAntiForgeryToken]\n    public async Task<IActionResult> Complete(int id, CancellationToken token) =>\n        await tasks.CompleteAsync(TodoAccess.OwnerId(User), id, token) ? RedirectToAction(nameof(Index)) : NotFound();\n\n    private async Task<TodoPage> PageAsync(CreateTodoDto input, CancellationToken token) =>\n        new(tasks.Heading, await tasks.ListAsync(TodoAccess.OwnerId(User), token), input);\n}",
        "id": "csharp/aspnet-core/mvc/mvc-todo-web",
        "title": "Crear una tarea desde el formulario MVC",
        "instructions": "Entra como Ana, abre `/todo`, escribe `Revisar formulario` y pulsa Agregar tarea. Abre `/api/todo` en la misma sesión.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El formulario redirige al listado. La tarea aparece en la vista y en la API del mismo proceso."
        },
        "textOutput": "El formulario redirige al listado. La tarea aparece en la vista y en la API del mismo proceso.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/controladores",
    "remember": "Una acción puede devolver una vista para mostrar la página o redirigir después de un formulario válido.",
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/mvc/controllers/actions?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Controllers/TodoController.cs",
        "language": "csharp",
        "code": "using Microsoft.AspNetCore.Authorization;\nusing Microsoft.AspNetCore.Mvc;\nusing Todo.Web.Models;\nusing Todo.Web.Services;\n\nnamespace Todo.Web.Controllers;\n\n[Authorize]\n[Route(\"todo\")]\npublic sealed class TodoController(TodoService tasks) : Controller\n{\n    [HttpGet]\n    public async Task<IActionResult> Index(CancellationToken token) => View(await PageAsync(new CreateTodoDto(), token));\n\n    [HttpPost(\"crear\")]\n    [Authorize(Policy = TodoAccess.EditPolicy)]\n    [ValidateAntiForgeryToken]\n    public async Task<IActionResult> Create(CreateTodoDto input, CancellationToken token)\n    {\n        if (!ModelState.IsValid)\n        {\n            Response.StatusCode = StatusCodes.Status400BadRequest;\n            return View(nameof(Index), await PageAsync(input, token));\n        }\n\n        await tasks.CreateAsync(TodoAccess.OwnerId(User), input, token);\n        return RedirectToAction(nameof(Index));\n    }\n\n    [HttpPost(\"{id:int}/completar\")]\n    [Authorize(Policy = TodoAccess.EditPolicy)]\n    [ValidateAntiForgeryToken]\n    public async Task<IActionResult> Complete(int id, CancellationToken token) =>\n        await tasks.CompleteAsync(TodoAccess.OwnerId(User), id, token) ? RedirectToAction(nameof(Index)) : NotFound();\n\n    private async Task<TodoPage> PageAsync(CreateTodoDto input, CancellationToken token) =>\n        new(tasks.Heading, await tasks.ListAsync(TodoAccess.OwnerId(User), token), input);\n}",
        "id": "csharp/aspnet-core/controladores/controladores-todo-web",
        "title": "Seguir el GET y el POST del controlador de tareas",
        "instructions": "Entra como Ana, abre `/todo`, revisa el método y el destino del formulario y envía un título. Consulta el estado en la pestaña Red del navegador.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`Index` devuelve HTML con `200`. `Create` acepta un `POST` válido en `/todo/crear` y responde `302` hacia `/todo`."
        },
        "textOutput": "`Index` devuelve HTML con `200`. `Create` acepta un `POST` válido en `/todo/crear` y responde `302` hacia `/todo`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/razor",
    "remember": "Pasa un modelo preparado a la vista. Usa una vista parcial para dar al formulario su propio modelo de entrada.",
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/mvc/views/overview?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Views/Todo/Index.cshtml",
        "language": "html",
        "code": "@model TodoPage\n<!doctype html>\n<html lang=\"es\">\n<head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n    <title>@Model.Heading</title>\n</head>\n<body>\n    <main>\n        <h1>@Model.Heading</h1>\n        <p>Sesión de @User.Identity?.Name</p>\n        <form asp-controller=\"Account\" asp-action=\"EndSession\" method=\"post\">\n            <button type=\"submit\">Cerrar sesión</button>\n        </form>\n        @if (Model.Tasks.Count == 0)\n        {\n            <p>Este listado está vacío.</p>\n        }\n        else\n        {\n            <ul>\n                @foreach (var task in Model.Tasks)\n                {\n                    <li>\n                        @task.Title · @(task.IsDone ? \"Completada\" : \"Pendiente\")\n                        @if (!task.IsDone && User.IsInRole(TodoAccess.EditorRole))\n                        {\n                            <form asp-action=\"Complete\" asp-route-id=\"@task.Id\" method=\"post\">\n                                <button type=\"submit\" aria-label=\"Completar @task.Title\">Completar</button>\n                            </form>\n                        }\n                    </li>\n                }\n            </ul>\n        }\n        @if (User.IsInRole(TodoAccess.EditorRole))\n        {\n            <partial name=\"_AddItem\" model=\"Model.Input\" />\n        }\n        <p><a href=\"/api/todo\">Ver tareas en JSON</a></p>\n    </main>\n</body>\n</html>",
        "id": "csharp/aspnet-core/razor/razor-todo-web",
        "title": "Renderizar el listado y su formulario",
        "instructions": "Entra como Ana, abre `/todo` y sigue el uso de `Model.Tasks` y la vista parcial `_AddItem`.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La página muestra `Leer`, `Probar` y `Revisar`, y el formulario muestra una etiqueta asociada al campo `Título`."
        },
        "textOutput": "La página muestra `Leer`, `Probar` y `Revisar`, y el formulario muestra una etiqueta asociada al campo `Título`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/model-binding",
    "remember": "El DTO de alta acepta `title` con contenido y hasta 120 caracteres. La API devuelve errores JSON y MVC muestra los errores junto al formulario.",
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/mvc/models/validation?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Models/CreateTodoDto.cs",
        "language": "csharp",
        "code": "using System.ComponentModel.DataAnnotations;\n\nnamespace Todo.Web.Models;\n\npublic sealed class CreateTodoDto\n{\n    [Display(Name = \"Título\")]\n    [Required(ErrorMessage = \"Escribe un título.\")]\n    [StringLength(120, ErrorMessage = \"El título puede tener hasta {1} caracteres.\")]\n    public string Title { get; init; } = \"\";\n}",
        "id": "csharp/aspnet-core/model-binding/model-binding-todo-web",
        "title": "Rechazar un título en blanco",
        "instructions": "Ejecuta las pruebas HTTP que envían cuerpos JSON inválidos y un título en blanco desde el formulario MVC.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet test Todo.Web.slnx --no-build --no-restore --filter 'FullyQualifiedName~InvalidJsonDoesNotCreateATask|FullyQualifiedName~MvcRedisplaysValidationAndAcceptsAValidFormWithTheSameModel'",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La API responde `400` con un error de `Title`. En MVC reaparece el formulario con el mensaje `Escribe un título.`"
        },
        "textOutput": "La API responde `400` con un error de `Title`. En MVC reaparece el formulario con el mensaje `Escribe un título.`",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/di",
    "remember": "`TodoService` y su contexto se crean por petición. Tanto la API como MVC leen y escriben el mismo archivo SQLite.",
    "related": [
      "lenguajes/csharp/aspnet-core/configuracion"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Services/TodoService.cs",
        "language": "csharp",
        "code": "using System.Linq.Expressions;\nusing Microsoft.EntityFrameworkCore;\nusing Microsoft.Extensions.Options;\nusing Todo.Core.Models;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\n\nnamespace Todo.Web.Services;\n\npublic sealed class TodoService(TodoDbContext database, IOptions<TodoOptions> options, ILogger<TodoService> logger)\n{\n    private readonly TodoOptions settings = options.Value;\n    private static readonly Expression<Func<TodoItem, TodoResponse>> ToResponse =\n        item => new(item.Id, item.Title, item.IsDone);\n    private IQueryable<TodoItem> OwnedTasks(int ownerId) => database.TodoItems.Where(task => task.UserId == ownerId);\n\n    public string Heading => settings.Heading;\n\n    public Task<TodoResponse[]> ListAsync(int ownerId, CancellationToken token) =>\n        OwnedTasks(ownerId).AsNoTracking().OrderBy(task => task.Id).Select(ToResponse).ToArrayAsync(token);\n\n    public Task<TodoResponse?> FindAsync(int ownerId, int id, CancellationToken token) =>\n        TaskById(ownerId, id).AsNoTracking().Select(ToResponse).SingleOrDefaultAsync(token);\n\n    public async Task<TodoResponse> CreateAsync(int ownerId, CreateTodoDto input, CancellationToken token)\n    {\n        var item = new TodoItem(0, ownerId, input.Title.Trim(), Priority.Medium, false, null, 0m);\n        database.TodoItems.Add(item);\n        await database.SaveChangesAsync(token);\n        logger.LogInformation(\"Se agregó la tarea {TodoId}.\", item.Id);\n        return new TodoResponse(item.Id, item.Title, item.IsDone);\n    }\n\n    public async Task<bool> UpdateAsync(int ownerId, int id, UpdateTodoDto input, CancellationToken token)\n    {\n        string title = input.Title.Trim();\n        bool isDone = input.IsDone!.Value;\n        return await TaskById(ownerId, id).ExecuteUpdateAsync(setters => setters\n            .SetProperty(task => task.Title, title)\n            .SetProperty(task => task.IsDone, isDone), token) == 1;\n    }\n\n    public async Task<bool> CompleteAsync(int ownerId, int id, CancellationToken token) =>\n        await TaskById(ownerId, id).ExecuteUpdateAsync(setters => setters.SetProperty(task => task.IsDone, true), token) == 1;\n\n    public async Task<bool> DeleteAsync(int ownerId, int id, CancellationToken token) =>\n        await TaskById(ownerId, id).ExecuteDeleteAsync(token) == 1;\n\n    private IQueryable<TodoItem> TaskById(int ownerId, int id) => OwnedTasks(ownerId).Where(task => task.Id == id);\n}",
        "id": "csharp/aspnet-core/di/di-todo-web",
        "title": "Compartir servicio entre peticiones y entre las dos interfaces",
        "instructions": "Sigue los registros de `TodoService` y `TodoDbContext` en Program.cs. Con la sesión de Ana, agrega una tarea desde `/todo` y consulta `/api/todo` en el mismo navegador.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La tarea creada desde MVC aparece en la respuesta JSON con el mismo ID y se conserva al reiniciar."
        },
        "textOutput": "La tarea creada desde MVC aparece en la respuesta JSON con el mismo ID y se conserva al reiniciar.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/configuracion",
    "remember": "`Todo:Heading` controla el encabezado de la vista. `Logging:LogLevel` decide los mensajes que se muestran.",
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/appsettings.json",
        "language": "json",
        "code": "{\n  \"Urls\": \"http://127.0.0.1:5050\",\n  \"ConnectionStrings\": {\n    \"Todo\": \"Data Source=todo.db;Foreign Keys=True\"\n  },\n  \"Todo\": {\n    \"Heading\": \"Tareas de práctica\"\n  },\n  \"Logging\": {\n    \"LogLevel\": {\n      \"Default\": \"Information\",\n      \"Microsoft.AspNetCore\": \"Warning\",\n      \"Microsoft.Hosting.Lifetime\": \"Information\"\n    }\n  }\n}",
        "id": "csharp/aspnet-core/configuracion/configuracion-todo-web",
        "title": "Cambiar el encabezado y observar el log de alta",
        "instructions": "Cambia `Todo:Heading` a `Tareas de Luis`. Inicializa la cuenta de Luis según el README, inicia sesión y agrega una tarea.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Aparecen las tareas `4`, `5` y `6` de Luis. El alta registra el ID asignado bajo la categoría de `TodoService`."
        },
        "textOutput": "Aparecen las tareas `4`, `5` y `6` de Luis. El alta registra el ID asignado bajo la categoría de `TodoService`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/identity",
    "remember": "`SignInManager` comprueba la contraseña y emite una cookie de sesión. Identity guarda el hash en SQLite y el ID de la cuenta enlaza con el propietario de las tareas.",
    "related": [
      "lenguajes/csharp/aspnet-core/autorizacion",
      "lenguajes/csharp/aspnet-core/seguridad"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/customize-identity-model?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Controllers/AccountController.cs",
        "language": "csharp",
        "code": "using Microsoft.AspNetCore.Authorization;\nusing Microsoft.AspNetCore.Identity;\nusing Microsoft.AspNetCore.Mvc;\nusing Todo.Web.Models;\n\nnamespace Todo.Web.Controllers;\n\n[Route(\"cuenta\")]\npublic sealed class AccountController(SignInManager<IdentityUser<int>> accounts) : Controller\n{\n    [AllowAnonymous]\n    [HttpGet(\"entrar\")]\n    public IActionResult SignIn() => View(new SignInDto());\n\n    [AllowAnonymous]\n    [HttpPost(\"entrar\")]\n    [ValidateAntiForgeryToken]\n    public async Task<IActionResult> SignIn(SignInDto input)\n    {\n        if (!ModelState.IsValid)\n        {\n            Response.StatusCode = StatusCodes.Status400BadRequest;\n            return View(input);\n        }\n\n        var result = await accounts.PasswordSignInAsync(input.UserName.Trim(), input.Password,\n            isPersistent: false, lockoutOnFailure: true);\n        if (result.Succeeded) return RedirectToAction(nameof(TodoController.Index), \"Todo\");\n\n        Response.StatusCode = StatusCodes.Status401Unauthorized;\n        ModelState.AddModelError(string.Empty, \"No se pudo iniciar sesión.\");\n        return View(input);\n    }\n\n    [Authorize]\n    [HttpPost(\"salir\")]\n    [ValidateAntiForgeryToken]\n    public async Task<IActionResult> EndSession()\n    {\n        await accounts.SignOutAsync();\n        return RedirectToAction(nameof(SignIn));\n    }\n}",
        "id": "csharp/aspnet-core/identity/identity-todo-web",
        "title": "Iniciar sesión con una cuenta del ejercicio",
        "instructions": "Inicializa a Ana según el README del ZIP. Abre `/cuenta/entrar`, inicia sesión, consulta la API y cierra la sesión desde el listado.",
        "requirements": "SDK .NET fijado en `global.json`, paquetes de la solución y una contraseña de práctica introducida al iniciar el servidor.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# En Bash o Zsh, escribe la contraseña de práctica cuando read espere.\nread -rs Todo__Passwords__Ana\nexport Todo__Passwords__Ana\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Un inicio válido redirige a `/todo` y muestra las tareas de Ana. Después de cerrar la sesión, la API devuelve `401`."
        },
        "textOutput": "Un inicio válido redirige a `/todo` y muestra las tareas de Ana. Después de cerrar la sesión, la API devuelve `401`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/autorizacion",
    "remember": "`Editor` permite escribir. La consulta compara el propietario con el ID de la sesión, incluso cuando dos personas tienen el mismo rol.",
    "related": [
      "lenguajes/csharp/aspnet-core/identity",
      "lenguajes/csharp/acceso-a-datos/consultas"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/security/authorization/roles?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Services/TodoService.cs",
        "language": "csharp",
        "code": "using System.Linq.Expressions;\nusing Microsoft.EntityFrameworkCore;\nusing Microsoft.Extensions.Options;\nusing Todo.Core.Models;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\n\nnamespace Todo.Web.Services;\n\npublic sealed class TodoService(TodoDbContext database, IOptions<TodoOptions> options, ILogger<TodoService> logger)\n{\n    private readonly TodoOptions settings = options.Value;\n    private static readonly Expression<Func<TodoItem, TodoResponse>> ToResponse =\n        item => new(item.Id, item.Title, item.IsDone);\n    private IQueryable<TodoItem> OwnedTasks(int ownerId) => database.TodoItems.Where(task => task.UserId == ownerId);\n\n    public string Heading => settings.Heading;\n\n    public Task<TodoResponse[]> ListAsync(int ownerId, CancellationToken token) =>\n        OwnedTasks(ownerId).AsNoTracking().OrderBy(task => task.Id).Select(ToResponse).ToArrayAsync(token);\n\n    public Task<TodoResponse?> FindAsync(int ownerId, int id, CancellationToken token) =>\n        TaskById(ownerId, id).AsNoTracking().Select(ToResponse).SingleOrDefaultAsync(token);\n\n    public async Task<TodoResponse> CreateAsync(int ownerId, CreateTodoDto input, CancellationToken token)\n    {\n        var item = new TodoItem(0, ownerId, input.Title.Trim(), Priority.Medium, false, null, 0m);\n        database.TodoItems.Add(item);\n        await database.SaveChangesAsync(token);\n        logger.LogInformation(\"Se agregó la tarea {TodoId}.\", item.Id);\n        return new TodoResponse(item.Id, item.Title, item.IsDone);\n    }\n\n    public async Task<bool> UpdateAsync(int ownerId, int id, UpdateTodoDto input, CancellationToken token)\n    {\n        string title = input.Title.Trim();\n        bool isDone = input.IsDone!.Value;\n        return await TaskById(ownerId, id).ExecuteUpdateAsync(setters => setters\n            .SetProperty(task => task.Title, title)\n            .SetProperty(task => task.IsDone, isDone), token) == 1;\n    }\n\n    public async Task<bool> CompleteAsync(int ownerId, int id, CancellationToken token) =>\n        await TaskById(ownerId, id).ExecuteUpdateAsync(setters => setters.SetProperty(task => task.IsDone, true), token) == 1;\n\n    public async Task<bool> DeleteAsync(int ownerId, int id, CancellationToken token) =>\n        await TaskById(ownerId, id).ExecuteDeleteAsync(token) == 1;\n\n    private IQueryable<TodoItem> TaskById(int ownerId, int id) => OwnedTasks(ownerId).Where(task => task.Id == id);\n}",
        "id": "csharp/aspnet-core/autorizacion/autorizacion-todo-web",
        "title": "Comprobar un rol de lectura y una tarea de otra cuenta",
        "instructions": "Ejecuta las pruebas de Eva y de los dos editores. Observa qué se comprueba antes de buscar la tarea y cómo se filtra la fila en SQLite.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet test Todo.Web.slnx --no-restore --filter 'FullyQualifiedName~ReadersCanList|FullyQualifiedName~AnEditorCannotRead'",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La API devuelve `403` cuando Eva intenta escribir. Cuando Ana intenta acceder a la tarea de Luis, recibe `404` y la tarea de Luis conserva su estado."
        },
        "textOutput": "La API devuelve `403` cuando Eva intenta escribir. Cuando Ana intenta acceder a la tarea de Luis, recibe `404` y la tarea de Luis conserva su estado.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/seguridad",
    "remember": "Los formularios MVC envían un campo oculto. El cliente JSON obtiene un token en `/api/todo/antiforgery` y lo envía en `X-Todo-Antiforgery` al escribir. La sesión y el token cumplen funciones distintas.",
    "related": [
      "lenguajes/csharp/aspnet-core/autorizacion",
      "lenguajes/csharp/aspnet-core/model-binding"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web/Services/TodoAntiforgeryFilter.cs",
        "language": "csharp",
        "code": "using Microsoft.AspNetCore.Antiforgery;\n\nnamespace Todo.Web.Services;\n\npublic sealed class TodoAntiforgeryFilter(IAntiforgery antiforgery) : IEndpointFilter\n{\n    public async ValueTask<object?> InvokeAsync(EndpointFilterInvocationContext context, EndpointFilterDelegate next) =>\n        await antiforgery.IsRequestValidAsync(context.HttpContext) ? await next(context) : TypedResults.BadRequest();\n}",
        "id": "csharp/aspnet-core/seguridad/seguridad-todo-web",
        "title": "Rechazar una escritura sin token válido",
        "instructions": "Comprueba las escrituras de un editor con el token ausente y con un valor alterado. Al final, el cliente lee las tareas originales.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet test Todo.Web.slnx --no-restore --filter FullyQualifiedName~WritesWithoutAValidAntiforgeryToken",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "MVC y la API devuelven `400` en ambos casos. SQLite conserva las mismas tareas."
        },
        "textOutput": "MVC y la API devuelven `400` en ambos casos. SQLite conserva las mismas tareas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/aspnet-core/pruebas-http",
    "remember": "Comprueba el estado, el contenido y los efectos de la petición. Así se prueban juntos el enrutamiento, la validación y la inyección.",
    "related": [
      "lenguajes/csharp/pruebas/integracion"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Todo.Web.Tests/TodoRoutesTests.cs",
        "language": "csharp",
        "code": "[Fact]\npublic async Task BothSurfacesListTheSameSeededTasks()\n{\n    using var client = await database.SignInAsync(App);\n\n    using var health = await client.GetAsync(\"/health\");\n    Assert.Equal(HttpStatusCode.OK, health.StatusCode);\n    Assert.Equal(\"ok\", await health.Content.ReadAsStringAsync());\n\n    var tasks = await ListTasks(client);\n    Assert.Equal(new[] { 1, 2, 3 }, tasks.Select(task => task.Id));\n    Assert.Equal(new[] { \"Leer\", \"Probar\", \"Revisar\" }, tasks.Select(task => task.Title));\n    Assert.True(tasks[1].IsDone);\n    var html = await client.GetStringAsync(\"/todo\");\n    foreach (var task in tasks) Assert.Contains(task.Title, html);\n    Assert.DoesNotContain(\"Diseñar\", WebUtility.HtmlDecode(html));\n}",
        "id": "csharp/aspnet-core/pruebas-http/pruebas-http-todo-web",
        "title": "Ejecutar las pruebas HTTP de todo-web",
        "instructions": "Ejecuta la solución descomprimida. El host de pruebas de ASP.NET Core usa claves de configuración y una semilla independientes por caso.",
        "requirements": "SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet test Todo.Web.slnx --no-build --no-restore",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Pasan 24 casos. Incluyen sesión, roles, propiedad, antiforgery, entradas inválidas, CRUD y persistencia en SQLite."
        },
        "textOutput": "Pasan 24 casos. Incluyen sesión, roles, propiedad, antiforgery, entradas inválidas, CRUD y persistencia en SQLite.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
