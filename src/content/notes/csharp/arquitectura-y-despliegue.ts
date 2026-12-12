// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/definicion",
    "remember": "Sigue la petición desde MVC o la API hasta SQLite. El laboratorio de Compose empaqueta la misma aplicación.",
    "related": [
      "lenguajes/csharp/aspnet-core/definicion",
      "lenguajes/csharp/acceso-a-datos/definicion"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
    "examples": [
      {
        "filename": "compose.yaml",
        "language": "yaml",
        "code": "services:\n  todo:\n    build: .\n    ports:\n      - \"127.0.0.1:${TODO_PORT:-5050}:8080\"\n    environment:\n      Todo__Passwords__Ana: ${TODO_ANA_PASSWORD:-}\n    volumes:\n      - todo-data:/data\n\nvolumes:\n  todo-data:",
        "id": "csharp/arquitectura-y-despliegue/definicion/definicion-proyecto",
        "title": "Identificar el servicio y su base de datos",
        "instructions": "Descomprime todo-deploy e inicia el servicio según el README. Ubica el proceso Kestrel, la ruta de salud y el directorio de datos.",
        "requirements": "Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.",
        "commands": "# Inicializa TODO_ANA_PASSWORD como indica el README.\ndocker compose up --build -d\ncurl -fsS http://127.0.0.1:5050/health",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-deploy.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`GET /health` devuelve `200` y `ok` cuando el servicio termina de iniciar."
        },
        "textOutput": "`GET /health` devuelve `200` y `ok` cuando el servicio termina de iniciar.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/capas",
    "remember": "El proyecto de dominio `Todo.Core` define tareas y reglas compartidas por la consola y el proyecto web.",
    "related": [
      "lenguajes/csharp/aspnet-core/di",
      "lenguajes/csharp/acceso-a-datos/ef-core"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
    "examples": [
      {
        "filename": "Todo.Web/Services/TodoService.cs",
        "language": "csharp",
        "code": "using System.Linq.Expressions;\nusing Microsoft.EntityFrameworkCore;\nusing Microsoft.Extensions.Options;\nusing Todo.Core.Models;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\n\nnamespace Todo.Web.Services;\n\npublic sealed class TodoService(TodoDbContext database, IOptions<TodoOptions> options, ILogger<TodoService> logger)\n{\n    private readonly TodoOptions settings = options.Value;\n    private static readonly Expression<Func<TodoItem, TodoResponse>> ToResponse =\n        item => new(item.Id, item.Title, item.IsDone);\n    private IQueryable<TodoItem> OwnedTasks(int ownerId) => database.TodoItems.Where(task => task.UserId == ownerId);\n\n    public string Heading => settings.Heading;\n\n    public Task<TodoResponse[]> ListAsync(int ownerId, CancellationToken token) =>\n        OwnedTasks(ownerId).AsNoTracking().OrderBy(task => task.Id).Select(ToResponse).ToArrayAsync(token);\n\n    public Task<TodoResponse?> FindAsync(int ownerId, int id, CancellationToken token) =>\n        TaskById(ownerId, id).AsNoTracking().Select(ToResponse).SingleOrDefaultAsync(token);\n\n    public async Task<TodoResponse> CreateAsync(int ownerId, CreateTodoDto input, CancellationToken token)\n    {\n        var item = new TodoItem(0, ownerId, input.Title.Trim(), Priority.Medium, false, null, 0m);\n        database.TodoItems.Add(item);\n        await database.SaveChangesAsync(token);\n        logger.LogInformation(\"Se agregó la tarea {TodoId}.\", item.Id);\n        return new TodoResponse(item.Id, item.Title, item.IsDone);\n    }\n\n    public async Task<bool> UpdateAsync(int ownerId, int id, UpdateTodoDto input, CancellationToken token)\n    {\n        string title = input.Title.Trim();\n        bool isDone = input.IsDone!.Value;\n        return await TaskById(ownerId, id).ExecuteUpdateAsync(setters => setters\n            .SetProperty(task => task.Title, title)\n            .SetProperty(task => task.IsDone, isDone), token) == 1;\n    }\n\n    public async Task<bool> CompleteAsync(int ownerId, int id, CancellationToken token) =>\n        await TaskById(ownerId, id).ExecuteUpdateAsync(setters => setters.SetProperty(task => task.IsDone, true), token) == 1;\n\n    public async Task<bool> DeleteAsync(int ownerId, int id, CancellationToken token) =>\n        await TaskById(ownerId, id).ExecuteDeleteAsync(token) == 1;\n\n    private IQueryable<TodoItem> TaskById(int ownerId, int id) => OwnedTasks(ownerId).Where(task => task.Id == id);\n}",
        "id": "csharp/arquitectura-y-despliegue/capas/capas-proyecto",
        "title": "Seguir una tarea a través de las capas",
        "instructions": "Sigue la llamada desde el controlador al servicio de tareas. Ejecuta el caso que compara la vista y el JSON para el mismo usuario.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución `todo-web`.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet test Todo.Web.slnx --no-restore --filter FullyQualifiedName~BothSurfacesListTheSameSeededTasks",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "MVC y la API muestran las mismas tres tareas de Ana."
        },
        "textOutput": "MVC y la API muestran las mismas tres tareas de Ana.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/dominio",
    "remember": "El cliente aporta el título. El servidor obtiene el propietario de la sesión y lo aplica al guardar la entidad.",
    "related": [
      "lenguajes/csharp/aspnet-core/model-binding",
      "lenguajes/csharp/aspnet-core/autorizacion"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
    "examples": [
      {
        "filename": "Todo.Web/Models/CreateTodoDto.cs",
        "language": "csharp",
        "code": "using System.ComponentModel.DataAnnotations;\n\nnamespace Todo.Web.Models;\n\npublic sealed class CreateTodoDto\n{\n    [Display(Name = \"Título\")]\n    [Required(ErrorMessage = \"Escribe un título.\")]\n    [StringLength(120, ErrorMessage = \"El título puede tener hasta {1} caracteres.\")]\n    public string Title { get; init; } = \"\";\n}",
        "id": "csharp/arquitectura-y-despliegue/dominio/dominio-proyecto",
        "title": "Seguir un DTO desde HTTP hasta SQLite",
        "instructions": "Compara CreateTodoDto con TodoItem y revisa el alta JSON con el cuerpo válido y con la propiedad adicional userId.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución `todo-web`.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet test Todo.Web.slnx --no-restore --filter 'FullyQualifiedName~JsonCreationReturnsLocation|FullyQualifiedName~InvalidJsonDoesNotCreateATask'",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`POST` devuelve `201` para el DTO válido y `400` cuando aparece una propiedad no admitida."
        },
        "textOutput": "`POST` devuelve `201` para el DTO válido y `400` cuando aparece una propiedad no admitida.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/repositorios",
    "remember": "En todo-web, el servicio consulta directamente el contexto. `OwnedTasks` aplica la misma condición a cada operación.",
    "related": [
      "lenguajes/csharp/acceso-a-datos/consultas",
      "lenguajes/csharp/aspnet-core/autorizacion"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
    "examples": [
      {
        "filename": "Todo.Web/Services/TodoService.cs",
        "language": "csharp",
        "code": "using System.Linq.Expressions;\nusing Microsoft.EntityFrameworkCore;\nusing Microsoft.Extensions.Options;\nusing Todo.Core.Models;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\n\nnamespace Todo.Web.Services;\n\npublic sealed class TodoService(TodoDbContext database, IOptions<TodoOptions> options, ILogger<TodoService> logger)\n{\n    private readonly TodoOptions settings = options.Value;\n    private static readonly Expression<Func<TodoItem, TodoResponse>> ToResponse =\n        item => new(item.Id, item.Title, item.IsDone);\n    private IQueryable<TodoItem> OwnedTasks(int ownerId) => database.TodoItems.Where(task => task.UserId == ownerId);\n\n    public string Heading => settings.Heading;\n\n    public Task<TodoResponse[]> ListAsync(int ownerId, CancellationToken token) =>\n        OwnedTasks(ownerId).AsNoTracking().OrderBy(task => task.Id).Select(ToResponse).ToArrayAsync(token);\n\n    public Task<TodoResponse?> FindAsync(int ownerId, int id, CancellationToken token) =>\n        TaskById(ownerId, id).AsNoTracking().Select(ToResponse).SingleOrDefaultAsync(token);\n\n    public async Task<TodoResponse> CreateAsync(int ownerId, CreateTodoDto input, CancellationToken token)\n    {\n        var item = new TodoItem(0, ownerId, input.Title.Trim(), Priority.Medium, false, null, 0m);\n        database.TodoItems.Add(item);\n        await database.SaveChangesAsync(token);\n        logger.LogInformation(\"Se agregó la tarea {TodoId}.\", item.Id);\n        return new TodoResponse(item.Id, item.Title, item.IsDone);\n    }\n\n    public async Task<bool> UpdateAsync(int ownerId, int id, UpdateTodoDto input, CancellationToken token)\n    {\n        string title = input.Title.Trim();\n        bool isDone = input.IsDone!.Value;\n        return await TaskById(ownerId, id).ExecuteUpdateAsync(setters => setters\n            .SetProperty(task => task.Title, title)\n            .SetProperty(task => task.IsDone, isDone), token) == 1;\n    }\n\n    public async Task<bool> CompleteAsync(int ownerId, int id, CancellationToken token) =>\n        await TaskById(ownerId, id).ExecuteUpdateAsync(setters => setters.SetProperty(task => task.IsDone, true), token) == 1;\n\n    public async Task<bool> DeleteAsync(int ownerId, int id, CancellationToken token) =>\n        await TaskById(ownerId, id).ExecuteDeleteAsync(token) == 1;\n\n    private IQueryable<TodoItem> TaskById(int ownerId, int id) => OwnedTasks(ownerId).Where(task => task.Id == id);\n}",
        "id": "csharp/arquitectura-y-despliegue/repositorios/repositorios-proyecto",
        "title": "Verificar el límite de propiedad",
        "instructions": "Sigue la consulta por ID de tarea y de propietario. Ejecuta la prueba que intenta operar sobre una tarea ajena.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución `todo-web`.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet test Todo.Web.slnx --no-restore --filter FullyQualifiedName~AnEditorCannotRead",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La cuenta fuera del límite recibe `404` y la tarea permanece con sus datos originales."
        },
        "textOutput": "La cuenta fuera del límite recibe `404` y la tarea permanece con sus datos originales.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/ddd",
    "remember": "En el ejercicio, Identity administra credenciales y roles. El dominio de tareas administra títulos, prioridad y estado. El ID de la cuenta enlaza ambos modelos.",
    "related": [
      "lenguajes/csharp/aspnet-core/identity",
      "lenguajes/csharp/arquitectura-y-despliegue/dominio"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/identify-microservice-domain-model-boundaries",
    "examples": [
      {
        "filename": "Todo.Web/Data/TodoDbContext.cs",
        "language": "csharp",
        "code": "using Microsoft.AspNetCore.Identity;\nusing Microsoft.AspNetCore.Identity.EntityFrameworkCore;\nusing Microsoft.EntityFrameworkCore;\nusing Todo.Core;\nusing Todo.Core.Models;\n\nnamespace Todo.Web.Data;\n\npublic sealed class TodoDbContext(DbContextOptions<TodoDbContext> options)\n    : IdentityDbContext<IdentityUser<int>, IdentityRole<int>, int>(options)\n{\n    public DbSet<User> DomainUsers => Set<User>();\n    public DbSet<TodoItem> TodoItems => Set<TodoItem>();\n\n    protected override void OnModelCreating(ModelBuilder modelBuilder)\n    {\n        base.OnModelCreating(modelBuilder);\n        modelBuilder.Entity<User>().ToTable(\"Users\").HasData(SeedData.Users);\n        modelBuilder.Entity<IdentityUser<int>>(entity =>\n        {\n            entity.Property(user => user.Id).ValueGeneratedNever();\n            entity.HasOne<User>().WithOne().HasForeignKey<IdentityUser<int>>(user => user.Id)\n                .OnDelete(DeleteBehavior.Restrict);\n        });\n        modelBuilder.Entity<TodoItem>(entity =>\n        {\n            entity.Property(task => task.Title).HasMaxLength(120);\n            entity.HasOne<User>().WithMany().HasForeignKey(task => task.UserId).OnDelete(DeleteBehavior.Restrict);\n            entity.HasData(SeedData.Tasks);\n        });\n    }\n}",
        "id": "csharp/arquitectura-y-despliegue/ddd/ddd-proyecto",
        "title": "Distinguir cuenta y propietario en el modelo",
        "instructions": "Ubica User de Todo.Core y las tablas de Identity en el contexto EF. Traza la relación por ID y ejecuta la prueba de actualización de una base anterior.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución `todo-web`.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet test Todo.Web.slnx --no-restore --filter FullyQualifiedName~ExistingDatabaseUpgrades",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La cuenta de Luis conserva acceso a la tarea creada antes de incorporar Identity."
        },
        "textOutput": "La cuenta de Luis conserva acceso a la tarea creada antes de incorporar Identity.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/microservicios",
    "remember": "todo-web tiene MVC y API en un proceso. Una separación por servicio añadiría contratos de red, coordinación y control de fallos.",
    "related": [
      "lenguajes/csharp/arquitectura-y-despliegue/ddd",
      "lenguajes/csharp/arquitectura-y-despliegue/comunicacion"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures",
    "examples": [
      {
        "filename": "compose.yaml",
        "language": "yaml",
        "code": "services:\n  todo:\n    build: .\n    ports:\n      - \"127.0.0.1:${TODO_PORT:-5050}:8080\"\n    environment:\n      Todo__Passwords__Ana: ${TODO_ANA_PASSWORD:-}\n    volumes:\n      - todo-data:/data\n\nvolumes:\n  todo-data:",
        "id": "csharp/arquitectura-y-despliegue/microservicios/microservicios-proyecto",
        "title": "Reconocer la unidad de despliegue del ejemplo",
        "instructions": "Inicia el laboratorio y revisa el servicio definido en Compose. Compara las rutas MVC y API dentro del mismo proceso.",
        "requirements": "Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.",
        "commands": "# Inicializa TODO_ANA_PASSWORD como indica el README.\ndocker compose up --build -d\ncurl -fsS http://127.0.0.1:5050/health\ndocker compose ps",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-deploy.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`docker compose ps` muestra el servicio `todo`. Ese proceso responde por ambas superficies HTTP."
        },
        "textOutput": "`docker compose ps` muestra el servicio `todo`. Ese proceso responde por ambas superficies HTTP.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/comunicacion",
    "remember": "El laboratorio usa HTTP. Con un consumidor de mensajes, el diseño debe contemplar reintentos y mensajes repetidos.",
    "related": [
      "lenguajes/csharp/aspnet-core/minimal-apis",
      "lenguajes/csharp/arquitectura-y-despliegue/microservicios"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/communication-in-microservice-architecture",
    "examples": [
      {
        "filename": "Todo.Web/Program.cs",
        "language": "csharp",
        "code": "using System.Security.Claims;\nusing System.Text.Json.Serialization;\nusing Microsoft.AspNetCore.Antiforgery;\nusing Microsoft.AspNetCore.DataProtection;\nusing Microsoft.AspNetCore.Identity;\nusing Microsoft.EntityFrameworkCore;\nusing Todo.Web.Data;\nusing Todo.Web.Models;\nusing Todo.Web.Services;\n\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddControllersWithViews();\nbuilder.Services.AddProblemDetails();\nbuilder.Services.AddValidation();\nbuilder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);\nbuilder.Services.ConfigureHttpJsonOptions(options =>\n    options.SerializerOptions.UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow);\n\nbuilder.Services.AddOptions<TodoOptions>()\n    .BindConfiguration(\"Todo\")\n    .Validate(options => !string.IsNullOrWhiteSpace(options.Heading), \"Configura un encabezado.\")\n    .ValidateOnStart();\nbuilder.Services.AddDbContext<TodoDbContext>(options =>\n    options.UseSqlite(builder.Configuration.GetConnectionString(\"Todo\")\n        ?? throw new InvalidOperationException(\"Configura ConnectionStrings:Todo.\")));\nbuilder.Services.AddScoped<TodoService>();\nbuilder.Services.AddIdentity<IdentityUser<int>, IdentityRole<int>>(options => options.Password.RequiredLength = 12)\n    .AddEntityFrameworkStores<TodoDbContext>();\nbuilder.Services.ConfigureApplicationCookie(options =>\n{\n    options.LoginPath = \"/cuenta/entrar\";\n    options.Cookie.Name = \"AllDoc.TodoWeb\";\n    options.Events.OnRedirectToAccessDenied = context =>\n    {\n        context.Response.StatusCode = StatusCodes.Status403Forbidden;\n        return Task.CompletedTask;\n    };\n});\nbuilder.Services.AddAuthorization(options =>\n    options.AddPolicy(TodoAccess.EditPolicy, policy => policy.RequireRole(TodoAccess.EditorRole)));\nbuilder.Services.AddAntiforgery(options => options.HeaderName = TodoAccess.AntiforgeryHeader);\nbuilder.Services.AddDataProtection().SetApplicationName(\"AllDoc.TodoWeb\").PersistKeysToFileSystem(\n    new DirectoryInfo(Path.Combine(builder.Environment.ContentRootPath, \".keys\")));\n\nvar app = builder.Build();\nawait using (var scope = app.Services.CreateAsyncScope())\n{\n    var database = scope.ServiceProvider.GetRequiredService<TodoDbContext>();\n    await database.Database.MigrateAsync();\n    await TodoAccounts.ProvisionAsync(scope.ServiceProvider, app.Configuration);\n}\napp.UseExceptionHandler();\napp.UseStatusCodePages();\napp.UseRouting();\napp.UseAuthentication();\napp.UseAuthorization();\n\napp.MapGet(\"/\", () => TypedResults.Redirect(\"/todo\"));\napp.MapGet(\"/health\", () => TypedResults.Text(\"ok\"));\napp.MapControllers();\n\nconst string tasksPath = \"/api/todo\";\nvar api = app.MapGroup(tasksPath).DisableCookieRedirect().RequireAuthorization();\napi.MapGet(\"/antiforgery\", (HttpContext context, IAntiforgery antiforgery) =>\n    TypedResults.Ok(new { requestToken = antiforgery.GetAndStoreTokens(context).RequestToken }));\napi.MapGet(\"/\", async (ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    TypedResults.Ok(await tasks.ListAsync(TodoAccess.OwnerId(user), token)));\napi.MapGet(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.FindAsync(TodoAccess.OwnerId(user), id, token) is { } task ? Results.Ok(task) : Results.NotFound());\n\nvar edits = api.MapGroup(\"\").RequireAuthorization(TodoAccess.EditPolicy).AddEndpointFilter<TodoAntiforgeryFilter>();\nedits.MapPost(\"/\", async (CreateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n{\n    var task = await tasks.CreateAsync(TodoAccess.OwnerId(user), input, token);\n    return TypedResults.Created($\"{tasksPath}/{task.Id}\", task);\n});\nedits.MapPut(\"/{id:int}\", async (int id, UpdateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.UpdateAsync(TodoAccess.OwnerId(user), id, input, token) ? Results.NoContent() : Results.NotFound());\nedits.MapDelete(\"/{id:int}\", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>\n    await tasks.DeleteAsync(TodoAccess.OwnerId(user), id, token) ? Results.NoContent() : Results.NotFound());\n\napp.Run();\n\npublic partial class Program { }",
        "id": "csharp/arquitectura-y-despliegue/comunicacion/comunicacion-proyecto",
        "title": "Inspeccionar una respuesta HTTP del servicio",
        "instructions": "Entra como Ana y ejecuta el alta del README. Inspecciona estado, Location y cuerpo en la pestaña Red del navegador.",
        "requirements": "SDK .NET fijado en `global.json` y paquetes de la solución `todo-web`.",
        "commands": "dotnet restore Todo.Web.slnx --locked-mode\ndotnet test Todo.Web.slnx --no-restore --filter FullyQualifiedName~JsonCreationReturnsLocation",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-web.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El alta devuelve `201`, la ruta del recurso en `Location` y el DTO de salida."
        },
        "textOutput": "El alta devuelve `201`, la ruta del recurso en `Location` y el DTO de salida.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/docker",
    "remember": "El SDK restaura y publica. La imagen final inicia la DLL con una cuenta sin privilegios de root.",
    "related": [
      "lenguajes/csharp/arquitectura-y-despliegue/compose",
      "lenguajes/csharp/aspnet-core/hosting"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/containers/publish-configuration",
    "examples": [
      {
        "filename": "Dockerfile",
        "language": "text",
        "code": "FROM mcr.microsoft.com/dotnet/sdk:10.0.405 AS build\nWORKDIR /src\nCOPY todo-web/ ./\nRUN dotnet restore Todo.Web/Todo.Web.csproj --locked-mode\nRUN dotnet publish Todo.Web/Todo.Web.csproj -c Release --no-restore -o /out\n\nFROM mcr.microsoft.com/dotnet/aspnet:10.0.16\nWORKDIR /app\nCOPY --from=build /out/ ./\nRUN mkdir -p /data/.keys \\\n    && chown -R \"$APP_UID\" /data \\\n    && chmod 700 /data /data/.keys \\\n    && ln -s /data/.keys /app/.keys\nENV ASPNETCORE_URLS=http://0.0.0.0:8080 \\\n    ConnectionStrings__Todo=\"Data Source=/data/todo.db;Foreign Keys=True\"\nEXPOSE 8080\nUSER $APP_UID\nENTRYPOINT [\"dotnet\", \"Todo.Web.dll\"]",
        "id": "csharp/arquitectura-y-despliegue/docker/docker-proyecto",
        "title": "Construir la imagen de todo-web",
        "instructions": "Desde el ZIP de todo-deploy, construye el servicio. Sigue COPY, dotnet restore y dotnet publish en el Dockerfile.",
        "requirements": "Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.",
        "commands": "docker compose build",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-deploy.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Compose genera una imagen de la aplicación con el runtime ASP.NET Core."
        },
        "textOutput": "Compose genera una imagen de la aplicación con el runtime ASP.NET Core.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/compose",
    "remember": "Conserva la base y las claves de sesión en el volumen. Tras recrear el contenedor, el servicio vuelve a abrir los mismos archivos.",
    "related": [
      "lenguajes/csharp/arquitectura-y-despliegue/docker",
      "lenguajes/csharp/acceso-a-datos/migraciones"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/security/data-protection/configuration/overview?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "compose.yaml",
        "language": "yaml",
        "code": "services:\n  todo:\n    build: .\n    ports:\n      - \"127.0.0.1:${TODO_PORT:-5050}:8080\"\n    environment:\n      Todo__Passwords__Ana: ${TODO_ANA_PASSWORD:-}\n    volumes:\n      - todo-data:/data\n\nvolumes:\n  todo-data:",
        "id": "csharp/arquitectura-y-despliegue/compose/compose-proyecto",
        "title": "Recrear el contenedor y conservar SQLite",
        "instructions": "Inicia con la contraseña indicada en el README. Entra como Ana y crea una tarea. Quita la variable de la contraseña inicial y recrea el servicio.",
        "requirements": "Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.",
        "commands": "unset TODO_ANA_PASSWORD\ndocker compose up -d --force-recreate\ncurl -i http://127.0.0.1:5050/health",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-deploy.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`GET /health` vuelve a devolver `200`. La sesión del navegador y la tarea se conservan tras recrear el contenedor."
        },
        "textOutput": "`GET /health` vuelve a devolver `200`. La sesión del navegador y la tarea se conservan tras recrear el contenedor.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/proxy",
    "remember": "El puerto de Compose está ligado a loopback. En un despliegue con proxy, acepta cabeceras de reenvío únicamente de intermediarios configurados.",
    "related": [
      "lenguajes/csharp/aspnet-core/hosting",
      "lenguajes/csharp/arquitectura-y-despliegue/hosting"
    ],
    "reference": "https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/proxy-load-balancer?view=aspnetcore-10.0",
    "examples": [
      {
        "filename": "compose.yaml",
        "language": "yaml",
        "code": "services:\n  todo:\n    build: .\n    ports:\n      - \"127.0.0.1:${TODO_PORT:-5050}:8080\"\n    environment:\n      Todo__Passwords__Ana: ${TODO_ANA_PASSWORD:-}\n    volumes:\n      - todo-data:/data\n\nvolumes:\n  todo-data:",
        "id": "csharp/arquitectura-y-despliegue/proxy/proxy-proyecto",
        "title": "Identificar el puerto expuesto en el ejercicio",
        "instructions": "Con el servicio en ejecución, consulta el puerto publicado y el estado de salud. En la configuración ubica el puerto de Kestrel dentro del contenedor.",
        "requirements": "Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.",
        "commands": "docker compose port todo 8080\ncurl -i http://127.0.0.1:5050/health",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-deploy.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El puerto `8080` de Kestrel se publica como `127.0.0.1:5050` por defecto."
        },
        "textOutput": "El puerto `8080` de Kestrel se publica como `127.0.0.1:5050` por defecto.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arquitectura-y-despliegue/hosting",
    "remember": "Identifica qué datos requieren almacenamiento duradero antes de elegir el destino. El ejercicio verificable se ejecuta en Compose local.",
    "related": [
      "lenguajes/csharp/arquitectura-y-despliegue/compose",
      "lenguajes/csharp/arquitectura-y-despliegue/proxy"
    ],
    "reference": "https://learn.microsoft.com/en-us/azure/app-service/quickstart-dotnetcore",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "# Inicializa TODO_ANA_PASSWORD como indica el README.\ndocker compose up --build -d\ncurl -fsS http://127.0.0.1:5050/health",
        "id": "csharp/arquitectura-y-despliegue/hosting/hosting-proyecto",
        "title": "Preparar el ejercicio antes de elegir un destino",
        "instructions": "Arranca la imagen localmente. Para App Service, sigue la referencia de publicación con tu propia suscripción y adapta persistencia, TLS y credenciales.",
        "requirements": "Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.",
        "commands": "# Inicializa TODO_ANA_PASSWORD como indica el README.\ndocker compose up --build -d\ncurl -fsS http://127.0.0.1:5050/health",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-deploy.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "En local responde `200`. Azure queda como receta externa sin verificación en una suscripción."
        },
        "textOutput": "En local responde `200`. Azure queda como receta externa sin verificación en una suscripción.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
