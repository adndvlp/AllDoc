// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/clases-y-objetos/definicion",
    "remember": "Las instancias pueden guardar estados distintos aunque compartan el mismo diseño.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/object-oriented/",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/definicion/observar-instancias",
        "title": "Comparar dos objetos de la misma clase",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nLote cable = new Lote { Cantidad = 7 };\nLote sensor = new Lote { Cantidad = 3 };\nConsole.WriteLine(cable.Cantidad);\nConsole.WriteLine(sensor.Cantidad);\n\nsealed class Lote\n{\n    public int Cantidad { get; set; }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Crea dos lotes y comprueba que cada uno conserva su cantidad.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n3\n",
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
        "archive": "proyectos/clases-y-objetos/definicion/observar-instancias.zip",
        "textOutput": "7\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/class",
    "remember": "Dos llamadas a `new` pueden producir objetos distintos con datos iguales.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/classes",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/class/crear-objetos",
        "title": "Crear dos objetos y comparar sus referencias",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nCaja primera = new Caja();\nCaja alias = primera;\nCaja segunda = new Caja();\nConsole.WriteLine(ReferenceEquals(primera, alias));\nConsole.WriteLine(ReferenceEquals(primera, segunda));\n\nsealed class Caja { }",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara un alias del primer objeto con una segunda instancia.",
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
        "archive": "proyectos/clases-y-objetos/class/crear-objetos.zip",
        "textOutput": "True\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/campos",
    "remember": "Un campo privado queda accesible al código del tipo que lo declara.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/class",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/campos/guardar-contador",
        "title": "Guardar un contador en un campo privado",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nContador contador = new Contador();\ncontador.Aumentar();\ncontador.Aumentar();\nConsole.WriteLine(contador.Leer());\n\nsealed class Contador\n{\n    private int total;\n    public void Aumentar() => total++;\n    public int Leer() => total;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba cómo dos llamadas modifican el estado de la misma instancia.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n",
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
        "archive": "proyectos/clases-y-objetos/campos/guardar-contador.zip",
        "textOutput": "2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/propiedades",
    "remember": "Una propiedad puede validar una escritura o calcular un valor al leerlo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/properties",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/propiedades/validar-asignacion",
        "title": "Limitar el valor con un accesor set",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nLote lote = new Lote();\nlote.Cantidad = 4;\nConsole.WriteLine(lote.Cantidad);\nlote.Cantidad = -3;\nConsole.WriteLine(lote.Cantidad);\n\nsealed class Lote\n{\n    private int cantidad;\n    public int Cantidad\n    {\n        get => cantidad;\n        set => cantidad = Math.Max(0, value);\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Asigna una cantidad negativa y observa qué valor acepta la propiedad.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n0\n",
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
        "archive": "proyectos/clases-y-objetos/propiedades/validar-asignacion.zip",
        "textOutput": "4\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/constructores",
    "remember": "Recibe en el constructor los datos necesarios para empezar con un objeto utilizable.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/constructors",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/constructores/crear-tarea-inicial",
        "title": "Inicializar una tarea con su título",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nTarea tarea = new Tarea(\"Revisar\");\nConsole.WriteLine(tarea.Titulo);\n\nsealed class Tarea\n{\n    public string Titulo { get; }\n\n    public Tarea(string titulo)\n    {\n        if (string.IsNullOrWhiteSpace(titulo))\n            throw new ArgumentException(\"Se requiere un título.\", nameof(titulo));\n\n        Titulo = titulo;\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Localiza dónde se valida el título y en qué momento queda disponible.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Revisar\n",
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
        "archive": "proyectos/clases-y-objetos/constructores/crear-tarea-inicial.zip",
        "textOutput": "Revisar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/this",
    "remember": "`this.nombre` distingue el miembro del parámetro `nombre`.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/this",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/this/distinguir-campo",
        "title": "Distinguir un campo de un parámetro con el mismo nombre",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nEtiqueta etiqueta = new Etiqueta(\"Urgente\");\nConsole.WriteLine(etiqueta.Texto);\n\nsealed class Etiqueta\n{\n    private readonly string texto;\n    public string Texto => texto;\n    public Etiqueta(string texto) => this.texto = texto;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Identifica qué nombre pertenece al objeto y cuál pertenece a la llamada.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Urgente\n",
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
        "archive": "proyectos/clases-y-objetos/this/distinguir-campo.zip",
        "textOutput": "Urgente\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/inicializadores",
    "remember": "El constructor se ejecuta antes que las asignaciones del inicializador.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/how-to-initialize-objects-by-using-an-object-initializer",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/inicializadores/inicializar-propiedades",
        "title": "Completar propiedades después de invocar el constructor",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nTarea tarea = new Tarea(\"Leer\") { Minutos = 25 };\nConsole.WriteLine($\"{tarea.Titulo}: {tarea.Minutos}\");\n\nsealed class Tarea\n{\n    public string Titulo { get; }\n    public int Minutos { get; set; }\n    public Tarea(string titulo) => Titulo = titulo;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa qué valor viene del constructor y cuál se fija al inicializar.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Leer: 25\n",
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
        "archive": "proyectos/clases-y-objetos/inicializadores/inicializar-propiedades.zip",
        "textOutput": "Leer: 25\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/accesibilidad",
    "remember": "Expón operaciones que conservan las reglas del objeto y mantén privado su estado mutable.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/access-modifiers",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/accesibilidad/proteger-saldo",
        "title": "Proteger una cantidad detrás de una operación",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar cuenta = new Cuenta();\nConsole.WriteLine(cuenta.Retirar(3));\nConsole.WriteLine(cuenta.Retirar(8));\nConsole.WriteLine(cuenta.Saldo);\n\nsealed class Cuenta\n{\n    private int saldo = 10;\n    public int Saldo => saldo;\n\n    public bool Retirar(int cantidad)\n    {\n        if (cantidad <= 0 || cantidad > saldo) return false;\n        saldo -= cantidad;\n        return true;\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara una retirada permitida con una que supera el saldo disponible.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\nFalse\n7\n",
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
        "archive": "proyectos/clases-y-objetos/accesibilidad/proteger-saldo.zip",
        "textOutput": "True\nFalse\n7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/static",
    "remember": "Invoca los miembros estáticos mediante el nombre del tipo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/static",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/static/contar-instancias",
        "title": "Contar instancias desde un miembro estático",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar primero = new Turno();\nvar segundo = new Turno();\nConsole.WriteLine(primero.Numero);\nConsole.WriteLine(segundo.Numero);\nConsole.WriteLine(Turno.Total);\n\nsealed class Turno\n{\n    private static int total;\n    public static int Total => total;\n    public int Numero { get; } = ++total;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara los números asignados a dos instancias con el contador del tipo.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n2\n2\n",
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
        "archive": "proyectos/clases-y-objetos/static/contar-instancias.zip",
        "textOutput": "1\n2\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/init-required",
    "remember": "`required` comprueba que se inicialice el miembro. Para validar su contenido define una regla adicional.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/required",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/init-required/inicializar-dato-obligatorio",
        "title": "Dar un título obligatorio al crear el objeto",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar tarea = new Tarea { Titulo = \"Leer\" };\nConsole.WriteLine(tarea.Titulo);\n\nsealed class Tarea\n{\n    public required string Titulo { get; init; }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Quita la inicialización del título y observa el diagnóstico del compilador.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "11.0",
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
        "archive": "proyectos/clases-y-objetos/init-required/inicializar-dato-obligatorio.zip",
        "textOutput": "Leer\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/indexadores",
    "remember": "La clase decide cómo se interpreta el índice y cómo se comprueban los límites.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/indexers/",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/indexadores/consultar-indexador",
        "title": "Acceder a un catálogo por medio de un indexador",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar catalogo = new Catalogo();\nConsole.WriteLine(catalogo[0]);\nConsole.WriteLine(catalogo[1]);\n\nsealed class Catalogo\n{\n    private readonly string[] nombres = { \"Ana\", \"Luis\" };\n    public string this[int indice] => nombres[indice];\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Consulta dos posiciones usando la misma sintaxis que un array.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ana\nLuis\n",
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
        "archive": "proyectos/clases-y-objetos/indexadores/consultar-indexador.zip",
        "textOutput": "Ana\nLuis\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/sobrecarga-operadores",
    "remember": "Define una operación cuyo significado sea coherente con el operador conocido.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/operator-overloading",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/sobrecarga-operadores/sumar-distancias",
        "title": "Sumar dos distancias sin modificar las originales",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar izquierda = new Distancia(2);\nvar derecha = new Distancia(5);\nConsole.WriteLine((izquierda + derecha).Metros);\nConsole.WriteLine(izquierda.Metros);\n\nreadonly record struct Distancia(int Metros)\n{\n    public static Distancia operator +(Distancia a, Distancia b) => new(a.Metros + b.Metros);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba el resultado de `+` y el valor de uno de sus operandos.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "10.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n2\n",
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
        "archive": "proyectos/clases-y-objetos/sobrecarga-operadores/sumar-distancias.zip",
        "textOutput": "7\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/partial",
    "remember": "Las partes deben representar el mismo tipo. Un miembro de una parte puede usar los miembros de las demás.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/partial-type",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/partial/combinar-partes",
        "title": "Unir los datos y una operación de una clase parcial",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(new Tarea().Describir());\n\nsealed partial class Tarea\n{\n    private readonly string titulo = \"Revisar\";\n}\n\nsealed partial class Tarea\n{\n    public string Describir() => \"Tarea: \" + titulo;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa cómo el método de la segunda declaración accede al estado de la primera.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Tarea: Revisar\n",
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
        "archive": "proyectos/clases-y-objetos/partial/combinar-partes.zip",
        "textOutput": "Tarea: Revisar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/primary-constructors",
    "remember": "En una clase ordinaria, los parámetros del constructor principal no generan propiedades públicas automáticamente.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/whats-new/tutorials/primary-constructors",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/primary-constructors/inicializar-desde-parametro",
        "title": "Crear una propiedad desde un constructor principal",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar tarea = new Tarea(\"Diseñar\");\nConsole.WriteLine(tarea.Titulo);\n\nsealed class Tarea(string titulo)\n{\n    public string Titulo { get; } = titulo;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Localiza el parámetro y la propiedad pública que se inicializa con él.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "12.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Diseñar\n",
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
        "archive": "proyectos/clases-y-objetos/primary-constructors/inicializar-desde-parametro.zip",
        "textOutput": "Diseñar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/igualdad",
    "remember": "Usa `ReferenceEquals` si necesitas distinguir instancias independientemente de su contenido.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/expressions/equality",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/igualdad/comparar-identidad",
        "title": "Distinguir dos instancias de dos valores iguales",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar primera = new Etiqueta(\"Ana\");\nvar segunda = new Etiqueta(\"Ana\");\nConsole.WriteLine(primera.Equals(segunda));\nConsole.WriteLine(ReferenceEquals(primera, segunda));\n\nsealed record Etiqueta(string Texto);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara dos records con el mismo contenido y luego sus referencias.",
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
        "archive": "proyectos/clases-y-objetos/igualdad/comparar-identidad.zip",
        "textOutput": "True\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/clases-y-objetos/field",
    "remember": "Combina un `get` automático con un `set` que escribe en `field` para validar el valor.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/field",
    "examples": [
      {
        "id": "csharp/clases-y-objetos/field/validar-field",
        "title": "Validar una propiedad con el campo de respaldo sintetizado",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nvar lote = new Lote { Cantidad = 4 };\ntry\n{\n    lote.Cantidad = -1;\n}\ncatch (ArgumentOutOfRangeException)\n{\n    Console.WriteLine(\"Rechazada\");\n}\nConsole.WriteLine(lote.Cantidad);\n\nsealed class Lote\n{\n    public int Cantidad\n    {\n        get;\n        set => field = value >= 0 ? value : throw new ArgumentOutOfRangeException(nameof(value));\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Asigna un valor válido, intenta guardar un negativo y verifica el valor final.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "14.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Rechazada\n4\n",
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
        "archive": "proyectos/clases-y-objetos/field/validar-field.zip",
        "textOutput": "Rechazada\n4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
