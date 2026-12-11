// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/pruebas/definicion",
    "remember": "En `todo-console` cada prueba crea su propio servicio con la misma semilla. Así los casos pueden ejecutarse en cualquier orden.",
    "related": [
      "lenguajes/csharp/proyectos-y-paquetes/definicion",
      "lenguajes/csharp/pruebas/dotnet-test"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore\ndotnet test Todo.slnx --no-build --no-restore",
        "id": "csharp/pruebas/definicion/definicion-todo-console",
        "title": "Verificar las reglas del gestor de tareas",
        "instructions": "Restaura, compila y ejecuta las pruebas de `Todo.Tests` desde la raíz del ZIP.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore\ndotnet test Todo.slnx --no-build --no-restore",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Pasan los 10 casos de xUnit. Incluyen propietario ajeno, ID repetido, títulos en blanco y cancelación."
        },
        "textOutput": "Pasan los 10 casos de xUnit. Incluyen propietario ajeno, ID repetido, títulos en blanco y cancelación.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/pruebas/unitarias",
    "remember": "Fija el reloj y la fecha de vencimiento en la preparación. Al comprobar el informe, una tarea que vence en ese instante todavía cuenta como pendiente dentro de plazo.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices",
    "examples": [
      {
        "filename": "Todo.Tests/TodoServiceTests.cs",
        "language": "csharp",
        "code": "[Fact]\npublic void DueAtTheReferenceTimeDoesNotCountAsOverdue()\n{\n    var dueNow = SeedData.Tasks[0] with { DueAt = SeedData.ReferenceTime };\n    var service = new InMemoryTodoService(SeedData.Users, [dueNow], new FixedClock(SeedData.ReferenceTime));\n\n    Assert.Equal(0, service.GetPendingReport(1).OverdueCount);\n}",
        "id": "csharp/pruebas/unitarias/unitarias-todo-console",
        "title": "Probar el límite del vencimiento",
        "instructions": "Ejecuta el caso que coloca una tarea exactamente en el instante de referencia.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet test Todo.Tests/Todo.Tests.csproj --no-restore --filter FullyQualifiedName~DueAtTheReferenceTimeDoesNotCountAsOverdue",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Pasa una prueba. El informe tiene cero tareas vencidas."
        },
        "textOutput": "Pasa una prueba. El informe tiene cero tareas vencidas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/pruebas/xunit",
    "remember": "Una teoría ayuda cuando varias entradas comparten la misma regla. Usa un `Fact` para un caso que necesita su propia preparación.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit",
    "examples": [
      {
        "filename": "Todo.Tests/TodoServiceTests.cs",
        "language": "csharp",
        "code": "[Theory]\n[InlineData(\"\")]\n[InlineData(\" \\t\")]\npublic void RejectsBlankTitlesWithoutChangingTasks(string title)\n{\n    var service = SeedData.Create();\n    var candidate = SeedData.Tasks[0] with { Id = 7, Title = title };\n\n    Assert.False(service.Register(1, candidate));\n    Assert.Equal(3, service.List(1).Count);\n    Assert.Null(service.Find(1, 7));\n}",
        "id": "csharp/pruebas/xunit/xunit-todo-console",
        "title": "Rechazar un título vacío o compuesto de espacios",
        "instructions": "Filtra la teoría por nombre y comprueba los dos valores suministrados por `InlineData`.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet test Todo.Tests/Todo.Tests.csproj --no-restore --filter FullyQualifiedName~RejectsBlankTitlesWithoutChangingTasks",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Pasan dos casos. En ambos se rechaza el alta y el propietario conserva tres tareas."
        },
        "textOutput": "Pasan dos casos. En ambos se rechaza el alta y el propietario conserva tres tareas.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/pruebas/dobles",
    "remember": "Controlar el reloj evita que el resultado dependa de cuándo se ejecuta el test.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices",
    "examples": [
      {
        "filename": "Todo.Tests/TodoServiceTests.cs",
        "language": "csharp",
        "code": "[Fact]\npublic void AnEmptyBoardHasNoPendingTasks()\n{\n    var service = new InMemoryTodoService(SeedData.Users, [], new FixedClock(SeedData.ReferenceTime));\n\n    var report = service.GetPendingReport(1);\n\n    Assert.Empty(service.List(1));\n    Assert.Empty(report.Items);\n    Assert.Equal(0, report.OverdueCount);\n}",
        "id": "csharp/pruebas/dobles/dobles-todo-console",
        "title": "Comprobar un tablero vacío con un reloj controlado",
        "instructions": "Observa cómo `FixedClock` entrega la fecha de referencia de la semilla al servicio.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet test Todo.Tests/Todo.Tests.csproj --no-restore --filter FullyQualifiedName~AnEmptyBoardHasNoPendingTasks",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Pasa una prueba. El listado y el informe están vacíos y `OverdueCount` vale `0`."
        },
        "textOutput": "Pasa una prueba. El listado y el informe están vacíos y `OverdueCount` vale `0`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/pruebas/integracion",
    "remember": "Al comprobar la consola, verifica su salida y su código de retorno. Eso cubre los argumentos, el modelo y el formato del informe.",
    "related": [
      "lenguajes/csharp/proyectos-y-paquetes/cli"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/testing/",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore\ndotnet run --project Todo.Console/Todo.Console.csproj --no-build -- 3",
        "id": "csharp/pruebas/integracion/integracion-todo-console",
        "title": "Verificar la consola con el usuario sin tareas",
        "instructions": "Ejecuta el proyecto armado y pasa el ID de Eva, `3`. La comprobación automatizada del ZIP verifica la misma salida.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore\ndotnet run --project Todo.Console/Todo.Console.csproj --no-build -- 3",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`Eva: 0 pendientes`, `Vencidas: 0`, `Horas pendientes: 0.0` y código de salida `0`."
        },
        "textOutput": "`Eva: 0 pendientes`, `Vencidas: 0`, `Horas pendientes: 0.0` y código de salida `0`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/pruebas/dotnet-test",
    "remember": "Tras compilar, `--no-build --no-restore` usa los archivos ya preparados. Un filtro ayuda a repetir un fallo sin ejecutar toda la suite.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-test",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore\ndotnet test Todo.slnx --no-build --no-restore",
        "id": "csharp/pruebas/dotnet-test/dotnet-test-todo-console",
        "title": "Ejecutar las pruebas de Todo.Tests",
        "instructions": "Ejecuta todos los casos de la solución con el SDK de pruebas y el adaptador de xUnit fijados.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore\ndotnet test Todo.slnx --no-build --no-restore",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El resumen de VSTest registra 10 casos aprobados y ningún fallo."
        },
        "textOutput": "El resumen de VSTest registra 10 casos aprobados y ningún fallo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/pruebas/tdd",
    "remember": "Para comprobar una cancelación en curso, el reloj del test cancela el token durante la consulta. Así el caso reproduce el momento sin usar esperas arbitrarias.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices",
    "examples": [
      {
        "filename": "Todo.Tests/TodoServiceTests.cs",
        "language": "csharp",
        "code": "[Fact]\npublic void CancellationDuringAReportLeavesTasksUnchangedAndAllowsRetry()\n{\n    using var cancellation = new CancellationTokenSource();\n    var clock = new FixedClock(SeedData.ReferenceTime, cancellation.Cancel);\n    var service = new InMemoryTodoService(SeedData.Users, SeedData.Tasks, clock);\n\n    var error = Assert.Throws<OperationCanceledException>(() => service.GetPendingReport(1, cancellation.Token));\n\n    Assert.Equal(cancellation.Token, error.CancellationToken);\n    Assert.Equal(new[] { 1, 2, 3 }, service.List(1).Select(item => item.Id));\n    Assert.Equal(2, service.GetPendingReport(1).Items.Count);\n}",
        "id": "csharp/pruebas/tdd/tdd-todo-console",
        "title": "Proteger el informe cancelable contra regresiones",
        "instructions": "Comprueba que cancelar la consulta devuelve una excepción con su token, conserva las tareas y permite consultar de nuevo.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet test Todo.Tests/Todo.Tests.csproj --no-restore --filter FullyQualifiedName~CancellationDuringAReportLeavesTasksUnchangedAndAllowsRetry",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Pasa una prueba. Tras cancelar, la consulta de Ana puede repetirse y sigue encontrando dos pendientes."
        },
        "textOutput": "Pasa una prueba. Tras cancelar, la consulta de Ana puede repetirse y sigue encontrando dos pendientes.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
