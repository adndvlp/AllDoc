// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/excepciones-y-recursos/definicion",
    "remember": "Captura donde puedas recuperar la operación o informar del fallo con contexto.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/exception-handling-statements",
    "examples": [
      {
        "id": "csharp/excepciones-y-recursos/definicion/propagar-hasta-el-controlador",
        "title": "Capturar un fallo en el llamador",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\ntry { Procesar(); }\ncatch (InvalidOperationException) { Console.WriteLine(\"Operación inválida\"); }\nConsole.WriteLine(\"Continúa\");\n\nstatic void Procesar() => throw new InvalidOperationException(\"Sin elementos\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Capturar un fallo en el llamador.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Operación inválida\nContinúa\n",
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
        "archive": "proyectos/excepciones-y-recursos/definicion/propagar-hasta-el-controlador.zip",
        "textOutput": "Operación inválida\nContinúa\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/excepciones-y-recursos/try-catch",
    "remember": "Mantén pequeño el bloque protegido y define la respuesta al tipo de error que capturas.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/exception-handling-statements",
    "examples": [
      {
        "id": "csharp/excepciones-y-recursos/try-catch/capturar-formato",
        "title": "Manejar un formato inválido",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nforeach (string texto in new[] { \"4\", \"?\" })\n{\n    try { Console.WriteLine(int.Parse(texto, CultureInfo.InvariantCulture)); }\n    catch (FormatException) { Console.WriteLine(\"Formato inválido\"); }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Manejar un formato inválido.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\nFormato inválido\n",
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
        "archive": "proyectos/excepciones-y-recursos/try-catch/capturar-formato.zip",
        "textOutput": "4\nFormato inválido\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/excepciones-y-recursos/catch-filtros",
    "remember": "Cuando el filtro falla, se prueba el siguiente controlador compatible.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/exception-handling-statements",
    "examples": [
      {
        "id": "csharp/excepciones-y-recursos/catch-filtros/distinguir-argumentos",
        "title": "Elegir un controlador por el parámetro afectado",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nforeach (string nombre in new[] { \"titulo\", \"id\" })\n{\n    try { throw new ArgumentException(\"Valor requerido\", nombre); }\n    catch (ArgumentException error) when (error.ParamName == \"titulo\") { Console.WriteLine(\"Título ausente\"); }\n    catch (ArgumentException) { Console.WriteLine(\"Otro argumento\"); }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Elegir un controlador por el parámetro afectado.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Título ausente\nOtro argumento\n",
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
        "archive": "proyectos/excepciones-y-recursos/catch-filtros/distinguir-argumentos.zip",
        "textOutput": "Título ausente\nOtro argumento\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/excepciones-y-recursos/finally",
    "remember": "Usa el bloque para limpiar el estado adquirido por la operación.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/exception-handling-statements",
    "examples": [
      {
        "id": "csharp/excepciones-y-recursos/finally/limpiar-antes-de-retornar",
        "title": "Limpiar al retornar de un método",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Procesar());\n\nstatic int Procesar()\n{\n    try\n    {\n        Console.WriteLine(\"Trabajo\");\n        return 7;\n    }\n    finally { Console.WriteLine(\"Limpieza\"); }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Limpiar al retornar de un método.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Trabajo\nLimpieza\n7\n",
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
        "archive": "proyectos/excepciones-y-recursos/finally/limpiar-antes-de-retornar.zip",
        "textOutput": "Trabajo\nLimpieza\n7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/excepciones-y-recursos/throw",
    "remember": "Relanza cuando el controlador pueda registrar contexto y el llamador deba resolver el fallo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/exception-handling-statements",
    "examples": [
      {
        "id": "csharp/excepciones-y-recursos/throw/relanzar-al-llamador",
        "title": "Registrar y relanzar la excepción",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar original = new InvalidOperationException(\"Sin datos\");\ntry\n{\n    try { throw original; }\n    catch (InvalidOperationException)\n    {\n        Console.WriteLine(\"Registrada\");\n        throw;\n    }\n}\ncatch (InvalidOperationException recibida)\n{\n    Console.WriteLine($\"Misma excepción: {ReferenceEquals(original, recibida)}\");\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Registrar y relanzar la excepción.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Registrada\nMisma excepción: True\n",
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
        "archive": "proyectos/excepciones-y-recursos/throw/relanzar-al-llamador.zip",
        "textOutput": "Registrada\nMisma excepción: True\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/excepciones-y-recursos/excepciones-propias",
    "remember": "Una propiedad puede transportar el ID afectado para que el llamador lo consulte directamente.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/exceptions/how-to-create-user-defined-exceptions",
    "examples": [
      {
        "id": "csharp/excepciones-y-recursos/excepciones-propias/identificar-tarea-invalida",
        "title": "Capturar un error con el ID afectado",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\ntry { Registrar(7, \" \"); }\ncatch (TituloInvalidoException error) { Console.WriteLine($\"Tarea inválida: {error.TareaId}\"); }\n\nstatic void Registrar(int id, string titulo)\n{\n    if (string.IsNullOrWhiteSpace(titulo)) throw new TituloInvalidoException(id);\n}\n\nsealed class TituloInvalidoException : Exception\n{\n    public int TareaId { get; }\n    public TituloInvalidoException(int id) : base(\"El título es obligatorio\") => TareaId = id;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Capturar un error con el ID afectado.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Tarea inválida: 7\n",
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
        "archive": "proyectos/excepciones-y-recursos/excepciones-propias/identificar-tarea-invalida.zip",
        "textOutput": "Tarea inválida: 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/excepciones-y-recursos/using-dispose",
    "remember": "Reduce el ámbito del recurso para liberarlo al terminar de usarlo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/using",
    "examples": [
      {
        "id": "csharp/excepciones-y-recursos/using-dispose/liberar-ante-un-fallo",
        "title": "Comprobar el cierre durante una excepción",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\ntry\n{\n    using var recurso = new Recurso();\n    Console.WriteLine(\"En uso\");\n    throw new InvalidOperationException();\n}\ncatch (InvalidOperationException) { Console.WriteLine(\"Capturada\"); }\n\nsealed class Recurso : IDisposable\n{\n    public void Dispose() => Console.WriteLine(\"Liberado\");\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprobar el cierre durante una excepción.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "En uso\nLiberado\nCapturada\n",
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
        "archive": "proyectos/excepciones-y-recursos/using-dispose/liberar-ante-un-fallo.zip",
        "textOutput": "En uso\nLiberado\nCapturada\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/excepciones-y-recursos/await-using",
    "remember": "Es adecuado para recursos cuya limpieza hace trabajo asíncrono.",
    "related": [
      "lenguajes/csharp/excepciones-y-recursos/using-dispose"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/garbage-collection/implementing-disposeasync",
    "examples": [
      {
        "id": "csharp/excepciones-y-recursos/await-using/liberar-recurso-asincrono",
        "title": "Esperar la liberación del recurso",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading.Tasks;\n\nawait using (var recurso = new Recurso())\n{\n    Console.WriteLine(\"En uso\");\n}\nConsole.WriteLine(\"Fuera\");\n\nsealed class Recurso : IAsyncDisposable\n{\n    public async ValueTask DisposeAsync()\n    {\n        await Task.Yield();\n        Console.WriteLine(\"Liberado\");\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Esperar la liberación del recurso.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "En uso\nLiberado\nFuera\n",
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
        "archive": "proyectos/excepciones-y-recursos/await-using/liberar-recurso-asincrono.zip",
        "textOutput": "En uso\nLiberado\nFuera\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/excepciones-y-recursos/validacion",
    "remember": "Comprueba el indicador booleano antes de usar el valor de salida. Aplica por separado las restricciones de negocio.",
    "related": [
      "lenguajes/csharp/asincronia-y-concurrencia/cancelacion"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.int32.tryparse",
    "examples": [
      {
        "id": "csharp/excepciones-y-recursos/validacion/validar-cantidad-positiva",
        "title": "Distinguir un dato inválido de una cantidad positiva",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nforeach (string texto in new[] { \"\", \"-1\", \"4\" })\n{\n    if (int.TryParse(texto, NumberStyles.Integer, CultureInfo.InvariantCulture, out int cantidad) && cantidad > 0)\n        Console.WriteLine($\"Cantidad: {cantidad}\");\n    else\n        Console.WriteLine(\"Inválida\");\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Distinguir un dato inválido de una cantidad positiva.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Inválida\nInválida\nCantidad: 4\n",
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
        "archive": "proyectos/excepciones-y-recursos/validacion/validar-cantidad-positiva.zip",
        "textOutput": "Inválida\nInválida\nCantidad: 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
