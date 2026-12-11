// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/fundamentos/definicion",
    "remember": "El compilador comprueba el uso de los tipos. `Console.WriteLine` escribe una línea en la salida estándar.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/tour-of-csharp/",
    "examples": [
      {
        "id": "csharp/fundamentos/definicion/saludar-consola",
        "title": "Imprimir el primer saludo",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(\"Hola, C#\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia el mensaje y observa la salida del programa.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Hola, C#\n",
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
        "archive": "proyectos/fundamentos/definicion/saludar-consola.zip",
        "textOutput": "Hola, C#\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/fundamentos/csharp-y-dotnet",
    "remember": "El compilador genera IL y metadatos. El runtime carga el programa y lo ejecuta.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/core/introduction",
    "examples": [
      {
        "id": "csharp/fundamentos/csharp-y-dotnet/consultar-tipo-net",
        "title": "Consultar el nombre de un tipo de .NET",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(typeof(string).FullName);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el alias `string` de C# con el nombre del tipo en la biblioteca.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "System.String\n",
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
        "archive": "proyectos/fundamentos/csharp-y-dotnet/consultar-tipo-net.zip",
        "textOutput": "System.String\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/fundamentos/sdk-y-primer-programa",
    "remember": "Comprueba el SDK activo con `dotnet --version`. `dotnet run --project Ejemplo.csproj` compila y ejecuta este proyecto.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/core/tools/",
    "examples": [
      {
        "id": "csharp/fundamentos/sdk-y-primer-programa/ejecutar-proyecto",
        "title": "Ejecutar un proyecto de consola",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(\"Proyecto listo\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Abre el archivo de proyecto del ZIP y encuentra `TargetFramework` antes de ejecutar.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Proyecto listo\n",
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
        "archive": "proyectos/fundamentos/sdk-y-primer-programa/ejecutar-proyecto.zip",
        "textOutput": "Proyecto listo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/fundamentos/punto-de-entrada",
    "remember": "Con `static int Main()` puedes devolver un estado al terminal. Al terminar correctamente se usa cero.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/program-structure/main-command-line",
    "examples": [
      {
        "id": "csharp/fundamentos/punto-de-entrada/devolver-estado",
        "title": "Declarar Main y el estado de salida",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\ninternal class Program\n{\n    static int Main()\n    {\n        Console.WriteLine(\"Inicio explícito\");\n        return 0;\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Localiza el método de entrada y el valor que devuelve al concluir.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "1.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inicio explícito\n",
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
        "archive": "proyectos/fundamentos/punto-de-entrada/devolver-estado.zip",
        "textOutput": "Inicio explícito\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/fundamentos/comentarios",
    "remember": "Explica la razón de una decisión. Cambiar un comentario ordinario deja igual el comportamiento del programa.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/tokens/comments",
    "examples": [
      {
        "id": "csharp/fundamentos/comentarios/documentar-unidades",
        "title": "Comentar la razón de una conversión",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\n// Se calcula en centavos para guardar el importe como entero.\nint precioEnCentavos = 250;\n/* Tres unidades del mismo artículo. */\nConsole.WriteLine(3 * precioEnCentavos);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia el texto del comentario y comprueba que el total sigue siendo el mismo.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "750\n",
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
        "archive": "proyectos/fundamentos/comentarios/documentar-unidades.zip",
        "textOutput": "750\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/fundamentos/identificadores",
    "remember": "El prefijo `@` permite usar una palabra reservada como identificador. El prefijo no forma parte del nombre.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/coding-style/identifier-names",
    "examples": [
      {
        "id": "csharp/fundamentos/identificadores/nombrar-reservada",
        "title": "Usar una palabra reservada como identificador",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint @class = 3;\nint totalUnidades = @class + 2;\nConsole.WriteLine(totalUnidades);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara `@class` con el nombre descriptivo `totalUnidades`.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\n",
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
        "archive": "proyectos/fundamentos/identificadores/nombrar-reservada.zip",
        "textOutput": "5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/fundamentos/salida-consola",
    "remember": "Usa `Write` para continuar en la misma línea y `WriteLine` para empezar la siguiente.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.console.writeline",
    "examples": [
      {
        "id": "csharp/fundamentos/salida-consola/armar-linea",
        "title": "Componer una línea con Write y WriteLine",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.Write(\"Lote \");\nConsole.WriteLine(12);\nConsole.WriteLine(\"Listo\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Predice en qué línea aparecerá cada fragmento antes de ejecutar.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Lote 12\nListo\n",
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
        "archive": "proyectos/fundamentos/salida-consola/armar-linea.zip",
        "textOutput": "Lote 12\nListo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/fundamentos/entrada-consola",
    "remember": "`ReadLine()` devuelve `null` al terminar la entrada. Con `dotnet run`, coloca los argumentos del programa después de `--`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.console.readline",
    "examples": [
      {
        "id": "csharp/fundamentos/entrada-consola/leer-nombre",
        "title": "Combinar una línea de entrada con un argumento",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring nombre = Console.ReadLine() ?? \"sin nombre\";\nstring lugar = args.Length > 0 ? args[0] : \"sin aula\";\nConsole.WriteLine($\"{lugar}: {nombre}\");",
        "commands": "printf '%s\\n' 'Ana' | dotnet run --project Ejemplo.csproj -- \"aula norte\"",
        "instructions": "Cambia el nombre enviado por la tubería o el argumento entre comillas y observa el mensaje.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "aula norte: Ana\n",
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
        "archive": "proyectos/fundamentos/entrada-consola/leer-nombre.zip",
        "stdin": "Ana\n",
        "args": [
          "aula norte"
        ],
        "textOutput": "aula norte: Ana\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/fundamentos/errores",
    "remember": "Revisa el código del diagnóstico y su línea. Aquí `\"42\"` es texto y `42` es un entero.",
    "related": [
      "lenguajes/csharp/tipos-y-variables/conversiones",
      "lenguajes/csharp/operadores/division-y-resto"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/cs0029",
    "examples": [
      {
        "id": "csharp/fundamentos/errores/error-cs0029",
        "title": "Detectar una asignación incompatible",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint cantidad = \"42\";\nConsole.WriteLine(cantidad);",
        "commands": "dotnet build Ejemplo.csproj",
        "instructions": "Compila el código y localiza `CS0029`. Cambia `int cantidad = \"42\";` por `int cantidad = 42;` y vuelve a compilar.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "id": "CS0029",
          "severity": "error",
          "line": 3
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
        "archive": "proyectos/fundamentos/errores/error-cs0029.zip",
        "textOutput": "CS0029",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  }
];
