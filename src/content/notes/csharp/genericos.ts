// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/genericos/definicion",
    "remember": "`T` representa un tipo. La llamada o la declaración del objeto indica qué tipo concreto se usa.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/generics",
    "examples": [
      {
        "id": "csharp/genericos/definicion/devolver-dos-tipos",
        "title": "Reutilizar un método con un entero y un texto",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Identidad(24));\nConsole.WriteLine(Identidad(\"DOC\"));\n\nstatic T Identidad<T>(T valor) => valor;",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa el resultado cuando cada llamada proporciona un tipo distinto.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "24\nDOC\n",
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
        "archive": "proyectos/genericos/definicion/devolver-dos-tipos.zip",
        "textOutput": "24\nDOC\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/genericos/tipos-genericos",
    "remember": "`Caja<int>` y `Caja<string>` son construcciones distintas de `Caja<T>`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/generics/generic-classes",
    "examples": [
      {
        "id": "csharp/genericos/tipos-genericos/crear-cajas-tipadas",
        "title": "Crear dos instancias de un tipo genérico",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar numero = new Caja<int>(7);\nvar texto = new Caja<string>(\"Lote\");\nConsole.WriteLine(numero.Valor);\nConsole.WriteLine(texto.Valor);\n\nsealed class Caja<T>\n{\n    public Caja(T valor) => Valor = valor;\n    public T Valor { get; }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara los tipos guardados en una caja de enteros y en una caja de texto.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\nLote\n",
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
        "archive": "proyectos/genericos/tipos-genericos/crear-cajas-tipadas.zip",
        "textOutput": "7\nLote\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/genericos/metodos-genericos",
    "remember": "Si los argumentos no permiten inferir el tipo requerido, puedes indicarlo explícitamente con corchetes angulares.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/generics/generic-methods",
    "examples": [
      {
        "id": "csharp/genericos/metodos-genericos/intercambiar-valores",
        "title": "Intercambiar dos valores con un método genérico",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint izquierda = 3;\nint derecha = 7;\nIntercambiar(ref izquierda, ref derecha);\nConsole.WriteLine($\"{izquierda},{derecha}\");\n\nstring primero = \"Ana\";\nstring segundo = \"Luis\";\nIntercambiar<string>(ref primero, ref segundo);\nConsole.WriteLine($\"{primero},{segundo}\");\n\nstatic void Intercambiar<T>(ref T a, ref T b)\n{\n    (a, b) = (b, a);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Usa una llamada con inferencia y otra que indique el tipo explícitamente.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7,3\nLuis,Ana\n",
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
        "archive": "proyectos/genericos/metodos-genericos/intercambiar-valores.zip",
        "textOutput": "7,3\nLuis,Ana\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/genericos/restricciones",
    "remember": "`where T : class, new()` exige un tipo de referencia con constructor público sin parámetros.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/generics/constraints-on-type-parameters",
    "examples": [
      {
        "id": "csharp/genericos/restricciones/construir-tipo-restringido",
        "title": "Crear una instancia a partir de un tipo restringido",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Crear<Etiqueta>().Nombre);\n\nstatic T Crear<T>() where T : class, new() => new T();\n\nsealed class Etiqueta\n{\n    public string Nombre => \"DOC\";\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Identifica qué restricción permite usar `new T()` en el método.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "DOC\n",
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
        "archive": "proyectos/genericos/restricciones/construir-tipo-restringido.zip",
        "textOutput": "DOC\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "csharp/genericos/restricciones/rechazar-tipo-valor",
        "title": "Rechazar int cuando se requiere un tipo de referencia",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Crear<int>());\nstatic T Crear<T>() where T : class, new() => new T();",
        "commands": "dotnet build Ejemplo.csproj",
        "instructions": "Compila para observar que int no satisface la restricción class. Usa una clase con constructor público sin parámetros, como en la receta anterior.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "id": "CS0452",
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
        "archive": "proyectos/genericos/restricciones/rechazar-tipo-valor.zip",
        "textOutput": "CS0452",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/genericos/varianza",
    "remember": "La varianza depende del contrato genérico y se aplica a tipos de referencia. `List<T>` sigue siendo invariante.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/concepts/covariance-contravariance/",
    "examples": [
      {
        "id": "csharp/genericos/varianza/usar-productor-y-comparador",
        "title": "Adaptar un productor y un comparador mediante varianza",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nIEnumerable<string> nombres = new[] { \"Ana\", \"Luis\" };\nIEnumerable<object> objetos = nombres;\nforeach (object nombre in objetos) Console.WriteLine(nombre);\n\nIComparer<object> general = Comparer<object>.Create((a, b) =>\n    StringComparer.Ordinal.Compare(a?.ToString(), b?.ToString()));\nIComparer<string> porTexto = general;\nConsole.WriteLine(porTexto.Compare(\"Ana\", \"Luis\") < 0);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa el cambio de tipo en la secuencia productora y en el comparador consumidor.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ana\nLuis\nTrue\n",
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
        "archive": "proyectos/genericos/varianza/usar-productor-y-comparador.zip",
        "textOutput": "Ana\nLuis\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/genericos/matematica-generica",
    "remember": "Restringe T a la interfaz de la operación que quieres usar.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/generics/math",
    "examples": [
      {
        "id": "csharp/genericos/matematica-generica/sumar-tipos-numericos",
        "title": "Sumar enteros y decimales con el mismo método",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\nusing System.Numerics;\n\nConsole.WriteLine(Sumar(2, 3));\nConsole.WriteLine(Sumar(1.2m, 2.3m).ToString(\"F1\", CultureInfo.InvariantCulture));\n\nstatic T Sumar<T>(T izquierda, T derecha) where T : IAdditionOperators<T, T, T>\n    => izquierda + derecha;",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba cómo la restricción permite sumar dos valores de cada tipo.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "11.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\n3.5\n",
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
        "archive": "proyectos/genericos/matematica-generica/sumar-tipos-numericos.zip",
        "textOutput": "5\n3.5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
