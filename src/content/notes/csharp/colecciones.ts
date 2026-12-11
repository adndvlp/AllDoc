// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/colecciones/definicion",
    "remember": "Elige la estructura por las operaciones que necesitas: recorrer, acceder por posición, buscar por clave o evitar duplicados.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/collections/",
    "examples": [
      {
        "id": "csharp/colecciones/definicion/comparar-accesos",
        "title": "Leer por posición y por clave",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar lista = new List<string> { \"Cable\", \"Sensor\" };\nvar porCodigo = new Dictionary<int, string> { [7] = \"Sensor\" };\nConsole.WriteLine(lista[0]);\nConsole.WriteLine(porCodigo[7]);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Identifica qué valor necesita un índice y cuál necesita una clave.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Cable\nSensor\n",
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
        "archive": "proyectos/colecciones/definicion/comparar-accesos.zip",
        "textOutput": "Cable\nSensor\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/ienumerable",
    "remember": "Recorre con `foreach` en el uso habitual. Si manejas directamente un enumerador genérico, dispón de él al terminar.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.ienumerator-1?view=net-10.0",
    "examples": [
      {
        "id": "csharp/colecciones/ienumerable/usar-enumerador",
        "title": "Recorrer manualmente una secuencia con MoveNext",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nIEnumerable<string> nombres = new[] { \"Ana\", \"Luis\" };\nusing IEnumerator<string> cursor = nombres.GetEnumerator();\nwhile (cursor.MoveNext())\n{\n    Console.WriteLine(cursor.Current);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba que el primer elemento se lee después de avanzar el enumerador.",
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
        "archive": "proyectos/colecciones/ienumerable/usar-enumerador.zip",
        "textOutput": "Ana\nLuis\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/list",
    "remember": "`Count` cuenta los elementos presentes. Los índices posteriores se desplazan al quitar un elemento.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.list-1?view=net-10.0",
    "examples": [
      {
        "id": "csharp/colecciones/list/modificar-lista",
        "title": "Agregar y quitar elementos de una lista",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar nombres = new List<string> { \"Ana\", \"Luis\" };\nnombres.Add(\"Eva\");\nnombres.Remove(\"Ana\");\nConsole.WriteLine(nombres.Count);\nConsole.WriteLine(nombres[0]);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa qué elemento ocupa la primera posición al quitar el valor original.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\nLuis\n",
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
        "archive": "proyectos/colecciones/list/modificar-lista.zip",
        "textOutput": "2\nLuis\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/dictionary",
    "remember": "`TryGetValue` indica si la clave existe. Consulta el booleano antes de usar el valor devuelto.",
    "related": [
      "lenguajes/csharp/herencia-e-interfaces/composicion"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.dictionary-2?view=net-10.0",
    "examples": [
      {
        "id": "csharp/colecciones/dictionary/consultar-claves",
        "title": "Leer una clave existente y otra ausente",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar usuarios = new Dictionary<int, string> { [1] = \"Ana\", [2] = \"Luis\" };\nConsole.WriteLine(usuarios.TryGetValue(1, out string? nombre) ? nombre : \"ausente\");\nConsole.WriteLine(usuarios.TryGetValue(99, out nombre) ? nombre : \"ausente\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba que la clave ausente se maneja sin intentar acceder por el indexador.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ana\nausente\n",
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
        "archive": "proyectos/colecciones/dictionary/consultar-claves.zip",
        "textOutput": "Ana\nausente\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/hashset",
    "remember": "`Add` devuelve `false` si ya hay un elemento equivalente.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.hashset-1?view=net-10.0",
    "examples": [
      {
        "id": "csharp/colecciones/hashset/evitar-duplicados",
        "title": "Detectar un duplicado al agregar a un conjunto",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar codigos = new HashSet<int>();\nConsole.WriteLine(codigos.Add(7));\nConsole.WriteLine(codigos.Add(7));\nConsole.WriteLine(codigos.Contains(7));\nConsole.WriteLine(codigos.Count);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Agrega el mismo elemento dos veces y examina el booleano y la cantidad final.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "True\nFalse\nTrue\n1\n",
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
        "archive": "proyectos/colecciones/hashset/evitar-duplicados.zip",
        "textOutput": "True\nFalse\nTrue\n1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/queue",
    "remember": "`TryDequeue` permite manejar el caso en que la cola está vacía.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.queue-1?view=net-10.0",
    "examples": [
      {
        "id": "csharp/colecciones/queue/atender-en-orden",
        "title": "Atender dos solicitudes en orden de llegada",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar cola = new Queue<string>();\ncola.Enqueue(\"Ana\");\ncola.Enqueue(\"Luis\");\nwhile (cola.TryDequeue(out string? nombre)) Console.WriteLine(nombre);\nConsole.WriteLine(cola.TryDequeue(out _));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el primer elemento atendido y el resultado al intentar atender otra vez con la cola vacía.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Ana\nLuis\nFalse\n",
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
        "archive": "proyectos/colecciones/queue/atender-en-orden.zip",
        "textOutput": "Ana\nLuis\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/stack",
    "remember": "Al deshacer acciones, la más reciente está arriba de la pila.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.stack-1?view=net-10.0",
    "examples": [
      {
        "id": "csharp/colecciones/stack/deshacer-acciones",
        "title": "Sacar acciones en orden inverso",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar acciones = new Stack<string>();\nacciones.Push(\"Abrir\");\nacciones.Push(\"Editar\");\nwhile (acciones.TryPop(out string? accion)) Console.WriteLine(accion);\nConsole.WriteLine(acciones.TryPop(out _));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara la salida con el orden en que se agregaron las acciones.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Editar\nAbrir\nFalse\n",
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
        "archive": "proyectos/colecciones/stack/deshacer-acciones.zip",
        "textOutput": "Editar\nAbrir\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/linked-list",
    "remember": "Buscar un nodo y modificar enlaces son operaciones distintas. Conserva el nodo si vas a insertar junto a él.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.linkedlist-1?view=net-10.0",
    "examples": [
      {
        "id": "csharp/colecciones/linked-list/insertar-entre-nodos",
        "title": "Insertar una tarea después de un nodo conocido",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar tareas = new LinkedList<string>();\nLinkedListNode<string> inicial = tareas.AddLast(\"Leer\");\ntareas.AddLast(\"Publicar\");\ntareas.AddAfter(inicial, \"Revisar\");\nConsole.WriteLine(string.Join(\" / \", tareas));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Sigue el orden después de insertar una tarea entre dos nodos.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Leer / Revisar / Publicar\n",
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
        "archive": "proyectos/colecciones/linked-list/insertar-entre-nodos.zip",
        "textOutput": "Leer / Revisar / Publicar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/ordenadas",
    "remember": "Un conjunto ordenado trata como equivalentes dos elementos si el comparador de orden devuelve cero para ese par.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.sorteddictionary-2?view=net-10.0",
    "examples": [
      {
        "id": "csharp/colecciones/ordenadas/ordenar-al-recorrer",
        "title": "Recorrer un diccionario y un conjunto en orden",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar mapa = new SortedDictionary<int, string> { [6] = \"Diseñar\", [1] = \"Leer\" };\nvar conjunto = new SortedSet<int> { 5, 2, 5, 1 };\nConsole.WriteLine(string.Join(\",\", mapa.Keys));\nConsole.WriteLine(string.Join(\",\", conjunto));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Inserta valores fuera de orden y comprueba la secuencia al enumerarlos.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1,6\n1,2,5\n",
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
        "archive": "proyectos/colecciones/ordenadas/ordenar-al-recorrer.zip",
        "textOutput": "1,6\n1,2,5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/solo-lectura",
    "remember": "Si necesitas una instantánea independiente, copia los datos o usa una colección inmutable.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.ireadonlycollection-1?view=net-10.0",
    "examples": [
      {
        "id": "csharp/colecciones/solo-lectura/observar-vista",
        "title": "Observar un cambio del origen desde una vista de solo lectura",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar origen = new List<int> { 7 };\nIReadOnlyCollection<int> vista = origen.AsReadOnly();\nConsole.WriteLine(vista.Count);\norigen.Add(8);\nConsole.WriteLine(vista.Count);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el conteo de la vista antes y después de modificar el origen.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n2\n",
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
        "archive": "proyectos/colecciones/solo-lectura/observar-vista.zip",
        "textOutput": "1\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/comparadores",
    "remember": "Elige el comparador al construir la colección para que altas y consultas sigan la misma regla.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/base-types/best-practices-strings",
    "examples": [
      {
        "id": "csharp/colecciones/comparadores/comparar-codigos",
        "title": "Reconocer códigos equivalentes sin distinguir mayúsculas",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar codigos = new HashSet<string>(StringComparer.OrdinalIgnoreCase);\nConsole.WriteLine(codigos.Add(\"doc\"));\nConsole.WriteLine(codigos.Add(\"DOC\"));\nConsole.WriteLine(codigos.Contains(\"Doc\"));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Agrega un código y consulta su variante en mayúsculas.",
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
        "archive": "proyectos/colecciones/comparadores/comparar-codigos.zip",
        "textOutput": "True\nFalse\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/colecciones/inmutables",
    "remember": "Conserva el valor devuelto por `Add`. La colección que tenías antes sigue representando la versión anterior.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.immutable.immutablearray?view=net-10.0",
    "examples": [
      {
        "id": "csharp/colecciones/inmutables/conservar-versiones",
        "title": "Comparar un array inmutable con su nueva versión",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Immutable;\n\nImmutableArray<int> original = ImmutableArray.Create(1, 2);\nImmutableArray<int> ampliado = original.Add(3);\nConsole.WriteLine(original.Length);\nConsole.WriteLine(string.Join(\",\", ampliado));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa el tamaño original y el contenido después de agregar a una versión nueva.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n1,2,3\n",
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
        "archive": "proyectos/colecciones/inmutables/conservar-versiones.zip",
        "textOutput": "2\n1,2,3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
