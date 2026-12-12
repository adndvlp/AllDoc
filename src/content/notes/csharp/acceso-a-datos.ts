// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/acceso-a-datos/definicion",
    "remember": "Un archivo SQLite conserva las tareas entre reinicios. Las migraciones preparan el esquema y los datos iniciales.",
    "related": [
      "lenguajes/csharp/aspnet-core/definicion",
      "lenguajes/csharp/acceso-a-datos/migraciones"
    ],
    "reference": "https://learn.microsoft.com/en-us/ef/core/providers/sqlite/",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ncd Todo.Web\ndotnet tool restore\ndotnet ef database update --no-build\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --no-build --no-launch-profile",
        "id": "csharp/acceso-a-datos/definicion/definicion-todo-web",
        "title": "Preparar todo-web con SQLite",
        "instructions": "Crea el archivo de práctica con las migraciones, inicia la aplicación y entra como Ana.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ncd Todo.Web\ndotnet tool restore\ndotnet ef database update --no-build\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Aparece `todo.db` en `Todo.Web`. `/api/todo` devuelve las tareas `1`, `2` y `3` de Ana."
        },
        "textOutput": "Aparece `todo.db` en `Todo.Web`. `/api/todo` devuelve las tareas `1`, `2` y `3` de Ana.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/ado-net",
    "remember": "Abre la conexión cuando vayas a usarla y libérala cuando termines. La cadena de conexión describe el servidor, la base y las credenciales.",
    "related": [
      "lenguajes/csharp/acceso-a-datos/parametros-sql"
    ],
    "reference": "https://learn.microsoft.com/en-us/sql/connect/ado-net/introduction-microsoft-data-sqlclient-namespace",
    "examples": [
      {
        "filename": "Program.cs",
        "language": "csharp",
        "code": "using System.Data;\nusing Microsoft.Data.SqlClient;\n\nconst string setting = \"ALLDOC_TODO_SQLSERVER_CONNECTION_STRING\";\nstring? connectionString = Environment.GetEnvironmentVariable(setting);\nif (string.IsNullOrWhiteSpace(connectionString))\n{\n    Console.Error.WriteLine($\"Configura {setting} con una base de SQL Server de práctica.\");\n    return 2;\n}\n\nvar settings = new SqlConnectionStringBuilder(connectionString);\nif (settings.InitialCatalog.ToLowerInvariant() is \"\" or \"master\" or \"msdb\" or \"model\" or \"tempdb\")\n{\n    Console.Error.WriteLine(\"Indica una base de práctica en el parámetro Database.\");\n    return 2;\n}\n\nusing var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(30));\nCancellationToken token = timeout.Token;\nawait using var connection = new SqlConnection(settings.ConnectionString);\nawait connection.OpenAsync(token);\nawait PrepareAsync(connection, token);\nConsole.WriteLine(\"Conexión: SQL Server\");\n\nconst int owner = 1;\nconst string title = \"Preparar reunión de O'Brien\";\nvar tasks = new TodoCommands(connection);\nvar initial = await tasks.ListAsync(owner, token);\nConsole.WriteLine(\"Ana: \" + string.Join(\",\", initial.Select(task => task.Id)));\n\nawait using (var transaction = (SqlTransaction)await connection.BeginTransactionAsync(token))\n{\n    var commands = new TodoCommands(connection, transaction);\n    int id = await commands.CreateAsync(owner, title, token);\n    var added = await commands.FindAsync(owner, id, token);\n    Require(added is { IsDone: false } && added.Title == title, \"El alta debe conservar el título.\");\n    Require(await commands.FindAsync(2, id, token) is null, \"El filtro debe limitar el listado al propietario.\");\n    Console.WriteLine($\"Título guardado: {added!.Title}\");\n    Require(await commands.CompleteAsync(owner, id, token), \"Se esperaba actualizar una fila.\");\n    Require(await commands.FindAsync(owner, id, token) is { IsDone: true }, \"La lectura debe reflejar el cambio.\");\n    Console.WriteLine(\"Actualización: completada\");\n    Require(await commands.DeleteAsync(owner, id, token), \"Se esperaba borrar la fila creada.\");\n    await transaction.CommitAsync(token);\n    Require(await tasks.FindAsync(owner, id, token) is null, \"El borrado debe persistir después del commit.\");\n    Console.WriteLine(\"Eliminación: confirmada\");\n}\n\nint temporaryId;\nawait using (var transaction = (SqlTransaction)await connection.BeginTransactionAsync(token))\n{\n    var commands = new TodoCommands(connection, transaction);\n    temporaryId = await commands.CreateAsync(owner, \"Tarea temporal\", token);\n    Require(await commands.FindAsync(owner, temporaryId, token) is not null, \"La transacción debe ver su alta.\");\n    Console.WriteLine($\"Tareas dentro de la transacción: {(await commands.ListAsync(owner, token)).Count}\");\n    await transaction.RollbackAsync(token);\n}\nvar final = await tasks.ListAsync(owner, token);\nRequire(await tasks.FindAsync(owner, temporaryId, token) is null && initial.SequenceEqual(final),\n    \"El rollback debe conservar el listado inicial.\");\nConsole.WriteLine($\"Tareas después de revertir: {final.Count}\");\nreturn 0;\n\nstatic async Task PrepareAsync(SqlConnection connection, CancellationToken token)\n{\n    await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(IsolationLevel.Serializable, token);\n    foreach (var name in new[] { \"schema.sql\", \"seed.sql\" })\n    {\n        string sql = await File.ReadAllTextAsync(Path.Combine(AppContext.BaseDirectory, name), token);\n        using var command = new SqlCommand(sql, connection, transaction);\n        await command.ExecuteNonQueryAsync(token);\n    }\n    await transaction.CommitAsync(token);\n}\n\nstatic void Require(bool condition, string message)\n{\n    if (!condition) throw new InvalidOperationException(message);\n}",
        "id": "csharp/acceso-a-datos/ado-net/ado-net-ado-sqlserver",
        "title": "Abrir la conexión de SQL Server",
        "instructions": "Configura `ALLDOC_TODO_SQLSERVER_CONNECTION_STRING` con una base de práctica y ejecuta el proyecto.",
        "requirements": "SDK .NET fijado y una base de SQL Server de práctica configurada según el README.",
        "commands": "dotnet restore AdoSqlServer.csproj --locked-mode\ndotnet build AdoSqlServer.csproj --no-restore\ndotnet run --project AdoSqlServer.csproj --no-build",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/ado-sqlserver.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La consola indica `Conexión: SQL Server` y lista los IDs `1,2,3` de Ana."
        },
        "textOutput": "La consola indica `Conexión: SQL Server` y lista los IDs `1,2,3` de Ana.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/parametros-sql",
    "remember": "Usa parámetros para valores como títulos e IDs. Define nombres de tablas y columnas en el SQL del programa.",
    "related": [
      "lenguajes/csharp/acceso-a-datos/crud",
      "lenguajes/csharp/acceso-a-datos/transacciones"
    ],
    "reference": "https://learn.microsoft.com/en-us/sql/connect/ado-net/configure-parameters",
    "examples": [
      {
        "filename": "TodoCommands.cs",
        "language": "csharp",
        "code": "public async Task<int> CreateAsync(int ownerId, string title, CancellationToken token)\n{\n    using var command = ForOwner(\"\"\"\n        INSERT dbo.AllDocTodoItems (UserId, Title, IsDone)\n        OUTPUT INSERTED.Id\n        VALUES (@ownerId, @title, 0);\n        \"\"\", ownerId);\n    command.Parameters.Add(\"@title\", SqlDbType.NVarChar, 120).Value = title;\n    return (int)(await command.ExecuteScalarAsync(token)\n        ?? throw new InvalidOperationException(\"El alta debe devolver el ID generado.\"));\n}",
        "id": "csharp/acceso-a-datos/parametros-sql/parametros-sql-ado-sqlserver",
        "title": "Enviar un título como parámetro",
        "instructions": "Localiza `@title` en el `INSERT` y el tipo `NVarChar` de su parámetro. Ejecuta la demostración con el motor de prueba.",
        "requirements": "SDK .NET fijado y una base de SQL Server de práctica configurada según el README.",
        "commands": "dotnet restore AdoSqlServer.csproj --locked-mode\ndotnet build AdoSqlServer.csproj --no-restore\ndotnet run --project AdoSqlServer.csproj --no-build",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/ado-sqlserver.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "SQL Server devuelve un nuevo ID y conserva entero el título `Preparar reunión de O'Brien`."
        },
        "textOutput": "SQL Server devuelve un nuevo ID y conserva entero el título `Preparar reunión de O'Brien`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/crud",
    "remember": "Lee `Location` tras el alta para consultar la tarea recién creada. Actualiza y borra esa misma tarea con su ID.",
    "related": [
      "lenguajes/csharp/acceso-a-datos/guardar"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/tutorials/first-web-api?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "id": "csharp/acceso-a-datos/crud/crud-todo-web",
        "title": "Crear, consultar, actualizar y borrar una tarea",
        "instructions": "Inicia con una base SQLite nueva y entra como Ana. Ejecuta el bloque de API del README desde la consola del navegador. Sigue `Location` para reutilizar el ID asignado.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Las peticiones devuelven `201`, `200`, `204`, `204` y `404`, en ese orden."
        },
        "textOutput": "Las peticiones devuelven `201`, `200`, `204`, `204` y `404`, en ese orden.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/transacciones",
    "remember": "Asocia los comandos a su transacción. Lee el estado después de confirmar o revertir para comprobar el efecto real.",
    "reference": "https://learn.microsoft.com/en-us/sql/connect/ado-net/local-transactions",
    "examples": [
      {
        "filename": "Program.cs",
        "language": "csharp",
        "code": "using System.Data;\nusing Microsoft.Data.SqlClient;\n\nconst string setting = \"ALLDOC_TODO_SQLSERVER_CONNECTION_STRING\";\nstring? connectionString = Environment.GetEnvironmentVariable(setting);\nif (string.IsNullOrWhiteSpace(connectionString))\n{\n    Console.Error.WriteLine($\"Configura {setting} con una base de SQL Server de práctica.\");\n    return 2;\n}\n\nvar settings = new SqlConnectionStringBuilder(connectionString);\nif (settings.InitialCatalog.ToLowerInvariant() is \"\" or \"master\" or \"msdb\" or \"model\" or \"tempdb\")\n{\n    Console.Error.WriteLine(\"Indica una base de práctica en el parámetro Database.\");\n    return 2;\n}\n\nusing var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(30));\nCancellationToken token = timeout.Token;\nawait using var connection = new SqlConnection(settings.ConnectionString);\nawait connection.OpenAsync(token);\nawait PrepareAsync(connection, token);\nConsole.WriteLine(\"Conexión: SQL Server\");\n\nconst int owner = 1;\nconst string title = \"Preparar reunión de O'Brien\";\nvar tasks = new TodoCommands(connection);\nvar initial = await tasks.ListAsync(owner, token);\nConsole.WriteLine(\"Ana: \" + string.Join(\",\", initial.Select(task => task.Id)));\n\nawait using (var transaction = (SqlTransaction)await connection.BeginTransactionAsync(token))\n{\n    var commands = new TodoCommands(connection, transaction);\n    int id = await commands.CreateAsync(owner, title, token);\n    var added = await commands.FindAsync(owner, id, token);\n    Require(added is { IsDone: false } && added.Title == title, \"El alta debe conservar el título.\");\n    Require(await commands.FindAsync(2, id, token) is null, \"El filtro debe limitar el listado al propietario.\");\n    Console.WriteLine($\"Título guardado: {added!.Title}\");\n    Require(await commands.CompleteAsync(owner, id, token), \"Se esperaba actualizar una fila.\");\n    Require(await commands.FindAsync(owner, id, token) is { IsDone: true }, \"La lectura debe reflejar el cambio.\");\n    Console.WriteLine(\"Actualización: completada\");\n    Require(await commands.DeleteAsync(owner, id, token), \"Se esperaba borrar la fila creada.\");\n    await transaction.CommitAsync(token);\n    Require(await tasks.FindAsync(owner, id, token) is null, \"El borrado debe persistir después del commit.\");\n    Console.WriteLine(\"Eliminación: confirmada\");\n}\n\nint temporaryId;\nawait using (var transaction = (SqlTransaction)await connection.BeginTransactionAsync(token))\n{\n    var commands = new TodoCommands(connection, transaction);\n    temporaryId = await commands.CreateAsync(owner, \"Tarea temporal\", token);\n    Require(await commands.FindAsync(owner, temporaryId, token) is not null, \"La transacción debe ver su alta.\");\n    Console.WriteLine($\"Tareas dentro de la transacción: {(await commands.ListAsync(owner, token)).Count}\");\n    await transaction.RollbackAsync(token);\n}\nvar final = await tasks.ListAsync(owner, token);\nRequire(await tasks.FindAsync(owner, temporaryId, token) is null && initial.SequenceEqual(final),\n    \"El rollback debe conservar el listado inicial.\");\nConsole.WriteLine($\"Tareas después de revertir: {final.Count}\");\nreturn 0;\n\nstatic async Task PrepareAsync(SqlConnection connection, CancellationToken token)\n{\n    await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(IsolationLevel.Serializable, token);\n    foreach (var name in new[] { \"schema.sql\", \"seed.sql\" })\n    {\n        string sql = await File.ReadAllTextAsync(Path.Combine(AppContext.BaseDirectory, name), token);\n        using var command = new SqlCommand(sql, connection, transaction);\n        await command.ExecuteNonQueryAsync(token);\n    }\n    await transaction.CommitAsync(token);\n}\n\nstatic void Require(bool condition, string message)\n{\n    if (!condition) throw new InvalidOperationException(message);\n}",
        "id": "csharp/acceso-a-datos/transacciones/transacciones-ado-sqlserver",
        "title": "Insertar una tarea temporal y revertirla",
        "instructions": "Sigue la segunda transacción de `Program.cs`. Prueba cómo cambia el contador al leer antes y después del `RollbackAsync`.",
        "requirements": "SDK .NET fijado y una base de SQL Server de práctica configurada según el README.",
        "commands": "dotnet restore AdoSqlServer.csproj --locked-mode\ndotnet build AdoSqlServer.csproj --no-restore\ndotnet run --project AdoSqlServer.csproj --no-build",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/ado-sqlserver.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El listado temporal de Ana tiene cuatro tareas. Después de revertir, vuelve a tener tres."
        },
        "textOutput": "El listado temporal de Ana tiene cuatro tareas. Después de revertir, vuelve a tener tres.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/ef-core",
    "remember": "Registra el contexto con el proveedor de la aplicación. En ASP.NET Core cada petición obtiene su propia instancia del contexto.",
    "reference": "https://learn.microsoft.com/en-us/ef/core/dbcontext-configuration/",
    "examples": [
      {
        "filename": "Todo.Web/Program.cs",
        "language": "csharp",
        "code": "using System.Security.Claims;\nusing System.Text.Json.Serialization;\nusing Microsoft.AspNetCore.Antiforgery;\nusing Microsoft.AspNetCore.DataProtection;\nusing Microsoft.AspNetCore.Identity;\nusing Microsoft.EntityFrameworkCore;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\nusing Todo.Web.Services;\n\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddControllersWithViews();\nbuilder.Services.AddProblemDetails();\nbuilder.Services.AddValidation();\nbuilder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);\nbuilder.Services.ConfigureHttpJsonOptions(options =>\n    options.SerializerOptions.UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow);\n\nbuilder.Services.AddOptions<TodoOptions>()\n    .BindConfiguration(\"Todo\")\n    .Validate(options => !string.IsNullOrWhiteSpace(options.Heading), \"Configura un encabezado.\")\n    .ValidateOnStart();\nbuilder.Services.AddDbContext<TodoDbContext>(options =>\n    options.UseSqlite(builder.Configuration.GetConnectionString(\"Todo\")\n        ?? throw new InvalidOperationException(\"Configura ConnectionStrings:Todo.\")));\nbuilder.Services.AddScoped<TodoService>();\nbuilder.Services.AddIdentity<IdentityUser<int>, IdentityRole<int>>(options => options.Password.RequiredLength = 12)\n    .AddEntityFrameworkStores<TodoDbContext>();\nbuilder.Services.ConfigureApplicationCookie(options =>\n{\n    options.LoginPath = \"/cuenta/entrar\";\n    options.Cookie.Name = \"AllDoc.TodoWeb\";\n    options.Events.OnRedirectToAccessDenied = context =>\n    {\n        context.Response.StatusCode = StatusCodes.Status403Forbidden;\n        return Task.CompletedTask;\n    };\n});\nbuilder.Services.AddAuthorization(options =>\n    options.AddPolicy(TodoAccess.EditPolicy, policy => policy.RequireRole(TodoAccess.EditorRole)));\nbuilder.Services.AddAntiforgery(options => options.HeaderName = TodoAccess.AntiforgeryHeader);\nbuilder.Services.AddDataProtection().SetApplicationName(\"AllDoc.TodoWeb\").PersistKeysToFileSystem(\n    new DirectoryInfo(Path.Combine(builder.Environment.ContentRootPath, \".keys\")));\n\nvar app = builder.Build();\nawait using (var scope = app.Services.CreateAsyncScope())\n{\n    var database = scope.ServiceProvider.GetRequiredService<TodoDbContext>();\n    await database.Database.MigrateAsync();\n    await TodoAccounts.ProvisionAsync(scope.ServiceProvider, app.Configuration);\n}\napp.UseExceptionHandler();\napp.UseStatusCodePages();\napp.UseRouting();\napp.UseAuthentication();\napp.UseAuthorization();\n\napp.MapGet(\"/\", () => TypedResults.Redirect(\"/todo\"));\napp.MapGet(\"/health\", () => TypedResults.Text(\"ok\"));\napp.MapControllers();\n\nconst string tasksPath = \"/api/todo\";\nvar api = app.MapGroup(tasksPath).DisableCookieRedirect().RequireAuthorization();\napi.MapGet(\"/antiforgery\", (HttpContext context, IAntiforgery antiforgery) =>\n    TypedResults.Ok(new { requestToken = antiforgery.GetAndStoreTokens(context).RequestToken }));\napi.MapGet(\"/\", async (ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    TypedResults.Ok(await tasks.ListAsync(TodoAccess.OwnerId(user), token)));\napi.MapGet(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.FindAsync(TodoAccess.OwnerId(user), id, token) is { } task ? Results.Ok(task) : Results.NotFound());\n\nvar edits = api.MapGroup(\"\").RequireAuthorization(TodoAccess.EditPolicy).AddEndpointFilter<TodoAntiforgeryFilter>();\nedits.MapPost(\"/\", async (CreateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n{\n    var task = await tasks.CreateAsync(TodoAccess.OwnerId(user), input, token);\n    return TypedResults.Created($\"{tasksPath}/{task.Id}\", task);\n});\nedits.MapPut(\"/{id:int}\", async (int id, UpdateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.UpdateAsync(TodoAccess.OwnerId(user), id, input, token) ? Results.NoContent() : Results.NotFound());\nedits.MapDelete(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.DeleteAsync(TodoAccess.OwnerId(user), id, token) ? Results.NoContent() : Results.NotFound());\n\napp.Run();\n\npublic partial class Program { }",
        "id": "csharp/acceso-a-datos/ef-core/ef-core-todo-web",
        "title": "Conectar el contexto con SQLite",
        "instructions": "Busca `AddDbContext` y `UseSqlite` en `Program.cs`. Inicia la aplicación, entra como Ana y abre `/api/todo` en el mismo navegador.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\n# Inicializa la cuenta desde el README del ZIP antes de arrancar.\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El contexto abre el archivo configurado y la API devuelve `200` con las tareas de Ana."
        },
        "textOutput": "El contexto abre el archivo configurado y la API devuelve `200` con las tareas de Ana.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/db-set",
    "remember": "En `todo-web`, `UserId` referencia `Users.Id`. La base permite usuarios sin tareas y rechaza una tarea con un propietario inexistente.",
    "reference": "https://learn.microsoft.com/en-us/ef/core/modeling/relationships",
    "examples": [
      {
        "filename": "Todo.Web/Data/TodoDbContext.cs",
        "language": "csharp",
        "code": "using Microsoft.AspNetCore.Identity;\nusing Microsoft.AspNetCore.Identity.EntityFrameworkCore;\nusing Microsoft.EntityFrameworkCore;\nusing Todo.Core;\nusing Todo.Core.Models;\n\nnamespace Todo.Web.Data;\n\npublic sealed class TodoDbContext(DbContextOptions<TodoDbContext> options)\n    : IdentityDbContext<IdentityUser<int>, IdentityRole<int>, int>(options)\n{\n    public DbSet<User> DomainUsers => Set<User>();\n    public DbSet<TodoItem> TodoItems => Set<TodoItem>();\n\n    protected override void OnModelCreating(ModelBuilder modelBuilder)\n    {\n        base.OnModelCreating(modelBuilder);\n        modelBuilder.Entity<User>().ToTable(\"Users\").HasData(SeedData.Users);\n        modelBuilder.Entity<IdentityUser<int>>(entity =>\n        {\n            entity.Property(user => user.Id).ValueGeneratedNever();\n            entity.HasOne<User>().WithOne().HasForeignKey<IdentityUser<int>>(user => user.Id)\n                .OnDelete(DeleteBehavior.Restrict);\n        });\n        modelBuilder.Entity<TodoItem>(entity =>\n        {\n            entity.Property(task => task.Title).HasMaxLength(120);\n            entity.HasOne<User>().WithMany().HasForeignKey(task => task.UserId).OnDelete(DeleteBehavior.Restrict);\n            entity.HasData(SeedData.Tasks);\n        });\n    }\n}",
        "id": "csharp/acceso-a-datos/db-set/db-set-todo-web",
        "title": "Comprobar la semilla y la clave externa de SQLite",
        "instructions": "Ejecuta la prueba que consulta la semilla y luego intenta añadir una tarea con un propietario que no existe.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet test Todo.Web.slnx --no-build --no-restore --filter FullyQualifiedName~AppliesTheMigrationAndPreservesTheSeedAndForeignKey",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La prueba encuentra tres usuarios y seis tareas. Eva tiene cero tareas y SQLite rechaza la clave externa inexistente."
        },
        "textOutput": "La prueba encuentra tres usuarios y seis tareas. Eva tiene cero tareas y SQLite rechaza la clave externa inexistente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/migraciones",
    "remember": "Restaura la herramienta fijada en el manifiesto y aplica la migración publicada a la base de práctica.",
    "related": [
      "lenguajes/csharp/acceso-a-datos/db-set",
      "lenguajes/csharp/acceso-a-datos/pruebas-datos"
    ],
    "reference": "https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ncd Todo.Web\ndotnet tool restore\ndotnet ef database update --no-build\ndotnet ef migrations list --no-build",
        "id": "csharp/acceso-a-datos/migraciones/migraciones-todo-web",
        "title": "Aplicar las migraciones desde la CLI",
        "instructions": "Ejecuta la migración sobre una base nueva y lista las migraciones desde el proyecto web.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ncd Todo.Web\ndotnet tool restore\ndotnet ef database update --no-build\ndotnet ef migrations list --no-build",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "SQLite registra `InitialCreate`, que crea `Users` y `TodoItems`, y `AddIdentity`, que crea las tablas de cuentas y roles."
        },
        "textOutput": "SQLite registra `InitialCreate`, que crea `Users` y `TodoItems`, y `AddIdentity`, que crea las tablas de cuentas y roles.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/consultas",
    "remember": "Mantén el filtro y el orden en el `IQueryable` antes de materializarlo. Comprueba qué SQL ejecuta el proveedor real.",
    "reference": "https://learn.microsoft.com/en-us/ef/core/querying/tracking",
    "examples": [
      {
        "filename": "Todo.Web.Tests/TodoDataTests.cs",
        "language": "csharp",
        "code": "[Fact]\npublic async Task FiltersAndOrdersInSqliteWithoutTrackingReadResults()\n{\n    using var fixture = new TodoDatabase();\n    List<string> commands = [];\n    await using var database = new TodoDbContext(new DbContextOptionsBuilder<TodoDbContext>()\n        .UseSqlite(fixture.ConnectionString)\n        .LogTo(commands.Add, [RelationalEventId.CommandExecuted])\n        .Options);\n    await database.Database.MigrateAsync();\n    commands.Clear();\n    var service = new TodoService(database, Options.Create(new TodoOptions()), NullLogger<TodoService>.Instance);\n\n    var rows = await service.ListAsync(1, CancellationToken.None);\n\n    Assert.Equal(new[] { 1, 2, 3 }, rows.Select(task => task.Id));\n    Assert.Empty(database.ChangeTracker.Entries());\n    var select = Assert.Single(commands);\n    Assert.Contains(\"WHERE\", select);\n    Assert.Contains(\"\\\"UserId\\\" = @\", select);\n    Assert.Contains(\"ORDER BY\", select);\n}",
        "id": "csharp/acceso-a-datos/consultas/consultas-todo-web",
        "title": "Comprobar el filtro que se ejecuta en SQLite",
        "instructions": "Ejecuta el caso que captura el comando de lectura del servicio. Comprueba el filtro y el orden sin depender de un proveedor en memoria.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet test Todo.Web.slnx --no-build --no-restore --filter FullyQualifiedName~FiltersAndOrdersInSqliteWithoutTrackingReadResults",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El comando ejecutado contiene `WHERE` y `ORDER BY`. Devuelve los IDs `1,2,3` y el registro de seguimiento queda vacío."
        },
        "textOutput": "El comando ejecutado contiene `WHERE` y `ORDER BY`. Devuelve los IDs `1,2,3` y el registro de seguimiento queda vacío.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/guardar",
    "remember": "Responde tras esperar la escritura. `ExecuteUpdateAsync` y `ExecuteDeleteAsync` ejecutan su propia instrucción SQL y devuelven el número de filas que modificaron.",
    "related": [
      "lenguajes/csharp/acceso-a-datos/crud"
    ],
    "reference": "https://learn.microsoft.com/en-us/ef/core/saving/",
    "examples": [
      {
        "filename": "Todo.Web/Services/TodoService.cs",
        "language": "csharp",
        "code": "public async Task<TodoResponse> CreateAsync(int ownerId, CreateTodoDto input, CancellationToken token)\n{\n    var item = new TodoItem(0, ownerId, input.Title.Trim(), Priority.Medium, false, null, 0m);\n    database.TodoItems.Add(item);\n    await database.SaveChangesAsync(token);\n    logger.LogInformation(\"Se agregó la tarea {TodoId}.\", item.Id);\n    return new TodoResponse(item.Id, item.Title, item.IsDone);\n}",
        "id": "csharp/acceso-a-datos/guardar/guardar-todo-web",
        "title": "Guardar un alta y recuperar el ID generado",
        "instructions": "Ejecuta la prueba que crea una tarea, sigue `Location` y reinicia el host con el mismo archivo SQLite. Después del reinicio, inicia sesión nuevamente y consulta la tarea.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet test Todo.Web.slnx --no-build --no-restore --filter FullyQualifiedName~CreationAndMvcCompletionSurviveAHostRestart",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La creación devuelve `201`. En una base nueva, la tarea tiene ID `7` y puede consultarse tras reiniciar."
        },
        "textOutput": "La creación devuelve `201`. En una base nueva, la tarea tiene ID `7` y puede consultarse tras reiniciar.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/proveedores",
    "remember": "El proveedor y la cadena de conexión determinan el motor. `todo-web` usa SQLite con EF Core y el laboratorio ADO.NET usa SQL Server.",
    "related": [
      "lenguajes/csharp/acceso-a-datos/ef-core",
      "lenguajes/csharp/acceso-a-datos/ado-net"
    ],
    "reference": "https://learn.microsoft.com/en-us/ef/core/providers/",
    "examples": [
      {
        "filename": "AdoSqlServer.csproj",
        "language": "xml",
        "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>enable</ImplicitUsings>\n    <RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>\n  </PropertyGroup>\n  <ItemGroup>\n    <PackageReference Include=\"Microsoft.Data.SqlClient\" Version=\"[6.1.8]\" />\n    <None Update=\"schema.sql;seed.sql\" CopyToOutputDirectory=\"PreserveNewest\" />\n  </ItemGroup>\n</Project>",
        "id": "csharp/acceso-a-datos/proveedores/proveedores-ado-sqlserver",
        "title": "Ejecutar el ejercicio con el proveedor de SQL Server",
        "instructions": "Usa una base vacía de SQL Server y configura la cadena de conexión del laboratorio ADO.NET. Para el ejercicio con archivo, abre la ficha de EF Core.",
        "requirements": "SDK .NET fijado y una base de SQL Server de práctica configurada según el README.",
        "commands": "dotnet restore AdoSqlServer.csproj --locked-mode\ndotnet build AdoSqlServer.csproj --no-restore\ndotnet run --project AdoSqlServer.csproj --no-build",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/ado-sqlserver.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El programa se conecta a SQL Server, prepara la semilla y ejecuta el CRUD y el rollback del ejemplo."
        },
        "textOutput": "El programa se conecta a SQL Server, prepara la semilla y ejecuta el CRUD y el rollback del ejemplo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/acceso-a-datos/pruebas-datos",
    "remember": "Crea un archivo por caso. Para comprobar persistencia, abre otra instancia del host sobre el mismo archivo.",
    "reference": "https://learn.microsoft.com/en-us/ef/core/testing/testing-with-the-database",
    "examples": [
      {
        "filename": "Todo.Web.Tests/TodoRoutesTests.cs",
        "language": "csharp",
        "code": "[Fact]\npublic async Task CreationAndMvcCompletionSurviveAHostRestart()\n{\n    using (var first = database.CreateHost())\n    using (var client = await database.SignInAsync(first))\n    {\n        using var created = await client.PostAsJsonAsync(\"/api/todo\", new { title = \"Guardar en SQLite\" });\n        Assert.Equal(HttpStatusCode.Created, created.StatusCode);\n        Assert.Equal(\"/api/todo/7\", created.Headers.Location?.OriginalString);\n        using var form = new FormUrlEncodedContent(new Dictionary<string, string>\n        {\n            [\"__RequestVerificationToken\"] = await TodoDatabase.ReadFormTokenAsync(client, \"/todo\")\n        });\n        using var completed = await client.PostAsync(\"/todo/7/completar\", form);\n        Assert.Equal(HttpStatusCode.Redirect, completed.StatusCode);\n    }\n\n    using var restarted = database.CreateHost(provisionAccounts: false);\n    using var after = await database.SignInAsync(restarted);\n    Assert.Equal(new TaskResponse(7, \"Guardar en SQLite\", true), await after.GetFromJsonAsync<TaskResponse>(\"/api/todo/7\"));\n    Assert.Contains(\"Guardar en SQLite · Completada\", await after.GetStringAsync(\"/todo\"));\n}",
        "id": "csharp/acceso-a-datos/pruebas-datos/pruebas-datos-todo-web",
        "title": "Verificar SQLite con las pruebas del proyecto",
        "instructions": "Ejecuta la solución descomprimida. Revisa el caso que cierra y vuelve a abrir el host después de completar una tarea.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet test Todo.Web.slnx --no-build --no-restore",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Pasan 24 casos. Incluyen migraciones, semilla, claves externas, SQL traducido, CRUD y persistencia al reiniciar."
        },
        "textOutput": "Pasan 24 casos. Incluyen migraciones, semilla, claves externas, SQL traducido, CRUD y persistencia al reiniciar.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
