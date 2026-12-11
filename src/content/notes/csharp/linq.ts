// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/linq/definicion",
    "remember": "Cada operador transforma la secuencia según su contrato. Puedes decidir cuándo materializarla.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/definicion/encadenar-operadores",
        "title": "Filtrar y después proyectar",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nint[] datos = { 1, 2, 3, 4 };\nConsole.WriteLine(string.Join(\",\", datos.Where(n => n % 2 == 0).Select(n => n * 10)));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Filtrar y después proyectar.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "20,40\n",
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
        "archive": "proyectos/linq/definicion/encadenar-operadores.zip",
        "textOutput": "20,40\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/sintaxis",
    "remember": "Compara ambas formas manteniendo la fuente y las operaciones.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/sintaxis/comparar-sintaxis",
        "title": "Comparar los resultados de ambas sintaxis",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nint[] datos = { 1, 4, 5 };\nvar consulta = from n in datos where n > 2 select n * n;\nvar metodos = datos.Where(n => n > 2).Select(n => n * n);\nConsole.WriteLine(string.Join(\",\", consulta));\nConsole.WriteLine(consulta.SequenceEqual(metodos));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comparar los resultados de ambas sintaxis.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16,25\nTrue\n",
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
        "archive": "proyectos/linq/sintaxis/comparar-sintaxis.zip",
        "textOutput": "16,25\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/where",
    "remember": "Filtra primero las pendientes y compara las fechas presentes con el reloj fijo UTC.",
    "related": [
      "lenguajes/csharp/linq/ejecucion-diferida",
      "lenguajes/csharp/asincronia-y-concurrencia/cancelacion"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.linq.enumerable.where",
    "examples": [
      {
        "id": "csharp/linq/where/filtrar-pendientes",
        "title": "Encontrar pendientes y vencidas en la semilla",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nUser[] usuarios = { new(1, \"Ana\"), new(2, \"Luis\"), new(3, \"Eva\") };\nTodoItem[] tareas =\n{\n    new(1, 1, \"Leer\", Priority.High, false, Utc(14), 2.0m),\n    new(2, 1, \"Probar\", Priority.Medium, true, Utc(15), 1.5m),\n    new(3, 1, \"Revisar\", Priority.High, false, Utc(16), 3.0m),\n    new(4, 2, \"Leer\", Priority.Low, false, null, 0.5m),\n    new(5, 2, \"Publicar\", Priority.Medium, true, Utc(17), 2.0m),\n    new(6, 2, \"Diseñar\", Priority.High, false, Utc(16), 4.0m)\n};\n\nDateTimeOffset reloj = Utc(15);\nint ana = usuarios.Single(user => user.Name == \"Ana\").Id;\nvar pendientes = tareas.Where(tarea => !tarea.IsDone).OrderBy(tarea => tarea.Id).ToArray();\n\nConsole.WriteLine(\"Pendientes: \" + string.Join(\",\", pendientes.Select(tarea => tarea.Id)));\nConsole.WriteLine($\"Ana: {pendientes.Count(tarea => tarea.UserId == ana)}\");\nConsole.WriteLine($\"Vencidas: {pendientes.Count(tarea => tarea.DueAt is { } vence && vence < reloj)}\");\n\nstatic DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);\n\nsealed record User(int Id, string Name);\nsealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);\nenum Priority { Low, Medium, High }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Encontrar pendientes y vencidas en la semilla.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Pendientes: 1,3,4,6\nAna: 2\nVencidas: 1\n",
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
        "archive": "proyectos/linq/where/filtrar-pendientes.zip",
        "textOutput": "Pendientes: 1,3,4,6\nAna: 2\nVencidas: 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/select",
    "remember": "Una secuencia interna vacía aporta cero elementos al aplanar.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/select/transformar-y-aplanar",
        "title": "Contrastar proyección y aplanado",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nstring[][] equipos = { new[] { \"Ana\", \"Luis\" }, Array.Empty<string>(), new[] { \"Eva\" } };\nConsole.WriteLine(string.Join(\",\", equipos.Select(equipo => equipo.Length)));\nConsole.WriteLine(string.Join(\",\", equipos.SelectMany(equipo => equipo)));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Contrastar proyección y aplanado.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2,0,1\nAna,Luis,Eva\n",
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
        "archive": "proyectos/linq/select/transformar-y-aplanar.zip",
        "textOutput": "2,0,1\nAna,Luis,Eva\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/order-by",
    "remember": "Decide dónde quedan las fechas nulas y usa el ID para desempatar.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/order-by/ordenar-por-fecha-e-id",
        "title": "Ordenar fechas con empates y ausencias",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nUser[] usuarios = { new(1, \"Ana\"), new(2, \"Luis\"), new(3, \"Eva\") };\nTodoItem[] tareas =\n{\n    new(1, 1, \"Leer\", Priority.High, false, Utc(14), 2.0m),\n    new(2, 1, \"Probar\", Priority.Medium, true, Utc(15), 1.5m),\n    new(3, 1, \"Revisar\", Priority.High, false, Utc(16), 3.0m),\n    new(4, 2, \"Leer\", Priority.Low, false, null, 0.5m),\n    new(5, 2, \"Publicar\", Priority.Medium, true, Utc(17), 2.0m),\n    new(6, 2, \"Diseñar\", Priority.High, false, Utc(16), 4.0m)\n};\n\nvar ordenadas = tareas.OrderBy(tarea => tarea.DueAt is null)\n    .ThenBy(tarea => tarea.DueAt)\n    .ThenBy(tarea => tarea.Id);\nConsole.WriteLine(string.Join(\",\", ordenadas.Select(tarea => tarea.Id)));\n\nstatic DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);\n\nsealed record User(int Id, string Name);\nsealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);\nenum Priority { Low, Medium, High }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Ordenar fechas con empates y ausencias.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1,2,3,6,5,4\n",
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
        "archive": "proyectos/linq/order-by/ordenar-por-fecha-e-id.zip",
        "textOutput": "1,2,3,6,5,4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/group-by",
    "remember": "Ordena las claves si importa el orden de salida.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/group-by/agrupar-pendientes",
        "title": "Contar pendientes por prioridad",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nUser[] usuarios = { new(1, \"Ana\"), new(2, \"Luis\"), new(3, \"Eva\") };\nTodoItem[] tareas =\n{\n    new(1, 1, \"Leer\", Priority.High, false, Utc(14), 2.0m),\n    new(2, 1, \"Probar\", Priority.Medium, true, Utc(15), 1.5m),\n    new(3, 1, \"Revisar\", Priority.High, false, Utc(16), 3.0m),\n    new(4, 2, \"Leer\", Priority.Low, false, null, 0.5m),\n    new(5, 2, \"Publicar\", Priority.Medium, true, Utc(17), 2.0m),\n    new(6, 2, \"Diseñar\", Priority.High, false, Utc(16), 4.0m)\n};\n\nvar grupos = tareas.Where(tarea => !tarea.IsDone).GroupBy(tarea => tarea.Priority).OrderBy(grupo => grupo.Key);\nforeach (var grupo in grupos)\n    Console.WriteLine($\"{grupo.Key}: {grupo.Count()}\");\n\nstatic DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);\n\nsealed record User(int Id, string Name);\nsealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);\nenum Priority { Low, Medium, High }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Contar pendientes por prioridad.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Low: 1\nHigh: 3\n",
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
        "archive": "proyectos/linq/group-by/agrupar-pendientes.zip",
        "textOutput": "Low: 1\nHigh: 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/join",
    "remember": "Usa `DefaultIfEmpty` al aplanar si necesitas conservar los usuarios sin tareas.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/standard-query-operators/join-operations",
    "examples": [
      {
        "id": "csharp/linq/join/conservar-usuarios-sin-tareas",
        "title": "Comparar unión interna y unión externa",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nUser[] usuarios = { new(1, \"Ana\"), new(2, \"Luis\"), new(3, \"Eva\") };\nTodoItem[] tareas =\n{\n    new(1, 1, \"Leer\", Priority.High, false, Utc(14), 2.0m),\n    new(2, 1, \"Probar\", Priority.Medium, true, Utc(15), 1.5m),\n    new(3, 1, \"Revisar\", Priority.High, false, Utc(16), 3.0m),\n    new(4, 2, \"Leer\", Priority.Low, false, null, 0.5m),\n    new(5, 2, \"Publicar\", Priority.Medium, true, Utc(17), 2.0m),\n    new(6, 2, \"Diseñar\", Priority.High, false, Utc(16), 4.0m)\n};\n\nvar interno = usuarios.Join(tareas, user => user.Id, tarea => tarea.UserId, (user, _) => user.Name);\nConsole.WriteLine(\"Join: \" + string.Join(\",\", interno.Distinct().OrderBy(nombre => nombre, StringComparer.Ordinal)));\n\nvar externo = from user in usuarios\n              join tarea in tareas on user.Id equals tarea.UserId into grupo\n              from tarea in grupo.DefaultIfEmpty()\n              select (user.Name, TareaId: tarea?.Id);\nforeach (var grupo in externo.GroupBy(fila => fila.Name))\n{\n    var ids = grupo.Where(fila => fila.TareaId.HasValue).Select(fila => fila.TareaId).OrderBy(id => id).ToArray();\n    Console.WriteLine($\"{grupo.Key}: {(ids.Length == 0 ? \"ninguna\" : string.Join(\",\", ids))}\");\n}\n\nstatic DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);\n\nsealed record User(int Id, string Name);\nsealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);\nenum Priority { Low, Medium, High }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comparar unión interna y unión externa.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Join: Ana,Luis\nAna: 1,2,3\nLuis: 4,5,6\nEva: ninguna\n",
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
        "archive": "proyectos/linq/join/conservar-usuarios-sin-tareas.zip",
        "textOutput": "Join: Ana,Luis\nAna: 1,2,3\nLuis: 4,5,6\nEva: ninguna\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/conjuntos",
    "remember": "Si el orden forma parte de la salida, aplícalo explícitamente al resultado.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/conjuntos/comparar-conjuntos",
        "title": "Consultar unión, intersección y diferencia",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nint[] a = { 2, 1, 1 };\nint[] b = { 2, 3 };\nConsole.WriteLine(string.Join(\",\", a.Distinct().OrderBy(n => n)));\nConsole.WriteLine(string.Join(\",\", a.Union(b).OrderBy(n => n)));\nConsole.WriteLine(string.Join(\",\", a.Intersect(b).OrderBy(n => n)));\nConsole.WriteLine(string.Join(\",\", a.Except(b).OrderBy(n => n)));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Consultar unión, intersección y diferencia.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1,2\n1,2,3\n2\n1\n",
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
        "archive": "proyectos/linq/conjuntos/comparar-conjuntos.zip",
        "textOutput": "1,2\n1,2,3\n2\n1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/any-all",
    "remember": "En una secuencia vacía, `Any` devuelve `false` y `All` devuelve `true`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/any-all/evaluar-cuantificadores",
        "title": "Probar cuantificadores con entradas vacías",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nint[] datos = { 1, -1 };\nint[] vacio = Array.Empty<int>();\nConsole.WriteLine(datos.Any(n => n > 0));\nConsole.WriteLine(datos.All(n => n > 0));\nConsole.WriteLine(vacio.Any());\nConsole.WriteLine(vacio.All(n => n > 0));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Probar cuantificadores con entradas vacías.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\nFalse\nFalse\nTrue\n",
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
        "archive": "proyectos/linq/any-all/evaluar-cuantificadores.zip",
        "textOutput": "True\nFalse\nFalse\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/agregaciones",
    "remember": "Comprueba el contrato para una entrada vacía antes de pedir un mínimo o promedio.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/agregaciones/resumir-horas",
        "title": "Contar y sumar horas pendientes",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\nusing System.Globalization;\n\nUser[] usuarios = { new(1, \"Ana\"), new(2, \"Luis\"), new(3, \"Eva\") };\nTodoItem[] tareas =\n{\n    new(1, 1, \"Leer\", Priority.High, false, Utc(14), 2.0m),\n    new(2, 1, \"Probar\", Priority.Medium, true, Utc(15), 1.5m),\n    new(3, 1, \"Revisar\", Priority.High, false, Utc(16), 3.0m),\n    new(4, 2, \"Leer\", Priority.Low, false, null, 0.5m),\n    new(5, 2, \"Publicar\", Priority.Medium, true, Utc(17), 2.0m),\n    new(6, 2, \"Diseñar\", Priority.High, false, Utc(16), 4.0m)\n};\n\nvar horas = tareas.Where(tarea => !tarea.IsDone).Select(tarea => tarea.EstimatedHours).ToArray();\nConsole.WriteLine($\"Cantidad: {horas.Length}\");\nConsole.WriteLine(\"Suma: \" + horas.Sum().ToString(\"0.0\", CultureInfo.InvariantCulture));\nConsole.WriteLine(\"Promedio: \" + horas.Average().ToString(CultureInfo.InvariantCulture));\n\nstatic DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);\n\nsealed record User(int Id, string Name);\nsealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);\nenum Priority { Low, Medium, High }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Contar y sumar horas pendientes.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cantidad: 4\nSuma: 9.5\nPromedio: 2.375\n",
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
        "archive": "proyectos/linq/agregaciones/resumir-horas.zip",
        "textOutput": "Cantidad: 4\nSuma: 9.5\nPromedio: 2.375\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/first",
    "remember": "Define un orden explícito antes de seleccionar la primera fila cuando la posición tiene significado.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/first/encontrar-primera-tarea",
        "title": "Encontrar la primera pendiente y manejar ausencia",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nUser[] usuarios = { new(1, \"Ana\"), new(2, \"Luis\"), new(3, \"Eva\") };\nTodoItem[] tareas =\n{\n    new(1, 1, \"Leer\", Priority.High, false, Utc(14), 2.0m),\n    new(2, 1, \"Probar\", Priority.Medium, true, Utc(15), 1.5m),\n    new(3, 1, \"Revisar\", Priority.High, false, Utc(16), 3.0m),\n    new(4, 2, \"Leer\", Priority.Low, false, null, 0.5m),\n    new(5, 2, \"Publicar\", Priority.Medium, true, Utc(17), 2.0m),\n    new(6, 2, \"Diseñar\", Priority.High, false, Utc(16), 4.0m)\n};\n\nvar primera = tareas.OrderBy(tarea => tarea.Id).First(tarea => !tarea.IsDone);\nint eva = usuarios.Single(user => user.Name == \"Eva\").Id;\nvar ausente = tareas.FirstOrDefault(tarea => tarea.UserId == eva);\nConsole.WriteLine($\"Primera: {primera.Id}\");\nConsole.WriteLine($\"Eva: {ausente?.Title ?? \"ninguna\"}\");\n\nstatic DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);\n\nsealed record User(int Id, string Name);\nsealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);\nenum Priority { Low, Medium, High }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Encontrar la primera pendiente y manejar ausencia.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Primera: 1\nEva: ninguna\n",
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
        "archive": "proyectos/linq/first/encontrar-primera-tarea.zip",
        "textOutput": "Primera: 1\nEva: ninguna\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/single",
    "remember": "Elige una clave única cuando el contrato exige unicidad. En la semilla un título puede repetirse.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/single/detectar-multiplicidad",
        "title": "Distinguir ausencia y duplicados",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nUser[] usuarios = { new(1, \"Ana\"), new(2, \"Luis\"), new(3, \"Eva\") };\nTodoItem[] tareas =\n{\n    new(1, 1, \"Leer\", Priority.High, false, Utc(14), 2.0m),\n    new(2, 1, \"Probar\", Priority.Medium, true, Utc(15), 1.5m),\n    new(3, 1, \"Revisar\", Priority.High, false, Utc(16), 3.0m),\n    new(4, 2, \"Leer\", Priority.Low, false, null, 0.5m),\n    new(5, 2, \"Publicar\", Priority.Medium, true, Utc(17), 2.0m),\n    new(6, 2, \"Diseñar\", Priority.High, false, Utc(16), 4.0m)\n};\n\nConsole.WriteLine($\"Por ID: {tareas.Single(tarea => tarea.Id == 3).Title}\");\nConsole.WriteLine($\"99: {tareas.SingleOrDefault(tarea => tarea.Id == 99)?.Title ?? \"ausente\"}\");\ntry { _ = tareas.SingleOrDefault(tarea => tarea.Title == \"Leer\"); }\ncatch (InvalidOperationException) { Console.WriteLine(\"Título repetido\"); }\n\nstatic DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);\n\nsealed record User(int Id, string Name);\nsealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);\nenum Priority { Low, Medium, High }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Distinguir ausencia y duplicados.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Por ID: Revisar\n99: ausente\nTítulo repetido\n",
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
        "archive": "proyectos/linq/single/detectar-multiplicidad.zip",
        "textOutput": "Por ID: Revisar\n99: ausente\nTítulo repetido\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/paginacion",
    "remember": "Define el orden y calcula el desplazamiento con un índice de página de origen cero.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/paginacion/obtener-pagina",
        "title": "Tomar la segunda página de tareas",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nUser[] usuarios = { new(1, \"Ana\"), new(2, \"Luis\"), new(3, \"Eva\") };\nTodoItem[] tareas =\n{\n    new(1, 1, \"Leer\", Priority.High, false, Utc(14), 2.0m),\n    new(2, 1, \"Probar\", Priority.Medium, true, Utc(15), 1.5m),\n    new(3, 1, \"Revisar\", Priority.High, false, Utc(16), 3.0m),\n    new(4, 2, \"Leer\", Priority.Low, false, null, 0.5m),\n    new(5, 2, \"Publicar\", Priority.Medium, true, Utc(17), 2.0m),\n    new(6, 2, \"Diseñar\", Priority.High, false, Utc(16), 4.0m)\n};\n\nconst int tamaño = 2;\nconst int indice = 1;\nvar pagina = tareas.OrderBy(tarea => tarea.Id).Skip(indice * tamaño).Take(tamaño);\nConsole.WriteLine(string.Join(\",\", pagina.Select(tarea => tarea.Id)));\n\nstatic DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);\n\nsealed record User(int Id, string Name);\nsealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);\nenum Priority { Low, Medium, High }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Tomar la segunda página de tareas.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3,4\n",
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
        "archive": "proyectos/linq/paginacion/obtener-pagina.zip",
        "textOutput": "3,4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/materializacion",
    "remember": "`ToDictionary` necesita una clave única. Materializar una secuencia de referencias conserva las referencias.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/",
    "examples": [
      {
        "id": "csharp/linq/materializacion/materializar-tres-estructuras",
        "title": "Guardar copias de las filas y buscar por clave",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\nusing System.Collections.Generic;\n\nvar origen = new List<(int Id, string Nombre)> { (1, \"Ana\"), (2, \"Luis\") };\nvar lista = origen.ToList();\nvar array = origen.ToArray();\nvar diccionario = origen.ToDictionary(fila => fila.Id, fila => fila.Nombre);\norigen.Add((2, \"Eva\"));\nConsole.WriteLine($\"Lista: {lista.Count}\");\nConsole.WriteLine($\"Array: {array.Length}\");\nConsole.WriteLine($\"Clave 2: {diccionario[2]}\");\ntry { _ = origen.ToDictionary(fila => fila.Id); }\ncatch (ArgumentException) { Console.WriteLine(\"Duplicado rechazado\"); }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Guardar copias de las filas y buscar por clave.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Lista: 2\nArray: 2\nClave 2: Luis\nDuplicado rechazado\n",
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
        "archive": "proyectos/linq/materializacion/materializar-tres-estructuras.zip",
        "textOutput": "Lista: 2\nArray: 2\nClave 2: Luis\nDuplicado rechazado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/ejecucion-diferida",
    "remember": "Materializa con `ToArray` o `ToList` para conservar el resultado de un recorrido.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/linq/deferred-execution-lazy-evaluation",
    "examples": [
      {
        "id": "csharp/linq/ejecucion-diferida/repetir-consulta",
        "title": "Comparar dos recorridos y una copia",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\nusing System.Collections.Generic;\n\nvar datos = new List<int> { 1, 2, 3 };\nvar pares = datos.Where(n => n % 2 == 0);\nint[] copia = pares.ToArray();\nConsole.WriteLine(\"Primera: \" + string.Join(\",\", copia));\ndatos.Add(4);\nConsole.WriteLine(\"Segunda: \" + string.Join(\",\", pares));\nConsole.WriteLine(\"Copia: \" + string.Join(\",\", copia));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comparar dos recorridos y una copia.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Primera: 2\nSegunda: 2,4\nCopia: 2\n",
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
        "archive": "proyectos/linq/ejecucion-diferida/repetir-consulta.zip",
        "textOutput": "Primera: 2\nSegunda: 2,4\nCopia: 2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/linq/queryable",
    "remember": "`AsQueryable` sobre un array sigue usando datos en memoria. Una traducción a SQL depende del proveedor.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.linq.iqueryable-1",
    "examples": [
      {
        "id": "csharp/linq/queryable/observar-expresion-queryable",
        "title": "Examinar una consulta en memoria",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\nusing System.Linq.Expressions;\n\nIQueryable<int> consulta = new[] { 1, 2, 3 }.AsQueryable().Where(n => n > 1);\nif (consulta.Expression is MethodCallExpression llamada)\n    Console.WriteLine(llamada.Method.Name);\nConsole.WriteLine(string.Join(\",\", consulta));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Examinar una consulta en memoria.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Where\n2,3\n",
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
        "archive": "proyectos/linq/queryable/observar-expresion-queryable.zip",
        "textOutput": "Where\n2,3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
