// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/cadenas/definicion",
    "remember": "Los métodos que transforman el texto devuelven otra cadena. Guarda ese resultado si vas a usarlo.",
    "related": [
      "lenguajes/csharp/tipos-y-variables/string"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/reference-types#the-string-type",
    "examples": [
      {
        "id": "csharp/cadenas/definicion/conservar-texto",
        "title": "Conservar el texto original al concatenar",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring titulo = \"Revisar\";\nstring mensaje = \"Tarea: \" + titulo;\nConsole.WriteLine(titulo);\nConsole.WriteLine(mensaje);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Identifica el valor de cada variable después de añadir un prefijo.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Revisar\nTarea: Revisar\n",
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
        "archive": "proyectos/cadenas/definicion/conservar-texto.zip",
        "textOutput": "Revisar\nTarea: Revisar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/literales",
    "remember": "Escribe `\\\\` para obtener una barra inversa y `\\\"` para obtener una comilla doble dentro de un literal ordinario.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/tokens/verbatim",
    "examples": [
      {
        "id": "csharp/cadenas/literales/escribir-escapes",
        "title": "Escribir una barra inversa, una comilla y un tabulador",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring ruta = \"datos\\\\ventas\";\nstring linea = \"\\\"Ana\\\"\\t24\";\nConsole.WriteLine(ruta);\nConsole.WriteLine(linea);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara lo escrito en el código con los caracteres que aparecen en consola.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "datos\\ventas\n\"Ana\"\t24\n",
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
        "archive": "proyectos/cadenas/literales/escribir-escapes.zip",
        "textOutput": "datos\\ventas\n\"Ana\"\t24\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/literales-multilinea",
    "remember": "Las comillas del delimitador raw deben ser más numerosas que cualquier secuencia de comillas del contenido. La sangría del cierre determina la que se quita de cada línea.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/tokens/raw-string",
    "examples": [
      {
        "id": "csharp/cadenas/literales-multilinea/escribir-raw",
        "title": "Escribir una ruta y un párrafo con comillas",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring ruta = @\"C:\\datos\\ventas\";\nstring mensaje = \"\"\"\n    Línea 1\n    Línea \"2\"\n    \"\"\";\nConsole.WriteLine(ruta);\nConsole.WriteLine(mensaje);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el literal verbatim de una línea con el raw de dos líneas.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "11.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "C:\\datos\\ventas\nLínea 1\nLínea \"2\"\n",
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
        "archive": "proyectos/cadenas/literales-multilinea/escribir-raw.zip",
        "textOutput": "C:\\datos\\ventas\nLínea 1\nLínea \"2\"\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/interpolacion",
    "remember": "Una especificación como `F2` controla el número de decimales. Fija la cultura cuando la salida se va a comparar o intercambiar.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/tutorials/string-interpolation",
    "examples": [
      {
        "id": "csharp/cadenas/interpolacion/interpolar-total",
        "title": "Interpolar un total con dos decimales",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring producto = \"Cable\";\nint unidades = 3;\ndecimal precio = 2.5m;\nConsole.WriteLine(FormattableString.Invariant($\"{producto}: {unidades * precio:F2}\"));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia el número de unidades y conserva el formato de dos decimales.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cable: 7.50\n",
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
        "archive": "proyectos/cadenas/interpolacion/interpolar-total.zip",
        "textOutput": "Cable: 7.50\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/longitud-e-indices",
    "remember": "Antes de usar un índice, verifica que sea menor que `Length` y que no sea negativo.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/api/system.string.length?view=net-10.0",
    "examples": [
      {
        "id": "csharp/cadenas/longitud-e-indices/consultar-extremos",
        "title": "Leer los extremos y comprobar el caso vacío",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring palabra = \"Luz\";\nConsole.WriteLine(palabra.Length);\nConsole.WriteLine(palabra[0]);\nConsole.WriteLine(palabra[palabra.Length - 1]);\nConsole.WriteLine(string.Empty.Length);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Consulta las unidades de una palabra y compara con una cadena vacía.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\nL\nz\n0\n",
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
        "archive": "proyectos/cadenas/longitud-e-indices/consultar-extremos.zip",
        "textOutput": "3\nL\nz\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/substring",
    "remember": "Un intervalo vacío produce una cadena vacía. Usa posiciones que estén dentro de los límites del texto.",
    "related": [
      "lenguajes/csharp/arrays-y-tuplas/index-range"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/tutorials/ranges-indexes",
    "examples": [
      {
        "id": "csharp/cadenas/substring/extraer-segmentos",
        "title": "Extraer un prefijo, un sufijo y un segmento vacío",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring codigo = \"DOC-24\";\nConsole.WriteLine(codigo.Substring(0, 3));\nConsole.WriteLine(codigo[4..]);\nConsole.WriteLine(codigo[0..0] == string.Empty);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el resultado de `Substring` con la sintaxis de rango.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "DOC\n24\nTrue\n",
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
        "archive": "proyectos/cadenas/substring/extraer-segmentos.zip",
        "textOutput": "DOC\n24\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/buscar",
    "remember": "Indica `StringComparison.Ordinal` en códigos y tokens cuya coincidencia debe ser exacta.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/base-types/best-practices-strings",
    "examples": [
      {
        "id": "csharp/cadenas/buscar/consultar-partes",
        "title": "Comprobar un nombre al inicio, dentro y al final",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring archivo = \"DOC-24.txt\";\nConsole.WriteLine(archivo.Contains(\"24\", StringComparison.Ordinal));\nConsole.WriteLine(archivo.StartsWith(\"doc\", StringComparison.Ordinal));\nConsole.WriteLine(archivo.EndsWith(\".txt\", StringComparison.Ordinal));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Distingue los tres lugares de búsqueda y observa el efecto de las mayúsculas.",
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
        "archive": "proyectos/cadenas/buscar/consultar-partes.zip",
        "textOutput": "True\nFalse\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/index-of",
    "remember": "Cero es una posición válida. Verifica `>= 0` antes de usar el resultado como índice.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.string.indexof",
    "examples": [
      {
        "id": "csharp/cadenas/index-of/localizar-coincidencia",
        "title": "Distinguir la primera posición de una coincidencia ausente",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring codigo = \"DOC-24\";\nConsole.WriteLine(codigo.IndexOf(\"DOC\", StringComparison.Ordinal));\nConsole.WriteLine(codigo.IndexOf(\"-\", StringComparison.Ordinal));\nConsole.WriteLine(codigo.IndexOf(\"ZZ\", StringComparison.Ordinal));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Busca un prefijo, un separador y un texto que no aparece.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n3\n-1\n",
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
        "archive": "proyectos/cadenas/index-of/localizar-coincidencia.zip",
        "textOutput": "0\n3\n-1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/replace",
    "remember": "Guarda el resultado. La variable original sigue apuntando a la cadena anterior.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/api/system.string.replace?view=net-10.0",
    "examples": [
      {
        "id": "csharp/cadenas/replace/sustituir-separador",
        "title": "Reemplazar separadores sin modificar el original",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring codigo = \"lote-07-azul\";\nstring ruta = codigo.Replace('-', '/');\nConsole.WriteLine(codigo);\nConsole.WriteLine(ruta);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa cómo se cambian los dos guiones a la vez.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "lote-07-azul\nlote/07/azul\n",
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
        "archive": "proyectos/cadenas/replace/sustituir-separador.zip",
        "textOutput": "lote-07-azul\nlote/07/azul\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/split-y-join",
    "remember": "Combina `TrimEntries` y `RemoveEmptyEntries` si los campos vacíos y los espacios de borde no forman parte del dato.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/api/system.stringsplitoptions?view=net-10.0",
    "examples": [
      {
        "id": "csharp/cadenas/split-y-join/recomponer-lista",
        "title": "Separar y volver a unir nombres",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring lista = \" Ana, , Luis ,Eva,\";\nstring[] nombres = lista.Split(',', StringSplitOptions.TrimEntries | StringSplitOptions.RemoveEmptyEntries);\nConsole.WriteLine(nombres.Length);\nConsole.WriteLine(string.Join(\" / \", nombres));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba el número de nombres que queda después de limpiar los vacíos.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\nAna / Luis / Eva\n",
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
        "archive": "proyectos/cadenas/split-y-join/recomponer-lista.zip",
        "textOutput": "3\nAna / Luis / Eva\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/trim",
    "remember": "Después de recortar, una cadena compuesta solo por espacios puede quedar vacía.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/api/system.string.trim?view=net-10.0",
    "examples": [
      {
        "id": "csharp/cadenas/trim/limpiar-extremos",
        "title": "Recortar espacios exteriores y conservar el interior",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring nombre = \"  Ana María  \";\nConsole.WriteLine($\"[{nombre.Trim()}]\");\nConsole.WriteLine(\"   \".Trim().Length);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Usa los corchetes para ver qué espacios siguen presentes.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[Ana María]\n0\n",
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
        "archive": "proyectos/cadenas/trim/limpiar-extremos.zip",
        "textOutput": "[Ana María]\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/comparacion",
    "remember": "Para identificadores y formatos técnicos elige una comparación ordinal explícita. Para ordenación lingüística, elige la cultura apropiada.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/base-types/best-practices-strings",
    "examples": [
      {
        "id": "csharp/cadenas/comparacion/comparar-criterios",
        "title": "Comparar por unidades de texto o por reglas culturales",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(string.Compare(\"a\", \"B\", StringComparison.Ordinal) > 0);\nConsole.WriteLine(string.Compare(\"a\", \"B\", StringComparison.InvariantCulture) < 0);\nConsole.WriteLine(string.Equals(\"DOC\", \"doc\", StringComparison.OrdinalIgnoreCase));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el orden de una minúscula y una mayúscula con los dos criterios.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\nTrue\nTrue\n",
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
        "archive": "proyectos/cadenas/comparacion/comparar-criterios.zip",
        "textOutput": "True\nTrue\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/formato",
    "remember": "`F2` muestra dos lugares decimales. `D4` da al entero un mínimo de cuatro dígitos.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/base-types/standard-numeric-format-strings",
    "examples": [
      {
        "id": "csharp/cadenas/formato/formatear-valores",
        "title": "Dar formato reproducible a un importe y un número de lote",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\ndecimal importe = 1250.5m;\nConsole.WriteLine(importe.ToString(\"F2\", CultureInfo.InvariantCulture));\nConsole.WriteLine(23.ToString(\"D4\", CultureInfo.InvariantCulture));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el formato de punto fijo con el formato entero que añade ceros a la izquierda.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1250.50\n0023\n",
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
        "archive": "proyectos/cadenas/formato/formatear-valores.zip",
        "textOutput": "1250.50\n0023\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/cadenas/string-builder",
    "remember": "Úsalo cuando vayas a hacer muchas modificaciones o a añadir fragmentos de forma repetida.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/base-types/stringbuilder",
    "examples": [
      {
        "id": "csharp/cadenas/string-builder/acumular-fragmentos",
        "title": "Construir un rótulo en varios pasos",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Text;\n\nvar texto = new StringBuilder(\"Lote \");\ntexto.Append(24);\ntexto.Append(\" disponible\");\nConsole.WriteLine(texto.ToString());",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Añade un fragmento y vuelve a obtener el texto completo.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Lote 24 disponible\n",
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
        "archive": "proyectos/cadenas/string-builder/acumular-fragmentos.zip",
        "textOutput": "Lote 24 disponible\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
