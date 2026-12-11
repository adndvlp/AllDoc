// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/definicion",
    "remember": "Usa una referencia al contrato cuando al resto del código le interese el comportamiento disponible.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/object-oriented/inheritance",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/definicion/obtener-nombre-comun",
        "title": "Usar un contrato desde dos implementaciones",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nIEtiqueta[] etiquetas = { new Personal(), new Equipo() };\nforeach (IEtiqueta etiqueta in etiquetas)\n{\n    Console.WriteLine(etiqueta.Nombre);\n}\n\ninterface IEtiqueta { string Nombre { get; } }\n\nsealed class Personal : IEtiqueta { public string Nombre => \"Personal\"; }\nsealed class Equipo : IEtiqueta { public string Nombre => \"Equipo\"; }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Llama a la misma operación a través de dos referencias del mismo tipo de interfaz.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Personal\nEquipo\n",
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
        "archive": "proyectos/herencia-e-interfaces/definicion/obtener-nombre-comun.zip",
        "textOutput": "Personal\nEquipo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/herencia",
    "remember": "Usa `base` cuando el método derivado deba reutilizar explícitamente el comportamiento heredado.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/base",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/herencia/reusar-metodo-base",
        "title": "Extender un mensaje usando base",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(new EtiquetaConPrefijo().Describir());\n\nclass Etiqueta\n{\n    protected string Nombre() => \"Cable\";\n}\n\nsealed class EtiquetaConPrefijo : Etiqueta\n{\n    public string Describir() => \"Lote: \" + base.Nombre();\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa qué parte del resultado viene de la clase base y cuál agrega la derivada.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Lote: Cable\n",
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
        "archive": "proyectos/herencia-e-interfaces/herencia/reusar-metodo-base.zip",
        "textOutput": "Lote: Cable\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/constructores-base",
    "remember": "Usa `: base(argumentos)` para seleccionar el constructor de la base.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/using-constructors",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/constructores-base/trazar-constructores",
        "title": "Observar el orden de los cuerpos de los constructores",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\n_ = new Tarea(\"Leer\");\n\nclass Entidad\n{\n    protected Entidad(string titulo) => Console.WriteLine(\"Base: \" + titulo);\n}\n\nsealed class Tarea : Entidad\n{\n    public Tarea(string titulo) : base(titulo)\n    {\n        Console.WriteLine(\"Derivada: \" + titulo);\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara la primera línea de salida con la segunda.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Base: Leer\nDerivada: Leer\n",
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
        "archive": "proyectos/herencia-e-interfaces/constructores-base/trazar-constructores.zip",
        "textOutput": "Base: Leer\nDerivada: Leer\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/virtual-override",
    "remember": "Una llamada virtual se resuelve según el objeto real, aunque la variable esté declarada con el tipo base.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/virtual",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/virtual-override/resolver-virtual",
        "title": "Llamar a una implementación derivada desde la referencia base",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nEtiqueta etiqueta = new Personal();\nConsole.WriteLine(etiqueta.Nombre());\n\nclass Etiqueta\n{\n    public virtual string Nombre() => \"General\";\n}\n\nsealed class Personal : Etiqueta\n{\n    public override string Nombre() => \"Personal\";\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Identifica el tipo declarado de la variable y el tipo del objeto creado.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Personal\n",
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
        "archive": "proyectos/herencia-e-interfaces/virtual-override/resolver-virtual.zip",
        "textOutput": "Personal\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/abstract",
    "remember": "La declaración abstracta comparte un contrato y deja el cuerpo a cada implementación concreta.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/abstract",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/abstract/implementar-operacion",
        "title": "Implementar una operación abstracta de cálculo",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nTarifa tarifa = new TarifaFija();\nConsole.WriteLine(tarifa.Total(3));\n\nabstract class Tarifa\n{\n    public abstract int Total(int cantidad);\n}\n\nsealed class TarifaFija : Tarifa\n{\n    public override int Total(int cantidad) => 4 * cantidad;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Localiza el método cuya implementación proporciona la clase derivada.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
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
        "archive": "proyectos/herencia-e-interfaces/abstract/implementar-operacion.zip",
        "textOutput": "12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/sealed",
    "remember": "Sellar una implementación permite usarla a través de su base y mantener su comportamiento virtual final.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/sealed",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/sealed/usar-implementacion-sellada",
        "title": "Llamar a una implementación sellada de una operación",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nEtiqueta etiqueta = new Fija();\nConsole.WriteLine(etiqueta.Nombre());\n\nclass Etiqueta\n{\n    public virtual string Nombre() => \"General\";\n}\n\nsealed class Fija : Etiqueta\n{\n    public override string Nombre() => \"Fija\";\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba qué implementación se selecciona aunque la variable use el tipo base.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Fija\n",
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
        "archive": "proyectos/herencia-e-interfaces/sealed/usar-implementacion-sellada.zip",
        "textOutput": "Fija\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/ocultacion",
    "remember": "Con ocultación, el tipo declarado de la referencia decide qué miembro se usa.",
    "related": [
      "lenguajes/csharp/herencia-e-interfaces/virtual-override"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/new-modifier",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/ocultacion/comparar-ocultacion",
        "title": "Comparar la misma instancia mediante dos referencias",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar derivada = new Detalle();\nEtiqueta baseEtiqueta = derivada;\nConsole.WriteLine(derivada.Nombre());\nConsole.WriteLine(baseEtiqueta.Nombre());\n\nclass Etiqueta\n{\n    public string Nombre() => \"Base\";\n}\n\nsealed class Detalle : Etiqueta\n{\n    public new string Nombre() => \"Derivada\";\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Predice la salida de la variable derivada y la de la variable base.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Derivada\nBase\n",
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
        "archive": "proyectos/herencia-e-interfaces/ocultacion/comparar-ocultacion.zip",
        "textOutput": "Derivada\nBase\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/polimorfismo",
    "remember": "Guarda los objetos bajo el tipo base o la interfaz y deja que cada objeto responda a la llamada.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/object-oriented/polymorphism",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/polimorfismo/describir-fichas",
        "title": "Recorrer implementaciones distintas mediante la base",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nFicha[] fichas = { new Articulo(), new Video() };\nforeach (Ficha ficha in fichas) Console.WriteLine(ficha.Formato());\n\nabstract class Ficha { public abstract string Formato(); }\nsealed class Articulo : Ficha { public override string Formato() => \"Texto\"; }\nsealed class Video : Ficha { public override string Formato() => \"Vídeo\"; }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara la llamada compartida que devuelve un texto distinto para cada objeto.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Texto\nVídeo\n",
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
        "archive": "proyectos/herencia-e-interfaces/polimorfismo/describir-fichas.zip",
        "textOutput": "Texto\nVídeo\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/interface",
    "remember": "Si el código solo usa lo que declara la interfaz, otra implementación puede satisfacer la misma llamada.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/interface",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/interface/intercambiar-etiqueta",
        "title": "Invocar dos implementaciones de la misma interfaz",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nIEtiqueta etiqueta = new Local();\nConsole.WriteLine(etiqueta.Leer());\netiqueta = new Remota();\nConsole.WriteLine(etiqueta.Leer());\n\ninterface IEtiqueta { string Leer(); }\nsealed class Local : IEtiqueta { public string Leer() => \"Local\"; }\nsealed class Remota : IEtiqueta { public string Leer() => \"Importada\"; }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa cómo se intercambia el objeto sin cambiar el tipo de la variable.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Local\nImportada\n",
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
        "archive": "proyectos/herencia-e-interfaces/interface/intercambiar-etiqueta.zip",
        "textOutput": "Local\nImportada\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/implementacion-explicita",
    "remember": "Úsala cuando dos interfaces tengan un miembro del mismo nombre con significados diferentes.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/interfaces/explicit-interface-implementation",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/implementacion-explicita/resolver-dos-contratos",
        "title": "Implementar dos miembros que se llaman igual",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar objeto = new Doble();\nConsole.WriteLine(((ICorta)objeto).Leer());\nConsole.WriteLine(((ILarga)objeto).Leer());\n\ninterface ICorta { string Leer(); }\ninterface ILarga { string Leer(); }\n\nsealed class Doble : ICorta, ILarga\n{\n    string ICorta.Leer() => \"DOC\";\n    string ILarga.Leer() => \"Documento\";\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Llama a Leer mediante ambas interfaces sobre el mismo objeto.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "DOC\nDocumento\n",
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
        "archive": "proyectos/herencia-e-interfaces/implementacion-explicita/resolver-dos-contratos.zip",
        "textOutput": "DOC\nDocumento\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/default-interface",
    "remember": "Accede al cuerpo predeterminado por medio de una referencia de la interfaz.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/advanced-topics/interface-implementation/default-interface-methods-versions",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/default-interface/usar-valor-predeterminado",
        "title": "Invocar el cuerpo predeterminado de una interfaz",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nIEtiqueta etiqueta = new Tarea();\nConsole.WriteLine(etiqueta.Describir());\n\ninterface IEtiqueta\n{\n    string Prefijo { get; }\n    string Describir() => Prefijo + \" local\";\n}\n\nsealed class Tarea : IEtiqueta\n{\n    public string Prefijo => \"Tarea\";\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba el nombre que devuelve el contrato cuando la clase solo implementa su prefijo.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Tarea local\n",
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
        "archive": "proyectos/herencia-e-interfaces/default-interface/usar-valor-predeterminado.zip",
        "textOutput": "Tarea local\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/herencia-e-interfaces/composicion",
    "remember": "Si el constructor pide una interfaz, el colaborador se puede sustituir sin cambiar la lógica que lo usa.",
    "related": [
      "lenguajes/csharp/arrays-y-tuplas/recorrido",
      "lenguajes/csharp/tipos-definidos/record-class",
      "lenguajes/csharp/colecciones/dictionary"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/core/extensions/dependency-injection",
    "examples": [
      {
        "id": "csharp/herencia-e-interfaces/composicion/inyectar-origen",
        "title": "Recibir el origen de datos en el constructor",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar vista = new Vista(new Memoria());\nConsole.WriteLine(vista.Titulo());\n\ninterface IOrigen { string Leer(); }\nsealed class Memoria : IOrigen { public string Leer() => \"Leer\"; }\n\nsealed class Vista\n{\n    private readonly IOrigen origen;\n    public Vista(IOrigen origen) => this.origen = origen;\n    public string Titulo() => origen.Leer();\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "La vista consulta un contrato y el programa decide qué origen entregarle.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Leer\n",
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
        "archive": "proyectos/herencia-e-interfaces/composicion/inyectar-origen.zip",
        "textOutput": "Leer\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "csharp/herencia-e-interfaces/composicion/gestionar-tareas-en-memoria",
        "title": "Gestor de tareas en memoria",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\nusing System.Globalization;\n\nvar usuarios = new[]\n{\n    new User(1, \"Ana\"),\n    new User(2, \"Luis\"),\n    new User(3, \"Eva\"),\n};\n\nvar semilla = new[]\n{\n    new TodoItem(1, 1, \"Leer\", Priority.High, false, Fecha(14), 2.0m),\n    new TodoItem(2, 1, \"Probar\", Priority.Medium, true, Fecha(15), 1.5m),\n    new TodoItem(3, 1, \"Revisar\", Priority.High, false, Fecha(16), 3.0m),\n    new TodoItem(4, 2, \"Leer\", Priority.Low, false, null, 0.5m),\n    new TodoItem(5, 2, \"Publicar\", Priority.Medium, true, Fecha(17), 2.0m),\n    new TodoItem(6, 2, \"Diseñar\", Priority.High, false, Fecha(16), 4.0m),\n};\n\nITodoService servicio = new InMemoryTodoService(usuarios, semilla);\nvar reporte = new ReporteTareas(servicio);\nreporte.Mostrar(Fecha(15));\nProbarRechazo(\"ID repetido\", servicio, semilla[0]);\nProbarRechazo(\"Propietario inexistente\", servicio, semilla[0] with { Id = 7, UserId = 99 });\nProbarRechazo(\"Título vacío\", servicio, semilla[0] with { Id = 8, Title = \" \" });\nvar vacio = new InMemoryTodoService(usuarios, Array.Empty<TodoItem>());\nConsole.WriteLine($\"Colección vacía: {vacio.CantidadTareas}\");\nConsole.WriteLine($\"Tareas tras los rechazos: {servicio.CantidadTareas}\");\n\nstatic DateTimeOffset Fecha(int dia) => new DateTimeOffset(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);\n\nstatic void ProbarRechazo(string caso, ITodoService servicio, TodoItem candidata)\n{\n    try\n    {\n        servicio.Agregar(candidata);\n        Console.WriteLine($\"{caso}: aceptado\");\n    }\n    catch (ArgumentException)\n    {\n        Console.WriteLine($\"{caso}: rechazado\");\n    }\n}\n\nenum Priority { Low, Medium, High }\n\nsealed record User(int Id, string Name);\nsealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone,\n    DateTimeOffset? DueAt, decimal EstimatedHours);\n\ninterface ITodoService\n{\n    int CantidadUsuarios { get; }\n    int CantidadTareas { get; }\n    IEnumerable<TodoItem> Tareas { get; }\n    TodoItem? Buscar(int id);\n    void Agregar(TodoItem tarea);\n}\n\nsealed class InMemoryTodoService : ITodoService\n{\n    private readonly Dictionary<int, User> usuarios = new();\n    private readonly SortedDictionary<int, TodoItem> tareas = new();\n\n    public InMemoryTodoService(IEnumerable<User> propietarios, IEnumerable<TodoItem> semilla)\n    {\n        foreach (User usuario in propietarios)\n        {\n            usuarios.Add(usuario.Id, usuario);\n        }\n        foreach (TodoItem tarea in semilla)\n        {\n            Agregar(tarea);\n        }\n    }\n\n    public int CantidadUsuarios => usuarios.Count;\n    public int CantidadTareas => tareas.Count;\n    public IEnumerable<TodoItem> Tareas => tareas.Values;\n    public TodoItem? Buscar(int id) => tareas.TryGetValue(id, out TodoItem? tarea) ? tarea : null;\n\n    public void Agregar(TodoItem tarea)\n    {\n        if (!usuarios.ContainsKey(tarea.UserId))\n            throw new ArgumentException(\"El propietario debe existir.\", nameof(tarea));\n        if (string.IsNullOrWhiteSpace(tarea.Title))\n            throw new ArgumentException(\"La tarea necesita título.\", nameof(tarea));\n\n        tareas.Add(tarea.Id, tarea);\n    }\n}\n\nsealed class ReporteTareas\n{\n    private readonly ITodoService servicio;\n\n    public ReporteTareas(ITodoService servicio)\n    {\n        this.servicio = servicio;\n    }\n\n    public void Mostrar(DateTimeOffset reloj)\n    {\n        var pendientes = new List<int>();\n        var sinFecha = new List<int>();\n        var fechaEmpatada = new List<int>();\n        int pendientesAna = 0;\n        int vencidas = 0;\n        int prioridadAlta = 0;\n        int tareasEva = 0;\n        decimal horas = 0;\n\n        foreach (TodoItem tarea in servicio.Tareas)\n        {\n            if (tarea.UserId == 3) tareasEva++;\n            if (tarea.DueAt is null) sinFecha.Add(tarea.Id);\n            if (tarea.DueAt == reloj.AddDays(1)) fechaEmpatada.Add(tarea.Id);\n            if (tarea.IsDone) continue;\n\n            pendientes.Add(tarea.Id);\n            if (tarea.UserId == 1) pendientesAna++;\n            if (tarea.DueAt is DateTimeOffset fecha && fecha < reloj) vencidas++;\n            if (tarea.Priority == Priority.High) prioridadAlta++;\n            horas += tarea.EstimatedHours;\n        }\n\n        Console.WriteLine($\"Usuarios: {servicio.CantidadUsuarios}\");\n        Console.WriteLine($\"Tareas: {servicio.CantidadTareas}\");\n        Console.WriteLine($\"Pendientes: {string.Join(\",\", pendientes)}\");\n        Console.WriteLine($\"Pendientes de Ana: {pendientesAna}\");\n        Console.WriteLine($\"Pendientes vencidas: {vencidas}\");\n        Console.WriteLine($\"Horas pendientes: {horas.ToString(\"F1\", CultureInfo.InvariantCulture)}\");\n        Console.WriteLine($\"Pendientes con prioridad High: {prioridadAlta}\");\n        Console.WriteLine($\"Eva: {tareasEva} tareas\");\n        Console.WriteLine($\"Tarea 99: {servicio.Buscar(99)?.Title ?? \"ausente\"}\");\n\n        TodoItem? primera = servicio.Buscar(1);\n        TodoItem? cuarta = servicio.Buscar(4);\n        if (primera is not null && cuarta is not null && primera.Title == cuarta.Title)\n            Console.WriteLine($\"Título repetido: {primera.Title}\");\n        Console.WriteLine($\"Fecha ausente: {string.Join(\",\", sinFecha)}\");\n        Console.WriteLine($\"Fecha empatada: {string.Join(\",\", fechaEmpatada)}\");\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Recorre las seis tareas en orden de ID. Comprueba la semilla y observa el rechazo de un ID repetido, un propietario inexistente y un título vacío.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Usuarios: 3\nTareas: 6\nPendientes: 1,3,4,6\nPendientes de Ana: 2\nPendientes vencidas: 1\nHoras pendientes: 9.5\nPendientes con prioridad High: 3\nEva: 0 tareas\nTarea 99: ausente\nTítulo repetido: Leer\nFecha ausente: 4\nFecha empatada: 3,6\nID repetido: rechazado\nPropietario inexistente: rechazado\nTítulo vacío: rechazado\nColección vacía: 0\nTareas tras los rechazos: 6\n",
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
        "archive": "proyectos/herencia-e-interfaces/composicion/gestionar-tareas-en-memoria.zip",
        "textOutput": "Usuarios: 3\nTareas: 6\nPendientes: 1,3,4,6\nPendientes de Ana: 2\nPendientes vencidas: 1\nHoras pendientes: 9.5\nPendientes con prioridad High: 3\nEva: 0 tareas\nTarea 99: ausente\nTítulo repetido: Leer\nFecha ausente: 4\nFecha empatada: 3,6\nID repetido: rechazado\nPropietario inexistente: rechazado\nTítulo vacío: rechazado\nColección vacía: 0\nTareas tras los rechazos: 6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
