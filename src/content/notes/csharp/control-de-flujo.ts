// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/control-de-flujo/definicion",
    "remember": "Empieza por identificar la condición, el bloque que puede ejecutarse y el punto en que continúa el programa.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/selection-statements",
    "examples": [
      {
        "id": "csharp/control-de-flujo/definicion/seguir-ejecucion",
        "title": "Seguir el orden antes y después de una condición",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nbool disponible = true;\nConsole.WriteLine(\"Inicio\");\nif (disponible)\n{\n    Console.WriteLine(\"Procesar\");\n}\nConsole.WriteLine(\"Fin\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia la condición y observa qué línea puede omitirse.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inicio\nProcesar\nFin\n",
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
        "archive": "proyectos/control-de-flujo/definicion/seguir-ejecucion.zip",
        "textOutput": "Inicio\nProcesar\nFin\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/control-de-flujo/if-else",
    "remember": "En una cadena `if / else if / else` se ejecuta la primera rama cuya condición se cumple, o la última si ninguna se cumple.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/selection-statements",
    "examples": [
      {
        "id": "csharp/control-de-flujo/if-else/clasificar-cantidad",
        "title": "Clasificar una cantidad según su signo",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint cantidad = 0;\nif (cantidad < 0)\n{\n    Console.WriteLine(\"Negativa\");\n}\nelse if (cantidad == 0)\n{\n    Console.WriteLine(\"Cero\");\n}\nelse\n{\n    Console.WriteLine(\"Positiva\");\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia el cero a un número negativo y a uno positivo para recorrer las otras ramas.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cero\n",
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
        "archive": "proyectos/control-de-flujo/if-else/clasificar-cantidad.zip",
        "textOutput": "Cero\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/control-de-flujo/switch",
    "remember": "Un `break` al final de la rama sale del `switch`. También se puede terminar la rama mediante `return` cuando corresponda.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/selection-statements#the-switch-statement",
    "examples": [
      {
        "id": "csharp/control-de-flujo/switch/mostrar-estado",
        "title": "Elegir una acción según el estado de una tarea",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring estado = \"pendiente\";\nswitch (estado)\n{\n    case \"pendiente\":\n        Console.WriteLine(\"Revisar\");\n        break;\n    case \"completada\":\n        Console.WriteLine(\"Archivar\");\n        break;\n    default:\n        Console.WriteLine(\"Estado desconocido\");\n        break;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia el estado por uno desconocido para observar la rama `default`.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Revisar\n",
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
        "archive": "proyectos/control-de-flujo/switch/mostrar-estado.zip",
        "textOutput": "Revisar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/control-de-flujo/while",
    "remember": "Al leer de un flujo, deja que `null` termine el bucle. Una línea inválida se puede saltar sin abandonar las demás.",
    "related": [
      "lenguajes/csharp/fundamentos/entrada-consola"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/iteration-statements#the-while-statement",
    "examples": [
      {
        "id": "csharp/control-de-flujo/while/sumar-hasta-fin",
        "title": "Sumar enteros hasta el fin de la entrada",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nint suma = 0;\nwhile (Console.ReadLine() is string linea)\n{\n    if (int.TryParse(linea, NumberStyles.Integer, CultureInfo.InvariantCulture, out int numero))\n    {\n        suma += numero;\n    }\n}\nConsole.WriteLine(suma);",
        "commands": "printf '%s\\n' '5' '?' '-2' | dotnet run --project Ejemplo.csproj",
        "instructions": "Envía dos números y una línea inválida. La suma incluye el valor negativo y el programa termina cuando se cierra la entrada.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n",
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
        "archive": "proyectos/control-de-flujo/while/sumar-hasta-fin.zip",
        "stdin": "5\n?\n-2\n",
        "textOutput": "3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/control-de-flujo/do-while",
    "remember": "Usa `do while` cuando debas intentar la acción una vez antes de decidir si hace falta otra vuelta.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/iteration-statements#the-do-statement",
    "examples": [
      {
        "id": "csharp/control-de-flujo/do-while/comprobar-una-vez",
        "title": "Ejecutar una comprobación con la condición inicial falsa",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint pendientes = 0;\ndo\n{\n    Console.WriteLine(\"Comprobado\");\n    if (pendientes > 0)\n    {\n        pendientes--;\n    }\n}\nwhile (pendientes > 0);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa cuántas veces se imprime la comprobación con el contador inicial en cero.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Comprobado\n",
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
        "archive": "proyectos/control-de-flujo/do-while/comprobar-una-vez.zip",
        "textOutput": "Comprobado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/control-de-flujo/for",
    "remember": "Con `i < límite` se puede contar desde cero hasta la posición anterior al límite.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/iteration-statements#the-for-statement",
    "examples": [
      {
        "id": "csharp/control-de-flujo/for/enumerar-turnos",
        "title": "Contar tres turnos desde cero",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nfor (int i = 0; i < 3; i++)\n{\n    Console.WriteLine(i);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Identifica la primera iteración, la actualización y el valor que deja falsa la condición.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n1\n2\n",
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
        "archive": "proyectos/control-de-flujo/for/enumerar-turnos.zip",
        "textOutput": "0\n1\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/control-de-flujo/foreach",
    "remember": "Elige `foreach` si necesitas cada elemento. Usa un índice cuando la posición forme parte del cálculo.",
    "related": [
      "lenguajes/csharp/arrays-y-tuplas/recorrido"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/iteration-statements#the-foreach-statement",
    "examples": [
      {
        "id": "csharp/control-de-flujo/foreach/recorrer-letras",
        "title": "Recorrer las unidades de una palabra",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring nombre = \"Ana\";\nforeach (char letra in nombre)\n{\n    Console.WriteLine(letra);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el orden de la palabra con el orden en que se imprimen sus letras.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "A\nn\na\n",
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
        "archive": "proyectos/control-de-flujo/foreach/recorrer-letras.zip",
        "textOutput": "A\nn\na\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/control-de-flujo/break-continue",
    "remember": "Usa `continue` para saltar un dato y `break` cuando ya no debas examinar más datos.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/jump-statements",
    "examples": [
      {
        "id": "csharp/control-de-flujo/break-continue/omitir-y-detener",
        "title": "Omitir una posición y detener el recorrido en otra",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nfor (int i = 0; i < 6; i++)\n{\n    if (i == 1) continue;\n    if (i == 4) break;\n    Console.WriteLine(i);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Determina por qué primero falta un número y luego desaparecen todos los siguientes.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n2\n3\n",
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
        "archive": "proyectos/control-de-flujo/break-continue/omitir-y-detener.zip",
        "textOutput": "0\n2\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/control-de-flujo/transferencia",
    "remember": "Una salida temprana puede resolver un caso inválido. Para una decisión ordinaria, un `if` o un `switch` suele dejar más claro el recorrido.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/jump-statements",
    "examples": [
      {
        "id": "csharp/control-de-flujo/transferencia/comparar-transferencias",
        "title": "Retornar de inmediato o continuar desde una etiqueta",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Revisar(-1));\nConsole.WriteLine(Revisar(2));\n\nstatic string Revisar(int cantidad)\n{\n    if (cantidad < 0) return \"Inválida\";\n    if (cantidad == 2) goto Completa;\n    return \"Pendiente\";\n\nCompleta:\n    return \"Completa\";\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Sigue las dos llamadas y localiza en qué momento vuelve el control al código principal.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inválida\nCompleta\n",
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
        "archive": "proyectos/control-de-flujo/transferencia/comparar-transferencias.zip",
        "textOutput": "Inválida\nCompleta\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
