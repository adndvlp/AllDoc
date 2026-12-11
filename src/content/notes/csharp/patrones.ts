// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/patrones/definicion",
    "remember": "Un patrón de declaración también extrae el valor convertido cuando coincide.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns",
    "examples": [
      {
        "id": "csharp/patrones/definicion/observar-un-patron",
        "title": "Distinguir texto de otros tipos",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nforeach (object entrada in new object[] { \"DOC\", 4 })\n    Console.WriteLine(entrada is string texto ? texto : \"Otro\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Distinguir texto de otros tipos.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "DOC\nOtro\n",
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
        "archive": "proyectos/patrones/definicion/observar-un-patron.zip",
        "textOutput": "DOC\nOtro\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/patrones/tipo-constante",
    "remember": "Comprueba la constante especial antes de la rama general del mismo tipo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns",
    "examples": [
      {
        "id": "csharp/patrones/tipo-constante/distinguir-cero",
        "title": "Probar cero, entero y ausencia",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nforeach (object? valor in new object?[] { 0, 4, null })\n{\n    Console.WriteLine(valor switch\n    {\n        0 => \"Cero\",\n        int n => $\"Entero: {n}\",\n        null => \"Ausente\",\n        _ => \"Otro\"\n    });\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Probar cero, entero y ausencia.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cero\nEntero: 4\nAusente\n",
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
        "archive": "proyectos/patrones/tipo-constante/distinguir-cero.zip",
        "textOutput": "Cero\nEntero: 4\nAusente\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/patrones/relacionales-logicos",
    "remember": "`and` tiene mayor precedencia que `or`. Usa paréntesis al combinar intervalos.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns",
    "examples": [
      {
        "id": "csharp/patrones/relacionales-logicos/clasificar-notas",
        "title": "Probar límites inclusivos",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nforeach (int nota in new[] { -1, 0, 100, 101 })\n    Console.WriteLine(nota switch\n    {\n        < 0 or > 100 => \"Fuera\",\n        >= 60 and <= 100 => \"Aprobada\",\n        _ => \"En curso\"\n    });",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Probar límites inclusivos.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Fuera\nEn curso\nAprobada\nFuera\n",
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
        "archive": "proyectos/patrones/relacionales-logicos/clasificar-notas.zip",
        "textOutput": "Fuera\nEn curso\nAprobada\nFuera\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/patrones/propiedad",
    "remember": "Puedes comprobar una constante y una relación en dos miembros del mismo objeto.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns",
    "examples": [
      {
        "id": "csharp/patrones/propiedad/detectar-saldo-critico",
        "title": "Identificar una cuenta activa con saldo negativo",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nforeach (Cuenta? cuenta in new Cuenta?[] { new(true, -2), new(false, -2), null })\n    Console.WriteLine(cuenta is { Activa: true, Saldo: < 0 });\n\nsealed record Cuenta(bool Activa, decimal Saldo);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Identificar una cuenta activa con saldo negativo.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\nFalse\nFalse\n",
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
        "archive": "proyectos/patrones/propiedad/detectar-saldo-critico.zip",
        "textOutput": "True\nFalse\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/patrones/posicionales",
    "remember": "Usa nombres de propiedades cuando el orden de los componentes resulte ambiguo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns",
    "examples": [
      {
        "id": "csharp/patrones/posicionales/leer-coordenadas",
        "title": "Distinguir origen, eje X y otro punto",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nforeach (var punto in new[] { (0, 0), (4, 0), (4, 2) })\n    Console.WriteLine(punto switch\n    {\n        (0, 0) => \"Origen\",\n        (var x, 0) => $\"Eje X: {x}\",\n        _ => \"Otro punto\"\n    });",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Distinguir origen, eje X y otro punto.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Origen\nEje X: 4\nOtro punto\n",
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
        "archive": "proyectos/patrones/posicionales/leer-coordenadas.zip",
        "textOutput": "Origen\nEje X: 4\nOtro punto\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/patrones/lista",
    "remember": "`[1, .., 0]` requiere ambos extremos, incluso cuando no hay elementos intermedios.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns",
    "examples": [
      {
        "id": "csharp/patrones/lista/reconocer-extremos",
        "title": "Comprobar los extremos de cuatro secuencias",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nforeach (int[] datos in new[] { new[] { 1, 0 }, new[] { 1, 9, 0 }, new[] { 1 }, Array.Empty<int>() })\n    Console.WriteLine(datos is [1, .., 0]);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprobar los extremos de cuatro secuencias.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "11.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\nTrue\nFalse\nFalse\n",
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
        "archive": "proyectos/patrones/lista/reconocer-extremos.zip",
        "textOutput": "True\nTrue\nFalse\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/patrones/switch-expression",
    "remember": "Un enum puede contener números sin miembro nombrado. Decide qué resultado obtendrán.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns",
    "examples": [
      {
        "id": "csharp/patrones/switch-expression/agregar-caso-restante",
        "title": "Cubrir un valor de enum sin nombre",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nforeach (Estado valor in new[] { Estado.Nuevo, Estado.Completado, (Estado)7 })\n    Console.WriteLine(valor switch { Estado.Nuevo => \"Nuevo\", Estado.Completado => \"Completado\", _ => \"Desconocido\" });\n\nenum Estado { Nuevo, Completado }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cubrir un valor de enum sin nombre.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Nuevo\nCompletado\nDesconocido\n",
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
        "archive": "proyectos/patrones/switch-expression/agregar-caso-restante.zip",
        "textOutput": "Nuevo\nCompletado\nDesconocido\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/patrones/when",
    "remember": "Si la guarda falla, se consideran los brazos siguientes.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns",
    "examples": [
      {
        "id": "csharp/patrones/when/aplicar-minimo-variable",
        "title": "Evaluar una guarda con un umbral",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint minimo = 5;\nforeach (object valor in new object[] { 7, 2, \"7\" })\n    Console.WriteLine(valor switch\n    {\n        int n when n >= minimo => \"Aceptado\",\n        int => \"Insuficiente\",\n        _ => \"Inválido\"\n    });",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Evaluar una guarda con un umbral.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Aceptado\nInsuficiente\nInválido\n",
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
        "archive": "proyectos/patrones/when/aplicar-minimo-variable.zip",
        "textOutput": "Aceptado\nInsuficiente\nInválido\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
