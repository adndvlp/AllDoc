// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/acceso-a-datos/definicion",
    "remember": "Un archivo SQLite conserva las tareas entre reinicios. La semilla y el esquema se preparan con una migración.",
    "related": [
      "lenguajes/csharp/aspnet-core/definicion",
      "lenguajes/csharp/acceso-a-datos/migraciones"
    ],
    "reference": "https://learn.microsoft.com/en-us/ef/core/providers/sqlite/",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ncd Todo.Web\ndotnet tool restore\ndotnet ef database update --no-build\ndotnet run --no-build --no-launch-profile",
        "id": "csharp/acceso-a-datos/definicion/definicion-todo-web",
        "title": "Preparar todo-web con SQLite",
        "instructions": "Crea el archivo de práctica con la migración inicial e inicia `todo-web` desde esa carpeta.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ncd Todo.Web\ndotnet tool restore\ndotnet ef database update --no-build\ndotnet run --no-build --no-launch-profile",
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
        "code": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile\n# En otra terminal\ncurl -i -H 'Content-Type: application/json' --data '{\"title\":\"Preparar informe\"}' http://127.0.0.1:5050/api/todo\ncurl -i http://127.0.0.1:5050/api/todo/7\ncurl -i -X PUT -H 'Content-Type: application/json' --data '{\"title\":\"Informe listo\",\"isDone\":true}' http://127.0.0.1:5050/api/todo/7\ncurl -i -X DELETE http://127.0.0.1:5050/api/todo/7\ncurl -i http://127.0.0.1:5050/api/todo/7",
        "id": "csharp/acceso-a-datos/crud/crud-todo-web",
        "title": "Crear, consultar, actualizar y borrar una tarea",
        "instructions": "Usa una base SQLite nueva. En la segunda terminal, consulta `Location` del primer `POST`. El ejemplo usa el ID `7`.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile\n# En otra terminal\ncurl -i -H 'Content-Type: application/json' --data '{\"title\":\"Preparar informe\"}' http://127.0.0.1:5050/api/todo\ncurl -i http://127.0.0.1:5050/api/todo/7\ncurl -i -X PUT -H 'Content-Type: application/json' --data '{\"title\":\"Informe listo\",\"isDone\":true}' http://127.0.0.1:5050/api/todo/7\ncurl -i -X DELETE http://127.0.0.1:5050/api/todo/7\ncurl -i http://127.0.0.1:5050/api/todo/7",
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
        "code": "using System.Text.Json.Serialization;\nusing Microsoft.EntityFrameworkCore;\nusing Todo.Core;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\nusing Todo.Web.Services;\n\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddControllersWithViews();\nbuilder.Services.AddProblemDetails();\nbuilder.Services.AddValidation();\nbuilder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);\nbuilder.Services.ConfigureHttpJsonOptions(options =>\n    options.SerializerOptions.UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow);\n\nbuilder.Services.AddOptions<TodoOptions>()\n    .BindConfiguration(\"Todo\")\n    .Validate(options => SeedData.Users.Any(user => user.Id == options.DemoUserId)\n        && !string.IsNullOrWhiteSpace(options.Heading), \"Configura un usuario de la semilla y un encabezado.\")\n    .ValidateOnStart();\nbuilder.Services.AddDbContext<TodoDbContext>(options =>\n    options.UseSqlite(builder.Configuration.GetConnectionString(\"Todo\")\n        ?? throw new InvalidOperationException(\"Configura ConnectionStrings:Todo.\")));\nbuilder.Services.AddScoped<TodoService>();\n\nvar app = builder.Build();\nawait using (var scope = app.Services.CreateAsyncScope())\n{\n    var database = scope.ServiceProvider.GetRequiredService<TodoDbContext>();\n    await database.Database.MigrateAsync();\n}\napp.UseExceptionHandler();\napp.UseStatusCodePages();\n\napp.MapGet(\"/\", () => TypedResults.Redirect(\"/todo\"));\napp.MapGet(\"/health\", () => TypedResults.Text(\"ok\"));\napp.MapControllers();\n\nconst string tasksPath = \"/api/todo\";\nvar api = app.MapGroup(tasksPath);\napi.MapGet(\"/\", async (TodoService tasks, CancellationToken token) => TypedResults.Ok(await tasks.ListAsync(token)));\napi.MapGet(\"/{id:int}\", async (int id, TodoService tasks, CancellationToken token) =>\n    await tasks.FindAsync(id, token) is { } task ? Results.Ok(task) : Results.NotFound());\napi.MapPost(\"/\", async (CreateTodoDto input, TodoService tasks, CancellationToken token) =>\n{\n    var task = await tasks.CreateAsync(input, token);\n    return TypedResults.Created($\"{tasksPath}/{task.Id}\", task);\n});\napi.MapPut(\"/{id:int}\", async (int id, UpdateTodoDto input, TodoService tasks, CancellationToken token) =>\n    await tasks.UpdateAsync(id, input, token) ? Results.NoContent() : Results.NotFound());\napi.MapDelete(\"/{id:int}\", async (int id, TodoService tasks, CancellationToken token) =>\n    await tasks.DeleteAsync(id, token) ? Results.NoContent() : Results.NotFound());\n\napp.Run();\n\npublic partial class Program { }",
        "id": "csharp/acceso-a-datos/ef-core/ef-core-todo-web",
        "title": "Conectar el contexto con SQLite",
        "instructions": "Busca `AddDbContext` y `UseSqlite` en `Program.cs`. Inicia la aplicación y consulta el listado de la semilla.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile\n# En otra terminal\ncurl -i http://127.0.0.1:5050/api/todo",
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
        "code": "using Microsoft.EntityFrameworkCore;\nusing Todo.Core;\nusing Todo.Core.Models;\n\nnamespace Todo.Web.Data;\n\npublic sealed class TodoDbContext(DbContextOptions<TodoDbContext> options) : DbContext(options)\n{\n    public DbSet<User> Users => Set<User>();\n    public DbSet<TodoItem> TodoItems => Set<TodoItem>();\n\n    protected override void OnModelCreating(ModelBuilder modelBuilder)\n    {\n        modelBuilder.Entity<User>().HasData(SeedData.Users);\n        modelBuilder.Entity<TodoItem>(entity =>\n        {\n            entity.Property(task => task.Title).HasMaxLength(120);\n            entity.HasOne<User>().WithMany().HasForeignKey(task => task.UserId).OnDelete(DeleteBehavior.Restrict);\n            entity.HasData(SeedData.Tasks);\n        });\n    }\n}",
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
        "title": "Aplicar InitialCreate desde la CLI",
        "instructions": "Ejecuta la migración sobre una base nueva y lista las migraciones desde el proyecto web.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ncd Todo.Web\ndotnet tool restore\ndotnet ef database update --no-build\ndotnet ef migrations list --no-build",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "SQLite crea `Users` y `TodoItems` y registra la migración `InitialCreate`. La lista muestra su identificador."
        },
        "textOutput": "SQLite crea `Users` y `TodoItems` y registra la migración `InitialCreate`. La lista muestra su identificador.",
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
        "code": "[Fact]\npublic async Task FiltersAndOrdersInSqliteWithoutTrackingReadResults()\n{\n    using var fixture = new TodoDatabase();\n    List<string> commands = [];\n    await using var database = new TodoDbContext(new DbContextOptionsBuilder<TodoDbContext>()\n        .UseSqlite(fixture.ConnectionString)\n        .LogTo(commands.Add, [RelationalEventId.CommandExecuted])\n        .Options);\n    await database.Database.MigrateAsync();\n    commands.Clear();\n    var service = new TodoService(database, Options.Create(new TodoOptions()), NullLogger<TodoService>.Instance);\n\n    var rows = await service.ListAsync(CancellationToken.None);\n\n    Assert.Equal(new[] { 1, 2, 3 }, rows.Select(task => task.Id));\n    Assert.Empty(database.ChangeTracker.Entries());\n    var select = Assert.Single(commands);\n    Assert.Contains(\"WHERE\", select);\n    Assert.Contains(\"\\\"UserId\\\" = @\", select);\n    Assert.Contains(\"ORDER BY\", select);\n}",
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
        "code": "public async Task<TodoResponse> CreateAsync(CreateTodoDto input, CancellationToken token)\n{\n    var item = new TodoItem(0, settings.DemoUserId, input.Title.Trim(), Priority.Medium, false, null, 0m);\n    database.TodoItems.Add(item);\n    await database.SaveChangesAsync(token);\n    logger.LogInformation(\"Se agregó la tarea {TodoId}.\", item.Id);\n    return new TodoResponse(item.Id, item.Title, item.IsDone);\n}",
        "id": "csharp/acceso-a-datos/guardar/guardar-todo-web",
        "title": "Guardar un alta y recuperar el ID generado",
        "instructions": "Crea una tarea con SQLite y sigue la cabecera `Location`. Reinicia el proceso con el mismo `todo.db` y repite la consulta.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet build Todo.Web.slnx --no-restore\ndotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile\n# En otra terminal\ncurl -i -H 'Content-Type: application/json' --data '{\"title\":\"Guardar informe\"}' http://127.0.0.1:5050/api/todo\ncurl -i http://127.0.0.1:5050/api/todo/7",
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
        "code": "[Fact]\npublic async Task CreationAndMvcCompletionSurviveAHostRestart()\n{\n    using (var first = database.CreateHost())\n    using (var client = first.CreateClient(ClientOptions))\n    {\n        using var created = await client.PostAsJsonAsync(\"/api/todo\", new { title = \"Guardar en SQLite\" });\n        Assert.Equal(HttpStatusCode.Created, created.StatusCode);\n        Assert.Equal(\"/api/todo/7\", created.Headers.Location?.OriginalString);\n        using var form = new FormUrlEncodedContent(new Dictionary<string, string>\n        {\n            [\"__RequestVerificationToken\"] = await ReadFormToken(client)\n        });\n        using var completed = await client.PostAsync(\"/todo/7/completar\", form);\n        Assert.Equal(HttpStatusCode.Redirect, completed.StatusCode);\n    }\n\n    using var restarted = database.CreateHost();\n    using var after = restarted.CreateClient(ClientOptions);\n    Assert.Equal(new TaskResponse(7, \"Guardar en SQLite\", true), await after.GetFromJsonAsync<TaskResponse>(\"/api/todo/7\"));\n    Assert.Contains(\"Guardar en SQLite · Completada\", await after.GetStringAsync(\"/todo\"));\n}",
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
          "description": "Pasan 17 casos. Incluyen migración, semilla, claves externas, SQL traducido, CRUD y persistencia al reiniciar."
        },
        "textOutput": "Pasan 17 casos. Incluyen migración, semilla, claves externas, SQL traducido, CRUD y persistencia al reiniciar.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
