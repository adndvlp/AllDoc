// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/biblioteca-estandar/definicion",
    "remember": "Consulta los requisitos de cada API. Algunas necesitan funciones del sistema operativo o de la red.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/class-library-overview",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/definicion/usar-tipos-de-biblioteca",
        "title": "Combinar TimeSpan y Uri",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(TimeSpan.FromMinutes(45).TotalMinutes);\nConsole.WriteLine(new Uri(\"https://ejemplo.test/tareas\").Scheme);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Combinar TimeSpan y Uri.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "45\nhttps\n",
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
        "archive": "proyectos/biblioteca-estandar/definicion/usar-tipos-de-biblioteca.zip",
        "textOutput": "45\nhttps\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/math",
    "remember": "Expresa la regla de redondeo que necesita tu dominio y usa `decimal` cuando corresponda.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.math.round",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/math/comparar-reglas-de-redondeo",
        "title": "Comparar dos reglas en un empate",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine($\"Par: {Math.Round(2.5m, MidpointRounding.ToEven)}\");\nConsole.WriteLine($\"Lejos de cero: {Math.Round(2.5m, MidpointRounding.AwayFromZero)}\");\nConsole.WriteLine($\"Absoluto: {Math.Abs(-4)}\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comparar dos reglas en un empate.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Par: 2\nLejos de cero: 3\nAbsoluto: 4\n",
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
        "archive": "proyectos/biblioteca-estandar/math/comparar-reglas-de-redondeo.zip",
        "textOutput": "Par: 2\nLejos de cero: 3\nAbsoluto: 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/fecha-hora",
    "remember": "Necesitas una zona horaria para aplicar las reglas locales de una región.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/datetime/choosing-between-datetime",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/fecha-hora/comparar-instantes",
        "title": "Comparar dos representaciones del mismo instante",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nvar utc = new DateTime(2026, 1, 15, 12, 0, 0, DateTimeKind.Utc);\nvar local = new DateTimeOffset(2026, 1, 15, 6, 0, 0, TimeSpan.FromHours(-6));\nConsole.WriteLine(utc.Kind);\nConsole.WriteLine(local.ToUniversalTime().ToString(\"HH:mm\", CultureInfo.InvariantCulture));\nConsole.WriteLine(new DateTimeOffset(utc) == local);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comparar dos representaciones del mismo instante.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Utc\n12:00\nTrue\n",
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
        "archive": "proyectos/biblioteca-estandar/fecha-hora/comparar-instantes.zip",
        "textOutput": "Utc\n12:00\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/tiempo",
    "remember": "Si la zona se determina en otro lugar, modela la fecha y la hora de una cita por separado.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/datetime/how-to-use-dateonly-timeonly",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/tiempo/mover-una-cita",
        "title": "Desplazar la fecha y la hora",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nvar fecha = new DateOnly(2026, 1, 15);\nvar hora = new TimeOnly(8, 30);\nvar bloque = TimeSpan.FromMinutes(45);\nConsole.WriteLine(fecha.AddDays(1).ToString(\"yyyy-MM-dd\", CultureInfo.InvariantCulture));\nConsole.WriteLine(hora.Add(bloque).ToString(\"HH:mm\", CultureInfo.InvariantCulture));\nConsole.WriteLine(bloque.TotalMinutes);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Desplazar la fecha y la hora.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2026-01-16\n09:15\n45\n",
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
        "archive": "proyectos/biblioteca-estandar/tiempo/mover-una-cita.zip",
        "textOutput": "2026-01-16\n09:15\n45\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/guid",
    "remember": "Usa `TryParse` para entradas externas. `Guid.Empty` contiene todos los bits en cero.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.guid",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/guid/validar-identificador-guid",
        "title": "Leer un identificador válido y rechazar uno incompleto",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Guid.TryParse(\"00112233-4455-6677-8899-aabbccddeeff\", out Guid id));\nConsole.WriteLine(id.ToString(\"N\"));\nConsole.WriteLine(Guid.TryParse(\"00112233\", out _));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Leer un identificador válido y rechazar uno incompleto.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\n00112233445566778899aabbccddeeff\nFalse\n",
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
        "archive": "proyectos/biblioteca-estandar/guid/validar-identificador-guid.zip",
        "textOutput": "True\n00112233445566778899aabbccddeeff\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/random",
    "remember": "Usa una semilla en pruebas y un generador criptográfico para decisiones de seguridad.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.random",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/random/repetir-una-secuencia",
        "title": "Comprobar igualdad y límites de rango",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq;\n\nvar primero = new Random(24);\nvar segundo = new Random(24);\nint[] a = Enumerable.Range(0, 4).Select(_ => primero.Next(1, 7)).ToArray();\nint[] b = Enumerable.Range(0, 4).Select(_ => segundo.Next(1, 7)).ToArray();\nConsole.WriteLine($\"Iguales: {a.SequenceEqual(b)}\");\nConsole.WriteLine($\"En rango: {a.All(n => n is >= 1 and < 7)}\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprobar igualdad y límites de rango.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Iguales: True\nEn rango: True\n",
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
        "archive": "proyectos/biblioteca-estandar/random/repetir-una-secuencia.zip",
        "textOutput": "Iguales: True\nEn rango: True\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/cultura",
    "remember": "Elige la cultura de entrada y un formato acordado para intercambiar el valor.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.globalization.cultureinfo",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/cultura/convertir-entre-culturas",
        "title": "Leer una coma decimal y producir un formato estable",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nvar cultura = CultureInfo.GetCultureInfo(\"es-ES\");\nbool ok = decimal.TryParse(\"1,5\", NumberStyles.AllowDecimalPoint, cultura, out decimal numero);\nConsole.WriteLine($\"Válido: {ok}\");\nConsole.WriteLine(\"Invariante: \" + numero.ToString(CultureInfo.InvariantCulture));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Leer una coma decimal y producir un formato estable.",
        "requirements": "SDK .NET indicado en global.json y datos de globalización para es-ES.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Válido: True\nInvariante: 1.5\n",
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
        "archive": "proyectos/biblioteca-estandar/cultura/convertir-entre-culturas.zip",
        "textOutput": "Válido: True\nInvariante: 1.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/json",
    "remember": "Tras deserializar, aplica las restricciones de tu aplicación al objeto obtenido.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/serialization/system-text-json/overview",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/json/serializar-y-leer-una-tarea",
        "title": "Recuperar un dato tipado y detectar JSON incompleto",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Text.Json;\n\nvar opciones = new JsonSerializerOptions(JsonSerializerDefaults.Web);\nstring json = JsonSerializer.Serialize(new Tarea(\"Leer\"), opciones);\nusing var documento = JsonDocument.Parse(json);\nConsole.WriteLine(\"Nombre en JSON: \" + (documento.RootElement.TryGetProperty(\"titulo\", out _) ? \"titulo\" : \"ausente\"));\nConsole.WriteLine($\"Recuperada: {JsonSerializer.Deserialize<Tarea>(json, opciones)?.Titulo}\");\ntry { _ = JsonSerializer.Deserialize<Tarea>(\"{\", opciones); }\ncatch (JsonException) { Console.WriteLine(\"JSON inválido\"); }\n\nsealed record Tarea(string Titulo);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Recuperar un dato tipado y detectar JSON incompleto.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Nombre en JSON: titulo\nRecuperada: Leer\nJSON inválido\n",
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
        "archive": "proyectos/biblioteca-estandar/json/serializar-y-leer-una-tarea.zip",
        "textOutput": "Nombre en JSON: titulo\nRecuperada: Leer\nJSON inválido\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/regex",
    "remember": "Ancla el patrón para validar el texto completo y fija un límite de tiempo al recibir texto externo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/base-types/best-practices-regex",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/regex/validar-codigo-de-tarea",
        "title": "Validar un código completo",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Text.RegularExpressions;\n\nvar patron = new Regex(@\"\\A[A-Z]{3}[0-9]{2}\\z\", RegexOptions.CultureInvariant, TimeSpan.FromSeconds(1));\nforeach (string codigo in new[] { \"DOC24\", \"doc24\", \"DOC24a\" })\n    Console.WriteLine(patron.IsMatch(codigo));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Validar un código completo.",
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
        "archive": "proyectos/biblioteca-estandar/regex/validar-codigo-de-tarea.zip",
        "textOutput": "True\nFalse\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/archivos",
    "remember": "Trabaja en un directorio temporal propio y limpia lo creado al finalizar.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/io/",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/archivos/escribir-en-directorio-temporal",
        "title": "Escribir y leer un archivo temporal",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.IO;\n\nDirectoryInfo carpeta = Directory.CreateTempSubdirectory(\"alldoc-\");\nstring archivo = Path.Combine(carpeta.FullName, \"tarea.txt\");\ntry\n{\n    File.WriteAllText(archivo, \"Leer\");\n    Console.WriteLine(Path.GetFileName(archivo));\n    Console.WriteLine(File.ReadAllText(archivo));\n}\nfinally { carpeta.Delete(recursive: true); }\nConsole.WriteLine($\"Limpiado: {!File.Exists(archivo)}\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Escribir y leer un archivo temporal.",
        "requirements": "SDK .NET indicado en global.json y acceso de escritura al directorio temporal.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "tarea.txt\nLeer\nLimpiado: True\n",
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
        "archive": "proyectos/biblioteca-estandar/archivos/escribir-en-directorio-temporal.zip",
        "textOutput": "tarea.txt\nLeer\nLimpiado: True\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/streams",
    "remember": "Después de escribir, vuelve al inicio para leer los bytes con la codificación elegida.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.io.memorystream",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/streams/leer-bytes-desde-memoria",
        "title": "Escribir bytes y volver al inicio",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.IO;\nusing System.Text;\n\nusing var memoria = new MemoryStream();\nbyte[] datos = Encoding.UTF8.GetBytes(\"sí\");\nmemoria.Write(datos);\nConsole.WriteLine($\"Bytes: {memoria.Length}\");\nmemoria.Position = 0;\nusing var lector = new StreamReader(memoria, Encoding.UTF8);\nConsole.WriteLine(lector.ReadToEnd());",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Escribir bytes y volver al inicio.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Bytes: 3\nsí\n",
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
        "archive": "proyectos/biblioteca-estandar/streams/leer-bytes-desde-memoria.zip",
        "textOutput": "Bytes: 3\nsí\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/biblioteca-estandar/http-client",
    "remember": "El ejercicio usa un manejador en memoria sin un servicio externo. En aplicaciones, administra la vida del cliente para reutilizar conexiones.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/fundamentals/networking/http/httpclient-guidelines",
    "examples": [
      {
        "id": "csharp/biblioteca-estandar/http-client/leer-respuesta-controlada",
        "title": "Interpretar una respuesta HTTP controlada",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Net;\nusing System.Net.Http;\nusing System.Threading;\nusing System.Threading.Tasks;\n\nusing var cliente = new HttpClient(new RespuestaEnMemoria());\nusing var respuesta = await cliente.GetAsync(\"https://ejemplo.test/tareas/1\");\nConsole.WriteLine((int)respuesta.StatusCode);\nConsole.WriteLine(await respuesta.Content.ReadAsStringAsync());\n\nsealed class RespuestaEnMemoria : HttpMessageHandler\n{\n    protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage solicitud, CancellationToken token)\n    {\n        token.ThrowIfCancellationRequested();\n        Console.WriteLine(solicitud.Method);\n        return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)\n        {\n            Content = new StringContent(\"Leer\")\n        });\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Interpretar una respuesta HTTP controlada.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "GET\n200\nLeer\n",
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
        "archive": "proyectos/biblioteca-estandar/http-client/leer-respuesta-controlada.zip",
        "textOutput": "GET\n200\nLeer\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
