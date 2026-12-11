// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/operadores/definicion",
    "remember": "Identifica los operandos y su tipo antes de leer el resultado de una expresión.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/",
    "examples": [
      {
        "id": "csharp/operadores/definicion/evaluar-expresion",
        "title": "Evaluar una expresión con dos operandos",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint unidades = 3;\nint precio = 5;\nConsole.WriteLine(unidades * precio);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Identifica el operador en la expresión y comprueba el total.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "15\n",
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
        "archive": "proyectos/operadores/definicion/evaluar-expresion.zip",
        "textOutput": "15\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/aritmeticos",
    "remember": "El signo unario `-` cambia el signo de un valor. Con dos operandos, `-` calcula una diferencia.",
    "related": [
      "lenguajes/csharp/operadores/division-y-resto"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/arithmetic-operators",
    "examples": [
      {
        "id": "csharp/operadores/aritmeticos/calcular-subtotal",
        "title": "Calcular un subtotal con un ajuste",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint subtotal = 3 * 5;\nint total = subtotal + 2 - 4;\nConsole.WriteLine(total);\nConsole.WriteLine(-total);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el total ajustado con el cambio de signo de ese mismo valor.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "13\n-13\n",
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
        "archive": "proyectos/operadores/aritmeticos/calcular-subtotal.zip",
        "textOutput": "13\n-13\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/division-y-resto",
    "remember": "Convierte uno de los operandos antes de dividir si necesitas la parte fraccionaria.",
    "related": [
      "lenguajes/csharp/tipos-y-variables/conversiones"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/arithmetic-operators#division-operator-",
    "examples": [
      {
        "id": "csharp/operadores/division-y-resto/comparar-cocientes",
        "title": "Comparar cociente entero, resto y división real",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nConsole.WriteLine(5 / 2);\nConsole.WriteLine(5 % 2);\nConsole.WriteLine(-5 / 2);\nConsole.WriteLine(-5 % 2);\nConsole.WriteLine(((double)5 / 2).ToString(CultureInfo.InvariantCulture));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el resultado para un dividendo positivo y uno negativo. Observa qué cambia al convertir antes de dividir.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n1\n-2\n-1\n2.5\n",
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
        "archive": "proyectos/operadores/division-y-resto/comparar-cocientes.zip",
        "textOutput": "2\n1\n-2\n-1\n2.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/asignacion",
    "remember": "`saldo += ingreso` suma el ingreso al saldo actual y guarda el total.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/assignment-operator",
    "examples": [
      {
        "id": "csharp/operadores/asignacion/actualizar-saldo",
        "title": "Actualizar un saldo con asignaciones compuestas",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint saldo = 8;\nsaldo += 4;\nConsole.WriteLine(saldo);\nsaldo /= 2;\nConsole.WriteLine(saldo);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Sigue el valor de `saldo` después de sumar y de dividir.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12\n6\n",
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
        "archive": "proyectos/operadores/asignacion/actualizar-saldo.zip",
        "textOutput": "12\n6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/incremento",
    "remember": "En `n++` y `++n` cambia la misma variable. La diferencia está en el valor de la expresión.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/arithmetic-operators#increment-operator-",
    "examples": [
      {
        "id": "csharp/operadores/incremento/comparar-prefijo-y-posfijo",
        "title": "Comparar el valor de prefijo y posfijo",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint numero = 4;\nConsole.WriteLine(numero++);\nConsole.WriteLine(++numero);\nConsole.WriteLine(numero--);\nConsole.WriteLine(numero);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Anota el valor leído y el valor almacenado en cada línea.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n6\n6\n5\n",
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
        "archive": "proyectos/operadores/incremento/comparar-prefijo-y-posfijo.zip",
        "textOutput": "4\n6\n6\n5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/comparacion",
    "remember": "`==` compara. `=` asigna. Las cadenas comparan su contenido con `==`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/equality-operators",
    "examples": [
      {
        "id": "csharp/operadores/comparacion/comparar-intentos",
        "title": "Aplicar tres comparaciones a un contador",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint intento = 7;\nConsole.WriteLine(intento < 8);\nConsole.WriteLine(intento == 8);\nConsole.WriteLine(intento != 8);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Prueba el contador en el límite para distinguir menor de igual.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\nFalse\nTrue\n",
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
        "archive": "proyectos/operadores/comparacion/comparar-intentos.zip",
        "textOutput": "True\nFalse\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/logicos",
    "remember": "Pon la validación a la izquierda cuando protege la operación de la derecha. Con operandos booleanos, `&` y `|` evalúan ambos lados.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/boolean-logical-operators",
    "examples": [
      {
        "id": "csharp/operadores/logicos/proteger-division",
        "title": "Evitar una división por cero con cortocircuito",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint divisor = 0;\nbool permitido = divisor != 0 && 12 / divisor > 1;\nbool omitido = divisor == 0 || 12 / divisor > 1;\nConsole.WriteLine(permitido);\nConsole.WriteLine(omitido);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Con divisor cero, predice el resultado de cada expresión y si alcanza la división.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "False\nTrue\n",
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
        "archive": "proyectos/operadores/logicos/proteger-division.zip",
        "textOutput": "False\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/bits",
    "remember": "Activa un indicador con OR. Comprueba si está presente con una máscara AND.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/bitwise-and-shift-operators",
    "examples": [
      {
        "id": "csharp/operadores/bits/probar-mascara",
        "title": "Activar y comprobar bits con una máscara",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint permisos = 0b0010 | 0b1000;\nConsole.WriteLine(permisos);\nConsole.WriteLine((permisos & 0b0010) != 0);\nConsole.WriteLine(1 << 4);\nConsole.WriteLine(permisos >> 1);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Combina dos indicadores y luego consulta uno. Compara ambos desplazamientos.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10\nTrue\n16\n5\n",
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
        "archive": "proyectos/operadores/bits/probar-mascara.zip",
        "textOutput": "10\nTrue\n16\n5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/condicional",
    "remember": "Solo se evalúa la rama elegida. Usa una condición legible para que el resultado se entienda de un vistazo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/conditional-operator",
    "examples": [
      {
        "id": "csharp/operadores/condicional/elegir-estado",
        "title": "Elegir un mensaje según el inventario",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint cantidad = 0;\nstring estado = cantidad > 0 ? \"disponible\" : \"agotado\";\nConsole.WriteLine(estado);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia la cantidad a un valor positivo para recorrer la otra rama.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "agotado\n",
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
        "archive": "proyectos/operadores/condicional/elegir-estado.zip",
        "textOutput": "agotado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/operadores-null",
    "remember": "Se pueden encadenar `?.` y `??` para obtener un valor útil aunque falte el objeto.",
    "related": [
      "lenguajes/csharp/tipos-y-variables/nullable-referencia"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/null-coalescing-operator",
    "examples": [
      {
        "id": "csharp/operadores/operadores-null/completar-valor-ausente",
        "title": "Leer y completar una cadena que puede ser nula",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring? titulo = null;\nConsole.WriteLine(titulo?.Length ?? 0);\ntitulo ??= \"C#\";\nConsole.WriteLine(titulo.Length);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa la longitud antes y después de asignar el título de respaldo.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n2\n",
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
        "archive": "proyectos/operadores/operadores-null/completar-valor-ausente.zip",
        "textOutput": "0\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/precedencia",
    "remember": "Usa paréntesis cuando quieras cambiar el agrupamiento o hacerlo evidente. La multiplicación tiene mayor precedencia que la suma.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/#operator-precedence",
    "examples": [
      {
        "id": "csharp/operadores/precedencia/agrupar-operaciones",
        "title": "Comparar tres agrupamientos de operaciones",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(2 + 3 * 4);\nConsole.WriteLine((2 + 3) * 4);\nConsole.WriteLine(12 / 3 / 2);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Calcula a mano los resultados y compara las expresiones con y sin paréntesis.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14\n20\n2\n",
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
        "archive": "proyectos/operadores/precedencia/agrupar-operaciones.zip",
        "textOutput": "14\n20\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/overflow",
    "remember": "Usa un operando variable para observar el comportamiento en ejecución. El desbordamiento de una expresión constante comprobada se detecta al compilar.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/checked-and-unchecked",
    "examples": [
      {
        "id": "csharp/operadores/overflow/observar-desbordamiento",
        "title": "Comparar el desbordamiento comprobado con el truncado",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nint maximo = int.MaxValue;\ntry\n{\n    Console.WriteLine(checked(maximo + 1));\n}\ncatch (OverflowException)\n{\n    Console.WriteLine(nameof(OverflowException));\n}\nConsole.WriteLine(unchecked(maximo + 1).ToString(CultureInfo.InvariantCulture));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara la excepción en `checked` con el valor obtenido en `unchecked`.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "OverflowException\n-2147483648\n",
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
        "archive": "proyectos/operadores/overflow/observar-desbordamiento.zip",
        "textOutput": "OverflowException\n-2147483648\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/operadores/operadores-tipo",
    "remember": "Después de `as` comprueba el resultado antes de acceder a sus miembros.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/type-testing-and-cast",
    "examples": [
      {
        "id": "csharp/operadores/operadores-tipo/comprobar-y-convertir-tipo",
        "title": "Distinguir una coincidencia de una conversión fallida",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nobject dato = \"lote\";\nif (dato is string texto)\n{\n    Console.WriteLine(texto.Length);\n}\nConsole.WriteLine((dato as Uri) is null);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Lee el texto mediante el patrón y comprueba qué pasa al intentar obtener una URI.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\nTrue\n",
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
        "archive": "proyectos/operadores/operadores-tipo/comprobar-y-convertir-tipo.zip",
        "textOutput": "4\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
