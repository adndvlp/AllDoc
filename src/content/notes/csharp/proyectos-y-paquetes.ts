// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/definicion",
    "remember": "En `todo-console`, `Todo.Core` contiene el dominio, `Todo.Console` muestra el informe y `Todo.Tests` comprueba sus reglas.",
    "note": "Para empezar un proyecto aparte, `dotnet new console -n Ejemplo -o plantilla -f net10.0` crea los archivos de una consola en la carpeta nueva `plantilla`.",
    "related": [
      "lenguajes/csharp/pruebas/definicion",
      "lenguajes/csharp/proyectos-y-paquetes/soluciones"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-sln",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore\ndotnet run --project Todo.Console/Todo.Console.csproj --no-build",
        "id": "csharp/proyectos-y-paquetes/definicion/definicion-todo-console",
        "title": "Ejecutar la solución todo-console",
        "instructions": "Restaura las dependencias fijadas, compila los tres proyectos y ejecuta la consola desde la raíz del ZIP.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore\ndotnet run --project Todo.Console/Todo.Console.csproj --no-build",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`Pendientes: 1,3,4,6`. Hay una tarea vencida y 9.5 horas pendientes. El orden por vencimiento es `1,3,6,4`."
        },
        "textOutput": "`Pendientes: 1,3,4,6`. Hay una tarea vencida y 9.5 horas pendientes. El orden por vencimiento es `1,3,6,4`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/namespaces",
    "remember": "`Todo.Core.Models.TodoItem` es el nombre cualificado. Una referencia al proyecto permite acceder a sus tipos públicos.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/namespaces",
    "examples": [
      {
        "filename": "Todo.Core/Models/TodoItem.cs",
        "language": "csharp",
        "code": "namespace Todo.Core.Models;\n\npublic sealed record TodoItem(\n    int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);",
        "id": "csharp/proyectos-y-paquetes/namespaces/namespaces-todo-console",
        "title": "Leer el modelo TodoItem",
        "instructions": "Identifica `Todo.Core.Models` en el archivo y localiza su importación en `Todo.Console/GlobalUsings.cs`.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`Todo.Core` y `Todo.Console` compilan. La declaración de `TodoItem` queda en `Todo.Core.Models`."
        },
        "textOutput": "`Todo.Core` y `Todo.Console` compilan. La declaración de `TodoItem` queda en `Todo.Core.Models`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/global-using",
    "remember": "El alias `TaskItem` identifica a `TodoItem` en la consola y deja disponible el nombre `Task` para asincronía.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/using-directive",
    "examples": [
      {
        "filename": "Todo.Console/GlobalUsings.cs",
        "language": "csharp",
        "code": "global using Todo.Core.Models;\nglobal using Todo.Core.Services;\nglobal using TaskItem = Todo.Core.Models.TodoItem;",
        "id": "csharp/proyectos-y-paquetes/global-using/global-using-todo-console",
        "title": "Importar modelos en todos los archivos de consola",
        "instructions": "Localiza `TaskItem[]` en `Todo.Console/Program.cs` y sigue el alias hasta el modelo de `Todo.Core`.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`Todo.Console` compila y el tipo de los elementos de `pending` es `Todo.Core.Models.TodoItem`."
        },
        "textOutput": "`Todo.Console` compila y el tipo de los elementos de `pending` es `Todo.Core.Models.TodoItem`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/csproj",
    "remember": "`TargetFramework` fija las API de destino. `LangVersion` controla la sintaxis y aquí se comparte en `Directory.Build.props`.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/project-sdk/msbuild-props",
    "examples": [
      {
        "filename": "Todo.Console/Todo.Console.csproj",
        "language": "xml",
        "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n  </PropertyGroup>\n  <ItemGroup>\n    <ProjectReference Include=\"../Todo.Core/Todo.Core.csproj\" />\n  </ItemGroup>\n</Project>",
        "id": "csharp/proyectos-y-paquetes/csproj/csproj-todo-console",
        "title": "Compilar el ejecutable net10.0",
        "instructions": "Revisa `OutputType`, `TargetFramework` y la referencia a `Todo.Core`.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Se crea `Todo.Console/bin/Debug/net10.0/Todo.Console.dll`."
        },
        "textOutput": "Se crea `Todo.Console/bin/Debug/net10.0/Todo.Console.dll`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/sdk",
    "remember": "Con `rollForward` en `disable` necesitas instalar la versión indicada. Ejecuta `dotnet --version` en la carpeta descomprimida.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/tools/global-json",
    "examples": [
      {
        "filename": "global.json",
        "language": "json",
        "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}",
        "id": "csharp/proyectos-y-paquetes/sdk/sdk-todo-console",
        "title": "Comprobar el SDK de la solución",
        "instructions": "Ejecuta la consulta desde la carpeta `todo-console` para que se aplique su `global.json`.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet --version",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La CLI imprime `10.0.405`."
        },
        "textOutput": "La CLI imprime `10.0.405`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/soluciones",
    "remember": "En `todo-console`, tanto la consola como las pruebas referencian a `Todo.Core` en sus `.csproj`.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-sln",
    "examples": [
      {
        "filename": "Todo.slnx",
        "language": "xml",
        "code": "<Solution>\n  <Project Path=\"Todo.Core/Todo.Core.csproj\" />\n  <Project Path=\"Todo.Console/Todo.Console.csproj\" />\n  <Project Path=\"Todo.Tests/Todo.Tests.csproj\" />\n</Solution>",
        "id": "csharp/proyectos-y-paquetes/soluciones/soluciones-todo-console",
        "title": "Listar los proyectos de la solución",
        "instructions": "Compara `Todo.slnx` con las referencias de `Todo.Console.csproj` y `Todo.Tests.csproj`.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet sln Todo.slnx list",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La lista incluye `Todo.Core`, `Todo.Console` y `Todo.Tests`."
        },
        "textOutput": "La lista incluye `Todo.Core`, `Todo.Console` y `Todo.Tests`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/cli",
    "remember": "Después de compilar, `--no-build` ejecuta ese resultado. `--` separa las opciones de la CLI de los argumentos de la aplicación.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-run",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore\ndotnet run --project Todo.Console/Todo.Console.csproj --no-build -- 1",
        "id": "csharp/proyectos-y-paquetes/cli/cli-todo-console",
        "title": "Mostrar las tareas pendientes de Ana",
        "instructions": "Pasa el ID `1` como argumento de la consola tras restaurar y compilar.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx --no-restore\ndotnet run --project Todo.Console/Todo.Console.csproj --no-build -- 1",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`Pendientes: 1,3`, `Ana: 2 pendientes` y `Horas pendientes: 5.0`."
        },
        "textOutput": "`Pendientes: 1,3`, `Ana: 2 pendientes` y `Horas pendientes: 5.0`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/nuget",
    "remember": "El lector de pruebas de Visual Studio se declara con `PrivateAssets` en `all` para que siga siendo una dependencia privada de `Todo.Tests`.",
    "reference": "https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files",
    "examples": [
      {
        "filename": "Todo.Tests/Todo.Tests.csproj",
        "language": "xml",
        "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <TargetFramework>net10.0</TargetFramework>\n    <IsPackable>false</IsPackable>\n    <IsTestProject>true</IsTestProject>\n  </PropertyGroup>\n  <ItemGroup>\n    <ProjectReference Include=\"../Todo.Core/Todo.Core.csproj\" />\n    <PackageReference Include=\"Microsoft.NET.Test.Sdk\" Version=\"[17.14.1]\" />\n    <PackageReference Include=\"xunit\" Version=\"[2.9.3]\" />\n    <PackageReference Include=\"xunit.runner.visualstudio\" Version=\"[3.1.4]\" PrivateAssets=\"all\" />\n  </ItemGroup>\n</Project>",
        "id": "csharp/proyectos-y-paquetes/nuget/nuget-todo-console",
        "title": "Inspeccionar los paquetes del proyecto de pruebas",
        "instructions": "Identifica el paquete xUnit, el SDK de pruebas y el adaptador. Lista también las dependencias transitivas.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet list Todo.Tests/Todo.Tests.csproj package --include-transitive --no-restore",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Entre los paquetes directos aparecen `xunit` 2.9.3, `Microsoft.NET.Test.Sdk` 17.14.1 y `xunit.runner.visualstudio` 3.1.4."
        },
        "textOutput": "Entre los paquetes directos aparecen `xunit` 2.9.3, `Microsoft.NET.Test.Sdk` 17.14.1 y `xunit.runner.visualstudio` 3.1.4.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/versionado",
    "remember": "Los corchetes de `[2.9.3]` fijan una versión exacta. Al actualizarla, revisa también el cambio del lockfile.",
    "reference": "https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files",
    "examples": [
      {
        "filename": "Directory.Build.props",
        "language": "xml",
        "code": "<Project>\n  <PropertyGroup>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>enable</ImplicitUsings>\n    <RestorePackagesWithLockFile>true</RestorePackagesWithLockFile>\n  </PropertyGroup>\n</Project>",
        "id": "csharp/proyectos-y-paquetes/versionado/versionado-todo-console",
        "title": "Restaurar sin modificar las versiones fijadas",
        "instructions": "Restaura la solución. Compara `Todo.Tests/packages.lock.json` con `Todo.Tests.csproj` para distinguir versiones solicitadas y resueltas.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La restauración termina correctamente y los archivos `packages.lock.json` conservan su contenido."
        },
        "textOutput": "La restauración termina correctamente y los archivos `packages.lock.json` conservan su contenido.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/file-based-apps",
    "remember": "El script de ejemplo recibe títulos por argumentos. Usa la solución completa para practicar referencias y pruebas de dominio.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-run",
    "examples": [
      {
        "filename": "tools/ContarTareas.cs",
        "language": "csharp",
        "code": "Console.WriteLine($\"Tareas indicadas: {args.Length}\");",
        "id": "csharp/proyectos-y-paquetes/file-based-apps/file-based-apps-todo-console",
        "title": "Ejecutar una aplicación de archivo único",
        "instructions": "Pasa dos títulos al archivo `ContarTareas.cs`.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet run --file tools/ContarTareas.cs -- Leer Revisar",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`Tareas indicadas: 2`."
        },
        "textOutput": "`Tareas indicadas: 2`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/publish",
    "remember": "Esta publicación depende del runtime .NET 10 en el destino. Puedes ejecutar la DLL desde la carpeta publicada.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-publish",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.slnx --locked-mode\ndotnet publish Todo.Console/Todo.Console.csproj -c Release --no-restore -o publicado\ndotnet publicado/Todo.Console.dll --configuracion",
        "id": "csharp/proyectos-y-paquetes/publish/publish-todo-console",
        "title": "Publicar y ejecutar la versión Release",
        "instructions": "Genera la carpeta `publicado` y consulta con qué configuración quedó compilada la aplicación.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet publish Todo.Console/Todo.Console.csproj -c Release --no-restore -o publicado\ndotnet publicado/Todo.Console.dll --configuracion",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Aparece `publicado/Todo.Console.dll` y la última orden imprime `Release`."
        },
        "textOutput": "Aparece `publicado/Todo.Console.dll` y la última orden imprime `Release`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/proyectos-y-paquetes/depuracion",
    "remember": "Con el argumento `1`, un punto de interrupción en `GetPendingReport` permite inspeccionar las tareas de Ana y el reloj fijo.",
    "reference": "https://learn.microsoft.com/en-us/visualstudio/debugger/getting-started-with-the-debugger",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx -c Debug --no-restore\ndotnet run --project Todo.Console/Todo.Console.csproj --no-build -- --configuracion",
        "id": "csharp/proyectos-y-paquetes/depuracion/depuracion-todo-console",
        "title": "Preparar la configuración Debug",
        "instructions": "Verifica la configuración. Abre `Todo.slnx` en un IDE con depurador de .NET y arranca `Todo.Console` con el argumento `1`.",
        "requirements": "SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.",
        "commands": "dotnet restore Todo.slnx --locked-mode\ndotnet build Todo.slnx -c Debug --no-restore\ndotnet run --project Todo.Console/Todo.Console.csproj --no-build -- --configuracion",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/todo-console.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La orden imprime `Debug`. Al detenerte en `GetPendingReport`, `ownerId` vale `1`."
        },
        "textOutput": "La orden imprime `Debug`. Al detenerte en `GetPendingReport`, `ownerId` vale `1`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
