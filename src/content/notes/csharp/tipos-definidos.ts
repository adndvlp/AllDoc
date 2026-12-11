// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/tipos-definidos/definicion",
    "remember": "Elige el tipo según qué datos representa y cómo debe copiarse o compararse.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/",
    "examples": [
      {
        "id": "csharp/tipos-definidos/definicion/combinar-tipos",
        "title": "Representar el estado y la cantidad con tipos propios",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar lote = new Lote(3, Estado.Disponible);\nConsole.WriteLine(lote.Cantidad);\nConsole.WriteLine(lote.Estado);\n\nenum Estado { Agotado, Disponible }\nsealed record Lote(int Cantidad, Estado Estado);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Consulta un valor de la enumeración guardado dentro del record.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\nDisponible\n",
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
        "archive": "proyectos/tipos-definidos/definicion/combinar-tipos.zip",
        "textOutput": "3\nDisponible\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-definidos/struct",
    "remember": "Cambiar una propiedad de una copia de una estructura no modifica esa propiedad del original.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/struct",
    "examples": [
      {
        "id": "csharp/tipos-definidos/struct/copiar-valor",
        "title": "Cambiar una copia de un struct",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nPunto original = new Punto { X = 2 };\nPunto copia = original;\ncopia.X = 9;\nConsole.WriteLine(original.X);\nConsole.WriteLine(copia.X);\n\nstruct Punto\n{\n    public int X { get; set; }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara la propiedad original con la misma propiedad tras modificar la copia.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n9\n",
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
        "archive": "proyectos/tipos-definidos/struct/copiar-valor.zip",
        "textOutput": "2\n9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-definidos/readonly-struct",
    "remember": "Una referencia guardada en la estructura puede referirse a un objeto que siga siendo mutable.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/struct#readonly-struct",
    "examples": [
      {
        "id": "csharp/tipos-definidos/readonly-struct/medir-desplazamiento",
        "title": "Calcular a partir de una estructura de solo lectura",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar origen = new Punto(3);\nPunto otro = origen.Mover(5);\nConsole.WriteLine(origen.X);\nConsole.WriteLine(otro.X);\n\nreadonly struct Punto\n{\n    public int X { get; }\n    public Punto(int x) => X = x;\n    public Punto Mover(int delta) => new Punto(X + delta);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Calcula otra medida y verifica que la instancia inicial conserva su valor.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n8\n",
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
        "archive": "proyectos/tipos-definidos/readonly-struct/medir-desplazamiento.zip",
        "textOutput": "3\n8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-definidos/enum",
    "remember": "Usa cero para ningún indicador y potencias de dos para los indicadores individuales.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/enum",
    "examples": [
      {
        "id": "csharp/tipos-definidos/enum/combinar-permisos",
        "title": "Combinar y consultar dos indicadores de una enumeración",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nPermiso asignado = Permiso.Leer | Permiso.Editar;\nConsole.WriteLine(asignado.HasFlag(Permiso.Leer));\nConsole.WriteLine(asignado.HasFlag(Permiso.Borrar));\n\n[Flags]\nenum Permiso\n{\n    Ninguno = 0,\n    Leer = 1,\n    Editar = 2,\n    Borrar = 4,\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba qué indicadores están presentes en una combinación.",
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
        "archive": "proyectos/tipos-definidos/enum/combinar-permisos.zip",
        "textOutput": "True\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-definidos/record-class",
    "remember": "Dos instancias pueden ser iguales en contenido y tener identidades distintas.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record",
    "examples": [
      {
        "id": "csharp/tipos-definidos/record-class/equivalencia-sin-identidad",
        "title": "Comparar dos records iguales con referencias distintas",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar primera = new Etiqueta(\"DOC\", 24);\nvar segunda = new Etiqueta(\"DOC\", 24);\nConsole.WriteLine(primera == segunda);\nConsole.WriteLine(ReferenceEquals(primera, segunda));\n\nsealed record class Etiqueta(string Prefijo, int Numero);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara la igualdad generada con `ReferenceEquals`.",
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
        "archive": "proyectos/tipos-definidos/record-class/equivalencia-sin-identidad.zip",
        "textOutput": "True\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-definidos/record-struct",
    "remember": "Un record struct posicional tiene propiedades modificables por defecto. Usa `readonly` cuando deban quedar fijas después de la inicialización.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record",
    "examples": [
      {
        "id": "csharp/tipos-definidos/record-struct/separar-copias",
        "title": "Modificar una copia de un record struct",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar original = new Punto(2);\nvar copia = original;\ncopia.X = 9;\nConsole.WriteLine(original == new Punto(2));\nConsole.WriteLine(copia.X);\n\nrecord struct Punto(int X);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba que la modificación de la copia deja igual la posición original.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "10.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\n9\n",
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
        "archive": "proyectos/tipos-definidos/record-struct/separar-copias.zip",
        "textOutput": "True\n9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-definidos/with",
    "remember": "Si necesitas datos internos independientes, crea copias también de esos objetos.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record",
    "examples": [
      {
        "id": "csharp/tipos-definidos/with/compartir-referencia",
        "title": "Observar una lista compartida después de copiar un record",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar original = new Tarea(\"Lectura\", new List<string> { \"Inicio\" });\nvar copia = original with { Titulo = \"Revisión\" };\ncopia.Notas.Add(\"Hecho\");\nConsole.WriteLine($\"Original: {original.Notas.Count}\");\nConsole.WriteLine($\"Copia: {copia.Notas.Count}\");\nConsole.WriteLine(ReferenceEquals(original.Notas, copia.Notas));\n\nsealed record Tarea(string Titulo, List<string> Notas);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia el título en la copia y añade un elemento a la lista que ambas instancias comparten.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Original: 2\nCopia: 2\nTrue\n",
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
        "archive": "proyectos/tipos-definidos/with/compartir-referencia.zip",
        "textOutput": "Original: 2\nCopia: 2\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/tipos-definidos/igualdad",
    "remember": "Un array conserva su igualdad por referencia dentro de un record, salvo que definas otra estrategia.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record",
    "examples": [
      {
        "id": "csharp/tipos-definidos/igualdad/comparar-miembros",
        "title": "Distinguir igualdad de un record de igualdad de una colección",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(new Etiqueta(\"A\") == new Etiqueta(\"A\"));\nConsole.WriteLine(new Grupo(new[] { 1 }) == new Grupo(new[] { 1 }));\n\nsealed record Etiqueta(string Nombre);\nsealed record Grupo(int[] Valores);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara un miembro de texto y luego dos referencias a arrays con el mismo contenido.",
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
        "archive": "proyectos/tipos-definidos/igualdad/comparar-miembros.zip",
        "textOutput": "True\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
