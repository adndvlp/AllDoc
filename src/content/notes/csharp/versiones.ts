// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/versiones/definicion",
    "remember": "La base de los ejercicios usa C# 14 y .NET 10 LTS. Los ejemplos marcados como C# 15 usan el SDK .NET 11.0.101 y proyectos independientes.",
    "related": [
      "lenguajes/csharp/proyectos-y-paquetes/sdk",
      "lenguajes/csharp/versiones/compatibilidad"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-versioning",
    "examples": [
      {
        "id": "csharp/versiones/definicion/leer-destino-base",
        "title": "Leer el destino del proyecto base",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(AppContext.TargetFrameworkName);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el TFM de Ejemplo.csproj con el nombre que devuelve el runtime para el ensamblado.",
        "requirements": "SDK .NET 10.0.405 fijado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": ".NETCoreApp,Version=v10.0\n",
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
        "archive": "proyectos/versiones/definicion/leer-destino-base.zip",
        "textOutput": ".NETCoreApp,Version=v10.0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/versiones/compatibilidad",
    "remember": "Fija el SDK en global.json y comprueba las API del TFM. `#error version` imprime qué versión de C# ha seleccionado realmente el compilador.",
    "related": [
      "lenguajes/csharp/versiones/definicion",
      "lenguajes/csharp/proyectos-y-paquetes/versionado"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/configure-language-version",
    "examples": [
      {
        "id": "csharp/versiones/compatibilidad/consultar-version-compilador",
        "title": "Consultar la versión que seleccionó el compilador",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "#error version\nSystem.Console.WriteLine(\"Versión comprobada\");",
        "commands": "dotnet --version\ndotnet build Ejemplo.csproj",
        "instructions": "Compila el proyecto y revisa el diagnóstico intencional `CS8304`. El mensaje incluye la versión del compilador y el modo C# 14.0.",
        "requirements": "SDK .NET 10.0.405 fijado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "id": "CS8304",
          "severity": "error",
          "line": 1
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
        "archive": "proyectos/versiones/compatibilidad/consultar-version-compilador.zip",
        "textOutput": "CS8304",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/versiones/collection-arguments",
    "remember": "Los argumentos de `with` configuran la colección y los elementos siguientes aportan sus valores. En C# 14 puedes pasar el comparador al constructor de HashSet y usar un inicializador.",
    "related": [
      "lenguajes/csharp/colecciones/hashset",
      "lenguajes/csharp/versiones/compatibilidad"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/proposals/csharp-15.0/collection-expression-arguments",
    "examples": [
      {
        "id": "csharp/versiones/collection-arguments/crear-conjunto-con-comparador",
        "title": "Crear un conjunto con un comparador explícito",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nHashSet<string> codigos = [with(StringComparer.OrdinalIgnoreCase), \"QRO\", \"qro\", \"MEX\"];\nConsole.WriteLine(codigos.Count);\nConsole.WriteLine(codigos.Contains(\"mex\"));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Usa un comparador ordinal que ignore mayúsculas. Comprueba cuántos códigos distintos quedan y consulta un código escrito en otra combinación.",
        "requirements": "SDK .NET 11.0.101 fijado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "15.0",
        "languageVersion": "15.0",
        "targetFramework": "net11.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\nTrue\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net11.0</TargetFramework>\n    <LangVersion>15.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"11.0.101\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/versiones/collection-arguments/crear-conjunto-con-comparador.zip",
        "textOutput": "2\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/versiones/union-types",
    "remember": "Un `switch` puede reconocer el tipo contenido en la unión. Si el contenido puede ser nulo, incluye ese caso. C# 14 rechaza la declaración `union` y permite modelar la alternativa con records y una jerarquía convencional.",
    "related": [
      "lenguajes/csharp/versiones/closed-hierarchies",
      "lenguajes/csharp/tipos-definidos/record-struct"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/union",
    "examples": [
      {
        "id": "csharp/versiones/union-types/representar-lectura",
        "title": "Representar una lectura o un error",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Mostrar(new Medicion(24)));\nConsole.WriteLine(Mostrar(new ErrorLectura(\"Sin señal\")));\n\nstatic string Mostrar(Resultado resultado) => resultado switch\n{\n    Medicion(var valor) => $\"Lectura {valor}\",\n    ErrorLectura(var motivo) => $\"Error {motivo}\"\n};\n\npublic readonly record struct Medicion(int Valor);\npublic sealed record class ErrorLectura(string Motivo);\npublic union Resultado(Medicion, ErrorLectura);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Convierte cada resultado a la misma unión. Usa patrones para extraer el valor de una medición o el motivo del error.",
        "requirements": "SDK .NET 11.0.101 fijado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "15.0",
        "languageVersion": "15.0",
        "targetFramework": "net11.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Lectura 24\nError Sin señal\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net11.0</TargetFramework>\n    <LangVersion>15.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"11.0.101\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/versiones/union-types/representar-lectura.zip",
        "textOutput": "Lectura 24\nError Sin señal\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/versiones/closed-hierarchies",
    "remember": "Un switch que cubre todos los descendientes directos puede ser exhaustivo. La restricción es directa. Si un descendiente queda abierto, puede admitir otras subclases.",
    "related": [
      "lenguajes/csharp/versiones/union-types",
      "lenguajes/csharp/herencia-e-interfaces/herencia"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/patterns#closed-hierarchy-patterns",
    "examples": [
      {
        "id": "csharp/versiones/closed-hierarchies/describir-estados-cerrados",
        "title": "Cubrir los estados de una clase cerrada",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Mostrar(new Pendiente(7)));\nConsole.WriteLine(Mostrar(new Enviado(7)));\n\nstatic string Mostrar(Pedido pedido) => pedido switch\n{\n    Pendiente(var id) => $\"Pendiente {id}\",\n    Enviado(var id) => $\"Enviado {id}\"\n};\n\npublic closed record class Pedido;\npublic sealed record class Pendiente(int Id) : Pedido;\npublic sealed record class Enviado(int Id) : Pedido;",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Ejecuta las dos ramas. Agrega otro descendiente directo y recompila para comprobar qué ocurre si el switch queda incompleto.",
        "requirements": "SDK .NET 11.0.101 fijado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "15.0",
        "languageVersion": "15.0",
        "targetFramework": "net11.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Pendiente 7\nEnviado 7\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net11.0</TargetFramework>\n    <LangVersion>15.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"11.0.101\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/versiones/closed-hierarchies/describir-estados-cerrados.zip",
        "textOutput": "Pendiente 7\nEnviado 7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/versiones/extension-indexers",
    "remember": "Se llama al indexador con `receptor[indice]`. Un método de extensión o un indexador en el tipo original son opciones en C# 14.",
    "related": [
      "lenguajes/csharp/clases-y-objetos/indexadores",
      "lenguajes/csharp/delegados-y-eventos/extension-blocks"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/proposals/csharp-15.0/extension-indexers",
    "examples": [
      {
        "id": "csharp/versiones/extension-indexers/indexar-agenda",
        "title": "Indexar una agenda desde un bloque de extensión",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar agenda = new Agenda([\"Leer\", \"Probar\", \"Anotar\"]);\nConsole.WriteLine(agenda[1]);\n\npublic sealed record Agenda(string[] Entradas);\n\npublic static class ExtensionesAgenda\n{\n    extension(Agenda agenda)\n    {\n        public string this[int indice] => agenda.Entradas[indice];\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Accede al índice 1 por medio de la extensión. El bloque delega la lectura al arreglo de entradas de la agenda.",
        "requirements": "SDK .NET 11.0.101 fijado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "15.0",
        "languageVersion": "15.0",
        "targetFramework": "net11.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Probar\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net11.0</TargetFramework>\n    <LangVersion>15.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"11.0.101\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/versiones/extension-indexers/indexar-agenda.zip",
        "textOutput": "Probar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/versiones/labeled-control",
    "remember": "Coloca la etiqueta directamente en la estructura de control. En C# 14, un método auxiliar con retorno anticipado permite trasladar parte de este control fuera del bucle.",
    "related": [
      "lenguajes/csharp/control-de-flujo/break-continue",
      "lenguajes/csharp/versiones/compatibilidad"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/proposals/csharp-15.0/labeled-break-continue",
    "examples": [
      {
        "id": "csharp/versiones/labeled-control/saltar-lotes",
        "title": "Saltar o terminar un lote desde el bucle interior",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[][] lotes = [[2, -1, 9], [3, 4], [5, 0, 7], [11]];\nint total = 0;\n\nrecorrido: foreach (int[] lote in lotes)\n{\n    foreach (int valor in lote)\n    {\n        if (valor < 0) continue recorrido;\n        if (valor == 0) break recorrido;\n        total += valor;\n    }\n}\n\nConsole.WriteLine(total);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Salta al lote siguiente al encontrar un negativo y termina el recorrido completo al leer cero. Suma los valores que ya se procesaron.",
        "requirements": "SDK .NET 11.0.101 fijado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "15.0",
        "languageVersion": "15.0",
        "targetFramework": "net11.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "14\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net11.0</TargetFramework>\n    <LangVersion>15.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"11.0.101\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/versiones/labeled-control/saltar-lotes.zip",
        "textOutput": "14\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/versiones/static-interface-members",
    "remember": "El ejemplo coloca un método estático concreto en una biblioteca netstandard2.0 y lo invoca desde .NET 11. Los miembros static abstract y static virtual siguen sujetos a sus propios requisitos de runtime.",
    "related": [
      "lenguajes/csharp/herencia-e-interfaces/interface",
      "lenguajes/csharp/versiones/compatibilidad"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/interface#static-interface-members-and-runtime-support",
    "examples": [
      {
        "filename": "Medidas/IMedicion.cs",
        "language": "csharp",
        "code": "namespace Laboratorio.Medidas;\n\npublic interface IMedicion\n{\n    public static int AMilimetros(int centimetros) => centimetros * 10;\n}",
        "id": "csharp/versiones/static-interface-members/consumir-metodo-estatico-compatibilidad",
        "title": "Consumir un método estático de una biblioteca netstandard2.0",
        "instructions": "Compila y ejecuta App. Después compila solo Medidas con C# 14 y conserva netstandard2.0 para aislar el cambio de compatibilidad.",
        "requirements": "SDK .NET 11.0.101 fijado en global.json. La primera restauración descarga las referencias fijadas de .NET Standard 2.0.",
        "commands": "dotnet restore App/App.csproj\ndotnet run --project App/App.csproj --no-restore\ndotnet build Medidas/Medidas.csproj --no-restore -t:Rebuild -p:LangVersion=14.0",
        "profile": "csharp",
        "external": true,
        "minimumLanguageVersion": "15.0",
        "targetFramework": "net11.0",
        "projectArchive": "proyectos/interfaces-estaticas.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "App imprime `240`. Al compilar con C# 14 y destino netstandard2.0, el SDK 11.0.101 emite `CS9327` y el 10.0.405 emite `CS8652`."
        },
        "textOutput": "App imprime `240`. Al compilar con C# 14 y destino netstandard2.0, el SDK 11.0.101 emite `CS9327` y el 10.0.405 emite `CS8652`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
