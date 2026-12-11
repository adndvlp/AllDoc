// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/tipos-y-variables/definicion",
    "remember": "`var` deja que el compilador deduzca el tipo de la variable a partir del valor inicial.",
    "related": [
      "lenguajes/csharp/tipos-y-variables/nullable-referencia"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/definicion/sumar-enteros",
        "title": "Declarar y sumar dos enteros",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\ninternal static class Program\n{\n    static void Main()\n    {\n        int unidades = 7;\n        var unidadesNuevas = 5;\n        Console.WriteLine(unidades + unidadesNuevas);\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia `unidades` para comprobar cómo se usa su valor al calcular el total.",
        "requirements": "SDK .NET indicado en global.json. El proyecto fija C# 14 y solo usa la biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "3.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "12\n",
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
        "archive": "proyectos/tipos-y-variables/definicion/sumar-enteros.zip",
        "textOutput": "12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/nullable-referencia",
    "remember": "`?.` accede al miembro solo si hay un objeto. `??` proporciona un valor cuando el resultado es nulo.",
    "note": "Las anotaciones informan al compilador. Si el programa intenta leer `Length` en una referencia nula, se produce `NullReferenceException`.",
    "related": [
      "lenguajes/csharp/tipos-y-variables/definicion"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/nullable-warnings#possible-dereference-of-null",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/nullable-referencia/valor-alternativo",
        "title": "Proporcionar una longitud alternativa",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\ninternal static class Program\n{\n    static void Main()\n    {\n        string? nombre = null;\n        Console.WriteLine(nombre?.Length ?? 0);\n        nombre = \"Ana\";\n        Console.WriteLine(nombre?.Length ?? 0);\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa la longitud de `nombre` cuando vale `null` y cuando contiene `\"Ana\"`.",
        "requirements": "SDK .NET indicado en global.json. El proyecto fija C# 14 y activa el análisis de nulabilidad.",
        "profile": "csharp",
        "minimumLanguageVersion": "8.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n3\n",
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
        "archive": "proyectos/tipos-y-variables/nullable-referencia/valor-alternativo.zip",
        "textOutput": "0\n3\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "csharp/tipos-y-variables/nullable-referencia/advertencia-cs8602",
        "title": "Reconocer la advertencia CS8602",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\ninternal static class Program\n{\n    static void Main()\n    {\n        string? nombre = null;\n\n        Console.WriteLine(nombre.Length);\n    }\n}",
        "commands": "dotnet build Ejemplo.csproj",
        "instructions": "Compila para localizar `CS8602` en `nombre.Length`. Sustituye la expresión por `nombre?.Length ?? 0` y recompila para comprobar que desaparece la advertencia.",
        "requirements": "SDK .NET indicado en global.json. El ejemplo solo requiere compilar con el análisis de nulabilidad habilitado.",
        "profile": "csharp",
        "minimumLanguageVersion": "8.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "id": "CS8602",
          "severity": "advertencia",
          "line": 9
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
        "archive": "proyectos/tipos-y-variables/nullable-referencia/advertencia-cs8602.zip",
        "textOutput": "CS8602",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  }
];
