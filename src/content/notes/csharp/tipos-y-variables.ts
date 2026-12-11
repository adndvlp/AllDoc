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
    "id": "lenguajes/csharp/tipos-y-variables/variables",
    "remember": "Una variable local debe tener un valor asignado en todos los caminos que llegan a su lectura.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/declarations",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/variables/asignar-valores",
        "title": "Declarar y actualizar una variable",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint total;\ntotal = 4;\nConsole.WriteLine(total);\ntotal = 9;\nConsole.WriteLine(total);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el primer valor asignado con el valor que se lee después.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n9\n",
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
        "archive": "proyectos/tipos-y-variables/variables/asignar-valores.zip",
        "textOutput": "4\n9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/valor-y-referencia",
    "remember": "Con dos referencias al mismo objeto, un cambio en sus propiedades se observa desde ambas variables.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/valor-y-referencia/comparar-copias",
        "title": "Comparar la copia de un entero con la de una referencia",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint precio = 4;\nint copia = precio;\ncopia += 8;\n\nCuenta original = new Cuenta { Saldo = 4 };\nCuenta alias = original;\nalias.Saldo = copia;\nConsole.WriteLine(precio);\nConsole.WriteLine(original.Saldo);\n\nsealed class Cuenta\n{\n    public int Saldo { get; set; }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Modifica el entero y el objeto a través de las segundas variables y consulta las primeras.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n12\n",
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
        "archive": "proyectos/tipos-y-variables/valor-y-referencia/comparar-copias.zip",
        "textOutput": "4\n12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/enteros",
    "remember": "Amplía un operando antes de calcular si el resultado puede superar el rango de `int`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/integral-numeric-types",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/enteros/ampliar-rango",
        "title": "Sumar más allá del máximo de int",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nbyte maximoByte = byte.MaxValue;\nlong siguiente = (long)int.MaxValue + 1;\nConsole.WriteLine(maximoByte);\nConsole.WriteLine(siguiente);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Convierte el operando a `long` antes de sumar y compara el resultado con `byte.MaxValue`.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "255\n2147483648\n",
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
        "archive": "proyectos/tipos-y-variables/enteros/ampliar-rango.zip",
        "textOutput": "255\n2147483648\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/punto-flotante",
    "remember": "Un literal con parte fraccionaria es `double` por defecto. El sufijo `f` indica `float`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/floating-point-numeric-types",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/punto-flotante/comparar-precision",
        "title": "Comparar la precisión de float y double",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nfloat simple = 16_777_217f;\ndouble doble = 16_777_217d;\nConsole.WriteLine(simple.ToString(\"F0\", CultureInfo.InvariantCulture));\nConsole.WriteLine(doble.ToString(\"F0\", CultureInfo.InvariantCulture));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa qué ocurre al guardar el mismo número en dos tipos con distinta precisión.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "16777216\n16777217\n",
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
        "archive": "proyectos/tipos-y-variables/punto-flotante/comparar-precision.zip",
        "textOutput": "16777216\n16777217\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/decimal",
    "remember": "Usa el sufijo `m` para que un literal decimal tenga tipo `decimal`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/floating-point-numeric-types",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/decimal/sumar-importes",
        "title": "Sumar dos importes decimales",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\ndecimal total = 0.10m + 0.20m;\nConsole.WriteLine(total == 0.30m);\nConsole.WriteLine(total.ToString(\"F2\", CultureInfo.InvariantCulture));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba el valor exacto de la suma y después su formato con dos decimales.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\n0.30\n",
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
        "archive": "proyectos/tipos-y-variables/decimal/sumar-importes.zip",
        "textOutput": "True\n0.30\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/bool",
    "remember": "Una condición necesita un valor booleano. Para saber si un entero es distinto de cero, escribe `cantidad != 0`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/bool",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/bool/guardar-condicion",
        "title": "Guardar una comparación en un booleano",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint cantidad = 3;\nbool hayExistencias = cantidad > 0;\nConsole.WriteLine(hayExistencias);\nConsole.WriteLine(!hayExistencias);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia la cantidad para observar las dos salidas posibles.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\nFalse\n",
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
        "archive": "proyectos/tipos-y-variables/bool/guardar-condicion.zip",
        "textOutput": "True\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/char",
    "remember": "`string.Length` cuenta unidades UTF-16. Un emoji como `😀` ocupa dos.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/char",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/char/contar-unidades",
        "title": "Medir un símbolo Unicode y una letra",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nchar letra = 'A';\nstring simbolo = \"😀\";\nConsole.WriteLine((int)letra);\nConsole.WriteLine(simbolo.Length);\nConsole.WriteLine(char.IsSurrogatePair(simbolo, 0));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el código de la letra con el número de unidades y el par sustituto del emoji.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "65\n2\nTrue\n",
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
        "archive": "proyectos/tipos-y-variables/char/contar-unidades.zip",
        "textOutput": "65\n2\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/string",
    "remember": "Conserva el valor que devuelve el método si quieres usar el texto transformado.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/reference-types#the-string-type",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/string/cambiar-mayusculas",
        "title": "Transformar una cadena sin modificar el original",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring original = \"sol\";\nstring transformada = original.ToUpperInvariant();\nConsole.WriteLine(original);\nConsole.WriteLine(transformada);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara la cadena asignada con la que devuelve `ToUpperInvariant`.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sol\nSOL\n",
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
        "archive": "proyectos/tipos-y-variables/string/cambiar-mayusculas.zip",
        "textOutput": "sol\nSOL\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/object",
    "remember": "Con `is string texto` compruebas el tipo del contenido y tienes acceso a los miembros de `string`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/reference-types#the-object-type",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/object/reconocer-contenido",
        "title": "Reconocer el tipo contenido en object",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nobject dato = \"texto\";\nConsole.WriteLine(dato.GetType().Name);\nif (dato is string palabra)\n{\n    Console.WriteLine(palabra.Length);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Consulta el tipo del objeto y usa su longitud solo cuando contiene texto.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "String\n5\n",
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
        "archive": "proyectos/tipos-y-variables/object/reconocer-contenido.zip",
        "textOutput": "String\n5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/var",
    "remember": "El tipo inferido permanece durante la vida de la variable. Para guardar otro tipo usa otra variable o elige un tipo apropiado.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/declarations#implicitly-typed-local-variables",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/var/inferir-entero",
        "title": "Comprobar el tipo inferido de un literal",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar unidades = 4;\nConsole.WriteLine(unidades.GetType().Name);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia `4` por `4L` y observa el tipo con el que se declara la variable.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Int32\n",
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
        "archive": "proyectos/tipos-y-variables/var/inferir-entero.zip",
        "textOutput": "Int32\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/const-y-readonly",
    "remember": "Si un campo `readonly` guarda una referencia, fija qué objeto se guarda. El objeto puede seguir siendo mutable.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/readonly",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/const-y-readonly/fijar-configuracion",
        "title": "Combinar una constante y un campo readonly",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nAjustes ajustes = new Ajustes(3);\nConsole.WriteLine(Ajustes.Maximo);\nConsole.WriteLine(ajustes.Reintentos);\n\nsealed class Ajustes\n{\n    public const int Maximo = 10;\n    public readonly int Reintentos;\n\n    public Ajustes(int reintentos)\n    {\n        Reintentos = reintentos;\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia el valor que recibe el constructor y observa cómo se conserva en el objeto.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10\n3\n",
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
        "archive": "proyectos/tipos-y-variables/const-y-readonly/fijar-configuracion.zip",
        "textOutput": "10\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/default",
    "remember": "El literal `default` necesita que el contexto indique el tipo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/default",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/default/mostrar-predeterminados",
        "title": "Comparar el valor predeterminado de un entero y una referencia",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint cantidad = default;\nstring? nombre = default;\nConsole.WriteLine(cantidad);\nConsole.WriteLine(nombre is null);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa cómo el destino de la asignación determina ambos valores.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\nTrue\n",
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
        "archive": "proyectos/tipos-y-variables/default/mostrar-predeterminados.zip",
        "textOutput": "0\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/conversiones",
    "remember": "Al convertir un `double` dentro de rango a `int`, se descarta la parte fraccionaria hacia cero.",
    "related": [
      "lenguajes/csharp/fundamentos/errores",
      "lenguajes/csharp/tipos-y-variables/parse-y-tryparse"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/numeric-conversions",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/conversiones/convertir-numeros",
        "title": "Ampliar un entero y truncar un decimal binario",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint asistentes = 42;\nlong registro = asistentes;\ndouble ajuste = -3.75;\nConsole.WriteLine(registro);\nConsole.WriteLine((int)ajuste);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara la asignación a `long` con el cast que convierte un número negativo a `int`.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "42\n-3\n",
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
        "archive": "proyectos/tipos-y-variables/conversiones/convertir-numeros.zip",
        "textOutput": "42\n-3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/parse-y-tryparse",
    "remember": "Cuando lees datos de entrada, comprueba el booleano de `TryParse` antes de usar el entero.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.int32.tryparse",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/parse-y-tryparse/convertir-texto",
        "title": "Validar texto antes de usarlo como entero",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nConsole.WriteLine(int.Parse(\"24\", CultureInfo.InvariantCulture));\nforeach (string texto in new[] { \"24\", \"lote\", \"2147483648\" })\n{\n    bool valido = int.TryParse(texto, NumberStyles.Integer, CultureInfo.InvariantCulture, out int numero);\n    Console.WriteLine(valido ? numero.ToString(CultureInfo.InvariantCulture) : \"inválido\");\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara un texto válido, uno inválido y un valor mayor que `int.MaxValue`.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "24\n24\ninválido\ninválido\n",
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
        "archive": "proyectos/tipos-y-variables/parse-y-tryparse/convertir-texto.zip",
        "textOutput": "24\n24\ninválido\ninválido\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/boxing",
    "remember": "Al extraer un entero almacenado como `object`, usa el tipo con el que se empaquetó. Haz cualquier conversión numérica después.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/types/boxing-and-unboxing",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/boxing/conservar-copia-empaquetada",
        "title": "Separar el entero original de la copia empaquetada",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint valor = 4;\nobject caja = valor;\nvalor = 9;\nint copia = (int)caja;\nConsole.WriteLine(valor);\nConsole.WriteLine(copia);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia la variable original después de asignarla a `object` y extrae la copia.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n4\n",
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
        "archive": "proyectos/tipos-y-variables/boxing/conservar-copia-empaquetada.zip",
        "textOutput": "9\n4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/nullable-valor",
    "remember": "Usa `HasValue` antes de leer `Value`. `GetValueOrDefault` entrega el valor predeterminado cuando falta.",
    "related": [
      "lenguajes/csharp/tipos-y-variables/nullable-referencia"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/nullable-value-types",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/nullable-valor/leer-entero-opcional",
        "title": "Leer un entero opcional sin lanzar una excepción",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint? cantidad = null;\nConsole.WriteLine(cantidad.HasValue);\nConsole.WriteLine(cantidad.GetValueOrDefault());\ncantidad = 5;\nConsole.WriteLine(cantidad.GetValueOrDefault());",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa el valor de respaldo antes de asignar un entero al nullable.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "False\n0\n5\n",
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
        "archive": "proyectos/tipos-y-variables/nullable-valor/leer-entero-opcional.zip",
        "textOutput": "False\n0\n5\n",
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
  },
  {
    "id": "lenguajes/csharp/tipos-y-variables/dynamic",
    "remember": "Una operación incompatible sobre `dynamic` puede fallar al ejecutar. Elige `var` si el compilador puede conocer el tipo.",
    "related": [
      "lenguajes/csharp/tipos-y-variables/var"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/reference-types#the-dynamic-type",
    "examples": [
      {
        "id": "csharp/tipos-y-variables/dynamic/resolver-operaciones",
        "title": "Resolver una suma y un acceso en ejecución",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\ndynamic dato = 7;\nConsole.WriteLine(dato + 2);\ndato = \"C#\";\nConsole.WriteLine(dato.Length);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa cómo cambian las operaciones disponibles al guardar un entero y luego texto.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n2\n",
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
        "archive": "proyectos/tipos-y-variables/dynamic/resolver-operaciones.zip",
        "textOutput": "9\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
