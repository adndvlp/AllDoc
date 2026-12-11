// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/delegados-y-eventos/definicion",
    "remember": "Puedes cambiar la operación asociada sin cambiar cómo la invocas.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview",
    "examples": [
      {
        "id": "csharp/delegados-y-eventos/definicion/elegir-operacion",
        "title": "Cambiar la operación guardada",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nFunc<int, int> operar = n => n * 2;\nConsole.WriteLine(operar(3));\noperar = n => n * n;\nConsole.WriteLine(operar(3));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambiar la operación guardada.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\n9\n",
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
        "archive": "proyectos/delegados-y-eventos/definicion/elegir-operacion.zip",
        "textOutput": "6\n9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/delegados-y-eventos/delegate",
    "remember": "La firma fija cuántos argumentos recibe la operación y qué devuelve.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview",
    "examples": [
      {
        "id": "csharp/delegados-y-eventos/delegate/declarar-un-delegado",
        "title": "Asignar un método a un delegado propio",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nCalculo combinar = Sumar;\nConsole.WriteLine(combinar(6, 3));\ncombinar = Restar;\nConsole.WriteLine(combinar(6, 3));\n\nstatic int Sumar(int a, int b) => a + b;\nstatic int Restar(int a, int b) => a - b;\n\ndelegate int Calculo(int izquierda, int derecha);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Asignar un método a un delegado propio.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n3\n",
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
        "archive": "proyectos/delegados-y-eventos/delegate/declarar-un-delegado.zip",
        "textOutput": "9\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/delegados-y-eventos/action-func",
    "remember": "Separa la operación que calcula de la que usa o muestra su resultado.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview",
    "examples": [
      {
        "id": "csharp/delegados-y-eventos/action-func/separar-calculo-y-salida",
        "title": "Calcular e imprimir con firmas distintas",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nFunc<int, int> triplicar = n => n * 3;\nAction<int> mostrar = n => Console.WriteLine($\"Resultado: {n}\");\nmostrar(triplicar(4));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Calcular e imprimir con firmas distintas.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Resultado: 12\n",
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
        "archive": "proyectos/delegados-y-eventos/action-func/separar-calculo-y-salida.zip",
        "textOutput": "Resultado: 12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/delegados-y-eventos/predicate",
    "remember": "Una colección sin coincidencias produce una selección vacía.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview",
    "examples": [
      {
        "id": "csharp/delegados-y-eventos/predicate/elegir-pares",
        "title": "Pasar un criterio al mismo método dos veces",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nPredicate<int> esPar = n => n % 2 == 0;\nConsole.WriteLine(string.Join(\",\", Array.FindAll(new[] { 1, 2, 3, 4 }, esPar)));\nConsole.WriteLine(Array.FindAll(new[] { 1, 3, 5 }, esPar).Length);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Pasar un criterio al mismo método dos veces.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2,4\n0\n",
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
        "archive": "proyectos/delegados-y-eventos/predicate/elegir-pares.zip",
        "textOutput": "2,4\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/delegados-y-eventos/lambda",
    "remember": "En una lambda de bloque que devuelve un valor, la salida se indica con `return`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview",
    "examples": [
      {
        "id": "csharp/delegados-y-eventos/lambda/componer-lambdas",
        "title": "Usar una lambda de expresión y otra de bloque",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nFunc<int, int> sumarUno = n => n + 1;\nFunc<int, int> duplicar = n =>\n{\n    int resultado = n * 2;\n    return resultado;\n};\nConsole.WriteLine(sumarUno(5));\nConsole.WriteLine(duplicar(5));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Usar una lambda de expresión y otra de bloque.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\n10\n",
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
        "archive": "proyectos/delegados-y-eventos/lambda/componer-lambdas.zip",
        "textOutput": "6\n10\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/delegados-y-eventos/closures",
    "remember": "Guarda una copia en otra variable si la llamada debe conservar el valor de partida.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview",
    "examples": [
      {
        "id": "csharp/delegados-y-eventos/closures/observar-captura-cambiante",
        "title": "Comparar captura y valor guardado",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint umbral = 4;\nint fijo = umbral;\nFunc<int, bool> actual = n => n >= umbral;\nFunc<int, bool> inicial = n => n >= fijo;\n\nConsole.WriteLine(actual(5));\numbral = 6;\nConsole.WriteLine(actual(5));\nConsole.WriteLine(inicial(5));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comparar captura y valor guardado.",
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
        "archive": "proyectos/delegados-y-eventos/closures/observar-captura-cambiante.zip",
        "textOutput": "True\nFalse\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/delegados-y-eventos/event",
    "remember": "Conserva el mismo delegado para retirar una suscripción con `-=`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview",
    "examples": [
      {
        "id": "csharp/delegados-y-eventos/event/suscribir-y-quitar",
        "title": "Dejar de recibir notificaciones",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar contador = new Contador();\nint avisos = 0;\nAction escuchar = () => avisos++;\ncontador.Cambio += escuchar;\ncontador.Avisar();\ncontador.Cambio -= escuchar;\ncontador.Avisar();\nConsole.WriteLine($\"Avisos: {avisos}\");\n\nsealed class Contador\n{\n    public event Action? Cambio;\n    public void Avisar() => Cambio?.Invoke();\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Dejar de recibir notificaciones.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Avisos: 1\n",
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
        "archive": "proyectos/delegados-y-eventos/event/suscribir-y-quitar.zip",
        "textOutput": "Avisos: 1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/delegados-y-eventos/event-handler",
    "remember": "El emisor identifica el origen. Los argumentos describen lo que ocurrió.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.eventhandler-1",
    "examples": [
      {
        "id": "csharp/delegados-y-eventos/event-handler/recibir-datos-del-aviso",
        "title": "Comprobar el emisor y el valor publicados",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar canal = new Canal();\ncanal.Recibido += (emisor, dato) =>\n{\n    Console.WriteLine($\"Emisor correcto: {ReferenceEquals(emisor, canal)}\");\n    Console.WriteLine($\"Cantidad: {dato.Cantidad}\");\n};\ncanal.Publicar(4);\n\nsealed class Dato(int cantidad) : EventArgs\n{\n    public int Cantidad { get; } = cantidad;\n}\n\nsealed class Canal\n{\n    public event EventHandler<Dato>? Recibido;\n    public void Publicar(int cantidad) => Recibido?.Invoke(this, new Dato(cantidad));\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprobar el emisor y el valor publicados.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "12.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Emisor correcto: True\nCantidad: 4\n",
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
        "archive": "proyectos/delegados-y-eventos/event-handler/recibir-datos-del-aviso.zip",
        "textOutput": "Emisor correcto: True\nCantidad: 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/delegados-y-eventos/extension-methods",
    "remember": "El compilador resuelve la extensión al compilar. El método solo usa los miembros accesibles del receptor.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/extension-methods",
    "examples": [
      {
        "id": "csharp/delegados-y-eventos/extension-methods/llamar-un-metodo-de-extension",
        "title": "Comparar las dos formas de llamar a una extensión",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(\" doc \".Normalizar());\nConsole.WriteLine(TextoExtensions.Normalizar(\" doc \"));\n\nstatic class TextoExtensions\n{\n    public static string Normalizar(this string texto) => texto.Trim().ToUpperInvariant();\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comparar las dos formas de llamar a una extensión.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "DOC\nDOC\n",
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
        "archive": "proyectos/delegados-y-eventos/extension-methods/llamar-un-metodo-de-extension.zip",
        "textOutput": "DOC\nDOC\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/delegados-y-eventos/extension-blocks",
    "remember": "Declara el bloque en una clase estática no anidada. La propiedad se resuelve al compilar.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/extension-methods",
    "examples": [
      {
        "id": "csharp/delegados-y-eventos/extension-blocks/agregar-propiedad-de-extension",
        "title": "Leer una propiedad de extensión con dos receptores",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(\" DOC \".LongitudUtil);\nConsole.WriteLine(\"\".LongitudUtil);\n\nstatic class TextoExtensions\n{\n    extension(string texto)\n    {\n        public int LongitudUtil => texto.Trim().Length;\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Leer una propiedad de extensión con dos receptores.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "14.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n0\n",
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
        "archive": "proyectos/delegados-y-eventos/extension-blocks/agregar-propiedad-de-extension.zip",
        "textOutput": "3\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
