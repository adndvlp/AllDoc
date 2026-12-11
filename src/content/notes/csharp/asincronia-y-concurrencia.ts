// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/definicion",
    "remember": "Una continuación asíncrona puede ejecutarse en el mismo hilo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/definicion/observar-continuacion",
        "title": "Observar una pausa asíncrona",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading.Tasks;\n\nConsole.WriteLine(\"Inicio\");\nawait ContinuarAsync();\nConsole.WriteLine(\"Fin\");\n\nstatic async Task ContinuarAsync()\n{\n    await Task.Yield();\n    Console.WriteLine(\"Continuación\");\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observar una pausa asíncrona.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inicio\nContinuación\nFin\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/definicion/observar-continuacion.zip",
        "textOutput": "Inicio\nContinuación\nFin\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/task",
    "remember": "Usa `await` para obtener ese valor y observar errores o cancelación.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/task/leer-resultado-de-tarea",
        "title": "Obtener el valor de una tarea completada",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading.Tasks;\n\nTask<int> pendiente = Task.FromResult(7);\nConsole.WriteLine($\"Completada: {pendiente.IsCompletedSuccessfully}\");\nConsole.WriteLine($\"Resultado: {await pendiente}\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Obtener el valor de una tarea completada.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Completada: True\nResultado: 7\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/task/leer-resultado-de-tarea.zip",
        "textOutput": "Completada: True\nResultado: 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/async-await",
    "remember": "Devuelve `Task` o `Task<T>` para que el llamador pueda esperar tu trabajo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/async-await/encadenar-esperas",
        "title": "Esperar y transformar un resultado",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading.Tasks;\n\nConsole.WriteLine($\"Total: {await CalcularAsync()}\");\n\nstatic async Task<int> CalcularAsync()\n{\n    int baseCalculo = await LeerAsync();\n    return baseCalculo + 2;\n}\n\nstatic async Task<int> LeerAsync()\n{\n    await Task.Yield();\n    return 7;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Esperar y transformar un resultado.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Total: 9\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/async-await/encadenar-esperas.zip",
        "textOutput": "Total: 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/when-all-any",
    "remember": "El resultado de `WhenAll` conserva el orden de las tareas de entrada.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/when-all-any/observar-primera-y-todas",
        "title": "Comparar orden de finalización y orden de entrada",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading.Tasks;\n\nvar demora = new TaskCompletionSource<string>(TaskCreationOptions.RunContinuationsAsynchronously);\nTask<string> rapida = Task.FromResult(\"rápida\");\nTask<string> primera = await Task.WhenAny(demora.Task, rapida);\nConsole.WriteLine($\"Primera: {await primera}\");\ndemora.SetResult(\"tarde\");\nConsole.WriteLine(\"Todas: \" + string.Join(\",\", await Task.WhenAll(demora.Task, rapida)));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comparar orden de finalización y orden de entrada.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Primera: rápida\nTodas: tarde,rápida\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/when-all-any/observar-primera-y-todas.zip",
        "textOutput": "Primera: rápida\nTodas: tarde,rápida\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/cancelacion",
    "remember": "Comprueba que la operación cancelada deja de producir resultados y que el código libera los recursos que administra.",
    "related": [
      "lenguajes/csharp/linq/where",
      "lenguajes/csharp/linq/ejecucion-diferida"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/threading/cancellation-in-managed-threads",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/cancelacion/cancelar-espera",
        "title": "Cancelar una espera pendiente",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading;\nusing System.Threading.Tasks;\n\nusing var control = new CancellationTokenSource();\nTask espera = Task.Delay(Timeout.Infinite, control.Token);\nConsole.WriteLine(\"Preparada\");\ncontrol.Cancel();\ntry { await espera; }\ncatch (OperationCanceledException error) when (error.CancellationToken == control.Token)\n{\n    Console.WriteLine(\"Cancelada\");\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cancelar una espera pendiente.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Preparada\nCancelada\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/cancelacion/cancelar-espera.zip",
        "textOutput": "Preparada\nCancelada\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "csharp/asincronia-y-concurrencia/cancelacion/informe-cancelable-de-tareas",
        "title": "Generar el informe cancelable de tareas",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\nusing System.Globalization;\nusing System.Linq;\nusing System.Text.Json;\nusing System.Threading;\nusing System.Threading.Tasks;\n\nUser[] usuarios = { new(1, \"Ana\"), new(2, \"Luis\"), new(3, \"Eva\") };\nTodoItem[] tareas =\n{\n    new(1, 1, \"Leer\", Priority.High, false, Utc(14), 2.0m),\n    new(2, 1, \"Probar\", Priority.Medium, true, Utc(15), 1.5m),\n    new(3, 1, \"Revisar\", Priority.High, false, Utc(16), 3.0m),\n    new(4, 2, \"Leer\", Priority.Low, false, null, 0.5m),\n    new(5, 2, \"Publicar\", Priority.Medium, true, Utc(17), 2.0m),\n    new(6, 2, \"Diseñar\", Priority.High, false, Utc(16), 4.0m)\n};\n\nvar tablero = new Tablero(usuarios, tareas);\nDateTimeOffset reloj = Utc(15);\nResumen informe = await ConsultarAsync(tablero.Tareas, reloj, null, CederAsync, CancellationToken.None);\nResumen ana = await ConsultarAsync(tablero.Tareas, reloj, 1, CederAsync, CancellationToken.None);\nResumen eva = await ConsultarAsync(tablero.Tareas, reloj, 3, CederAsync, CancellationToken.None);\nResumen vacio = await ConsultarAsync(Array.Empty<TodoItem>(), reloj, null, CederAsync, CancellationToken.None);\n\nConsole.WriteLine($\"Usuarios: {usuarios.Length}\");\nConsole.WriteLine($\"Tareas: {tablero.Tareas.Count}\");\nConsole.WriteLine(\"Pendientes: \" + string.Join(\",\", informe.Ids));\nConsole.WriteLine($\"Ana: {ana.Ids.Length} pendientes\");\nConsole.WriteLine($\"Eva: {eva.Ids.Length} pendientes\");\nConsole.WriteLine($\"Vencidas: {informe.Vencidas}\");\nConsole.WriteLine(\"Horas pendientes: \" + informe.Horas.ToString(\"0.0\", CultureInfo.InvariantCulture));\nConsole.WriteLine($\"Prioridad High: {informe.Prioridades[Priority.High]}\");\nConsole.WriteLine(\"Por vencimiento: \" + string.Join(\",\", informe.PorVencimiento));\nstring json = JsonSerializer.Serialize(informe.Ids);\nConsole.WriteLine(\"Pendientes en JSON: \" + json);\nConsole.WriteLine($\"Sin tareas: {vacio.Ids.Length}\");\n\nConsole.WriteLine(\"Título vacío: \" + Estado(tablero.Registrar(tareas[0] with { Id = 7, Title = \" \" })));\nConsole.WriteLine(\"Propietario inexistente: \" + Estado(tablero.Registrar(tareas[0] with { Id = 7, UserId = 99 })));\nConsole.WriteLine(\"ID repetido: \" + Estado(tablero.Registrar(tareas[0])));\nConsole.WriteLine(\"Cambio ajeno: \" + Estado(tablero.Completar(1, 2)));\nConsole.WriteLine($\"Tareas tras los rechazos: {tablero.Tareas.Count}\");\n\nusing var control = new CancellationTokenSource();\nTask<Resumen> enCurso = ConsultarAsync(tablero.Tareas, reloj, null,\n    token => Task.Delay(Timeout.Infinite, token), control.Token);\ncontrol.Cancel();\ntry\n{\n    _ = await enCurso;\n    throw new InvalidOperationException(\"Se publicó un informe después de cancelar.\");\n}\ncatch (OperationCanceledException error) when (error.CancellationToken == control.Token)\n{\n    Console.WriteLine(\"Informe cancelado\");\n}\n\nstatic async Task CederAsync(CancellationToken token)\n{\n    await Task.Yield();\n    token.ThrowIfCancellationRequested();\n}\n\nstatic async Task<Resumen> ConsultarAsync(IEnumerable<TodoItem> tareas, DateTimeOffset reloj,\n    int? propietario, Func<CancellationToken, Task> esperar, CancellationToken token)\n{\n    token.ThrowIfCancellationRequested();\n    await esperar(token);\n    token.ThrowIfCancellationRequested();\n\n    TodoItem[] pendientes = tareas.Where(tarea => !tarea.IsDone && (propietario is null || tarea.UserId == propietario))\n        .OrderBy(tarea => tarea.Id).ToArray();\n    var porVencimiento = pendientes.OrderBy(tarea => tarea.DueAt is null)\n        .ThenBy(tarea => tarea.DueAt).ThenBy(tarea => tarea.Id).Select(tarea => tarea.Id).ToArray();\n    var prioridades = pendientes.GroupBy(tarea => tarea.Priority).ToDictionary(grupo => grupo.Key, grupo => grupo.Count());\n    return new Resumen(pendientes.Select(tarea => tarea.Id).ToArray(),\n        pendientes.Count(tarea => tarea.DueAt is { } vence && vence < reloj),\n        pendientes.Sum(tarea => tarea.EstimatedHours), porVencimiento, prioridades);\n}\n\nstatic string Estado(bool correcto) => correcto ? \"aceptado\" : \"rechazado\";\nstatic DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);\n\nsealed record User(int Id, string Name);\nsealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);\nenum Priority { Low, Medium, High }\nsealed record Resumen(int[] Ids, int Vencidas, decimal Horas, int[] PorVencimiento, IReadOnlyDictionary<Priority, int> Prioridades);\n\nsealed class Tablero\n{\n    private readonly HashSet<int> propietarios;\n    private readonly Dictionary<int, TodoItem> tareas;\n\n    public Tablero(IEnumerable<User> usuarios, IEnumerable<TodoItem> semilla)\n    {\n        propietarios = usuarios.Select(user => user.Id).ToHashSet();\n        tareas = semilla.ToDictionary(tarea => tarea.Id);\n    }\n\n    public IReadOnlyCollection<TodoItem> Tareas => tareas.Values;\n\n    public bool Registrar(TodoItem tarea) =>\n        !string.IsNullOrWhiteSpace(tarea.Title) && propietarios.Contains(tarea.UserId) && tareas.TryAdd(tarea.Id, tarea);\n\n    public bool Completar(int id, int propietario)\n    {\n        if (!tareas.TryGetValue(id, out TodoItem? tarea) || tarea.UserId != propietario) return false;\n        tareas[id] = tarea with { IsDone = true };\n        return true;\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Filtra por propietario, ordena por fecha, agrupa por prioridad y serializa los IDs. Comprueba los cuatro rechazos y cancela la última consulta mientras espera.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Usuarios: 3\nTareas: 6\nPendientes: 1,3,4,6\nAna: 2 pendientes\nEva: 0 pendientes\nVencidas: 1\nHoras pendientes: 9.5\nPrioridad High: 3\nPor vencimiento: 1,3,6,4\nPendientes en JSON: [1,3,4,6]\nSin tareas: 0\nTítulo vacío: rechazado\nPropietario inexistente: rechazado\nID repetido: rechazado\nCambio ajeno: rechazado\nTareas tras los rechazos: 6\nInforme cancelado\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/cancelacion/informe-cancelable-de-tareas.zip",
        "textOutput": "Usuarios: 3\nTareas: 6\nPendientes: 1,3,4,6\nAna: 2 pendientes\nEva: 0 pendientes\nVencidas: 1\nHoras pendientes: 9.5\nPrioridad High: 3\nPor vencimiento: 1,3,6,4\nPendientes en JSON: [1,3,4,6]\nSin tareas: 0\nTítulo vacío: rechazado\nPropietario inexistente: rechazado\nID repetido: rechazado\nCambio ajeno: rechazado\nTareas tras los rechazos: 6\nInforme cancelado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/errores-async",
    "remember": "Pon el `await` dentro del `try` que maneja la excepción.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/errores-async/capturar-fallo-de-tarea",
        "title": "Capturar una excepción al esperar",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading.Tasks;\n\nTask consulta = FallarAsync();\ntry { await consulta; }\ncatch (InvalidOperationException error) { Console.WriteLine(error.Message); }\nConsole.WriteLine($\"Con fallo: {consulta.IsFaulted}\");\n\nstatic async Task FallarAsync()\n{\n    await Task.Yield();\n    throw new InvalidOperationException(\"Sin tareas\");\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Capturar una excepción al esperar.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Sin tareas\nCon fallo: True\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/errores-async/capturar-fallo-de-tarea.zip",
        "textOutput": "Sin tareas\nCon fallo: True\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/async-streams",
    "remember": "Propaga el token de cancelación cuando el consumidor pueda abandonar el recorrido.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/generate-consume-asynchronous-stream",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/async-streams/leer-elementos-asincronos",
        "title": "Recorrer dos elementos asíncronos",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\nusing System.Runtime.CompilerServices;\nusing System.Threading;\nusing System.Threading.Tasks;\n\nusing var control = new CancellationTokenSource();\nawait foreach (int id in LeerAsync().WithCancellation(control.Token))\n    Console.WriteLine($\"Tarea {id}\");\n\nstatic async IAsyncEnumerable<int> LeerAsync([EnumeratorCancellation] CancellationToken token = default)\n{\n    foreach (int id in new[] { 1, 3 })\n    {\n        await Task.Yield();\n        token.ThrowIfCancellationRequested();\n        yield return id;\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Recorrer dos elementos asíncronos.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Tarea 1\nTarea 3\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/async-streams/leer-elementos-asincronos.zip",
        "textOutput": "Tarea 1\nTarea 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/value-task",
    "remember": "Consume un `ValueTask` de origen desconocido una sola vez. Usa `Task` como contrato habitual.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/value-task/usar-ruta-inmediata",
        "title": "Esperar un valor inmediato y otro asíncrono",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading.Tasks;\n\nConsole.WriteLine($\"Caché: {await LeerAsync(true)}\");\nConsole.WriteLine($\"Lectura: {await LeerAsync(false)}\");\n\nstatic ValueTask<int> LeerAsync(bool enCache) => enCache ? new(4) : new(CargarAsync());\n\nstatic async Task<int> CargarAsync()\n{\n    await Task.Yield();\n    return 7;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Esperar un valor inmediato y otro asíncrono.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Caché: 4\nLectura: 7\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/value-task/usar-ruta-inmediata.zip",
        "textOutput": "Caché: 4\nLectura: 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/task-run",
    "remember": "Para operaciones de entrada o salida que ya son asíncronas, espera la operación directamente.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/task-run/calcular-en-el-pool",
        "title": "Esperar un cálculo en el grupo de hilos",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading.Tasks;\n\nint resultado = await Task.Run(() =>\n{\n    int suma = 0;\n    for (int n = 1; n <= 3; n++) suma += n * n;\n    return suma;\n});\nConsole.WriteLine(resultado);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Esperar un cálculo en el grupo de hilos.",
        "requirements": "SDK .NET indicado en global.json y grupo de hilos del entorno local.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/task-run/calcular-en-el-pool.zip",
        "textOutput": "14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/thread",
    "remember": "Lee el resultado compartido después de sincronizarte con el hilo de trabajo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/thread/esperar-fin-de-hilo",
        "title": "Esperar a que termine un hilo",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading;\n\nint resultado = 0;\nvar hilo = new Thread(() => resultado = 3 * 3);\nhilo.Start();\nhilo.Join();\nConsole.WriteLine($\"Resultado: {resultado}\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Esperar a que termine un hilo.",
        "requirements": "SDK .NET indicado en global.json y soporte de hilos del sistema operativo.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Resultado: 9\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/thread/esperar-fin-de-hilo.zip",
        "textOutput": "Resultado: 9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/sincronizacion",
    "remember": "Usa `lock` cuando debas mantener una relación entre varios valores. Usa `Interlocked` para un contador independiente.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/lock",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/sincronizacion/actualizar-estado-compartido",
        "title": "Proteger un total y contar operaciones",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading;\nusing System.Threading.Tasks;\n\nobject puerta = new();\nint total = 0;\nint operaciones = 0;\nawait Task.WhenAll(Task.Run(() => Agregar(4)), Task.Run(() => Agregar(5)));\nConsole.WriteLine($\"Total: {total}\");\nConsole.WriteLine($\"Operaciones: {operaciones}\");\n\nvoid Agregar(int cantidad)\n{\n    lock (puerta) { total += cantidad; }\n    Interlocked.Increment(ref operaciones);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Proteger un total y contar operaciones.",
        "requirements": "SDK .NET indicado en global.json y soporte de hilos del entorno local.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Total: 9\nOperaciones: 2\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/sincronizacion/actualizar-estado-compartido.zip",
        "textOutput": "Total: 9\nOperaciones: 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/asincronia-y-concurrencia/concurrentes",
    "remember": "Comprueba el contenido después de esperar a los productores. El orden relativo de sus escrituras puede variar.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/collections/thread-safe/",
    "examples": [
      {
        "id": "csharp/asincronia-y-concurrencia/concurrentes/reunir-productores",
        "title": "Consumir valores de dos productores",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Concurrent;\nusing System.Collections.Generic;\nusing System.Threading.Tasks;\n\nvar cola = new ConcurrentQueue<int>();\nawait Task.WhenAll(Task.Run(() => cola.Enqueue(2)), Task.Run(() => cola.Enqueue(1)));\nvar recibidos = new List<int>();\nwhile (cola.TryDequeue(out int valor)) recibidos.Add(valor);\nrecibidos.Sort();\nConsole.WriteLine(string.Join(\",\", recibidos));\nConsole.WriteLine($\"Vacía: {cola.IsEmpty}\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Consumir valores de dos productores.",
        "requirements": "SDK .NET indicado en global.json y soporte de hilos del entorno local.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1,2\nVacía: True\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/asincronia-y-concurrencia/concurrentes/reunir-productores.zip",
        "textOutput": "1,2\nVacía: True\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
