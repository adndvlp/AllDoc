// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/arrays-y-tuplas/definicion",
    "remember": "El array deja cambiar sus elementos. La tupla sirve para agrupar valores y dar nombre a sus posiciones.",
    "related": [
      "lenguajes/csharp/arrays-y-tuplas/recorrido"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/arrays",
    "examples": [
      {
        "id": "csharp/arrays-y-tuplas/definicion/comparar-agrupaciones",
        "title": "Guardar posiciones en un array y datos distintos en una tupla",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] posiciones = { 7, 11 };\n(string Nombre, int Codigo) lote = (\"Cable\", 7);\nConsole.WriteLine(posiciones[0]);\nConsole.WriteLine(lote.Nombre);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el acceso por índice con el acceso por nombre al elemento de la tupla.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\nCable\n",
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
        "archive": "proyectos/arrays-y-tuplas/definicion/comparar-agrupaciones.zip",
        "textOutput": "7\nCable\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arrays-y-tuplas/array",
    "remember": "Cambiar un elemento conserva el tamaño del array. Para un tamaño distinto se necesita otro array.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/arrays",
    "examples": [
      {
        "id": "csharp/arrays-y-tuplas/array/actualizar-elemento",
        "title": "Cambiar el primer elemento de un array",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring[] niveles = { \"bajo\", \"medio\", \"alto\" };\nConsole.WriteLine(niveles[0]);\nniveles[0] = \"mínimo\";\nConsole.WriteLine(niveles[0]);\nConsole.WriteLine(niveles.Length);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el contenido original con la primera posición después de cambiarla.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "bajo\nmínimo\n3\n",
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
        "archive": "proyectos/arrays-y-tuplas/array/actualizar-elemento.zip",
        "textOutput": "bajo\nmínimo\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arrays-y-tuplas/recorrido",
    "remember": "Con `for`, limita el índice con `i < Length`. Para contar, inicia el acumulador en cero y aumenta solo cuando se cumple la condición.",
    "related": [
      "lenguajes/csharp/control-de-flujo/foreach",
      "lenguajes/csharp/metodos/firma",
      "lenguajes/csharp/herencia-e-interfaces/composicion"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/arrays",
    "examples": [
      {
        "id": "csharp/arrays-y-tuplas/recorrido/sumar-elementos",
        "title": "Recorrer un array por posición y acumular la suma",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] valores = { 4, 1, 0 };\nint suma = 0;\nfor (int i = 0; i < valores.Length; i++)\n{\n    suma += valores[i];\n}\nConsole.WriteLine(valores.Length);\nConsole.WriteLine(suma);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Calcula la suma y la longitud con un bucle cuyo límite viene del propio array.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\n5\n",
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
        "archive": "proyectos/arrays-y-tuplas/recorrido/sumar-elementos.zip",
        "textOutput": "3\n5\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "csharp/arrays-y-tuplas/recorrido/contar-tareas",
        "title": "Contar las tareas completadas y pendientes",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nbool[] tareas = { false, true, false, false, true, false };\nMostrarResumen(\"Semilla\", tareas);\nMostrarResumen(\"Vacío\", Array.Empty<bool>());\nMostrarResumen(\"Todas completadas\", new[] { true, true });\nMostrarResumen(\"Todas pendientes\", new[] { false, false });\n\nstatic void MostrarResumen(string caso, bool[] estados)\n{\n    int completadas = ContarCompletadas(estados);\n    int pendientes = estados.Length - completadas;\n    Console.WriteLine($\"{caso}: {completadas} completadas, {pendientes} pendientes\");\n}\n\nstatic int ContarCompletadas(bool[] estados)\n{\n    int total = 0;\n    foreach (bool completada in estados)\n    {\n        if (completada)\n        {\n            total++;\n        }\n    }\n    return total;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Usa los seis estados de la semilla y compara con tres bordes. Cambia un estado y verifica que el total de completadas y pendientes sigue siendo la longitud del array.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Semilla: 2 completadas, 4 pendientes\nVacío: 0 completadas, 0 pendientes\nTodas completadas: 2 completadas, 0 pendientes\nTodas pendientes: 0 completadas, 2 pendientes\n",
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
        "archive": "proyectos/arrays-y-tuplas/recorrido/contar-tareas.zip",
        "textOutput": "Semilla: 2 completadas, 4 pendientes\nVacío: 0 completadas, 0 pendientes\nTodas completadas: 2 completadas, 0 pendientes\nTodas pendientes: 0 completadas, 2 pendientes\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arrays-y-tuplas/matrices",
    "remember": "`GetLength(0)` obtiene el tamaño de la primera dimensión. `Length` cuenta todos los elementos de todas las dimensiones.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/arrays",
    "examples": [
      {
        "id": "csharp/arrays-y-tuplas/matrices/leer-cuadricula",
        "title": "Consultar dimensiones y una celda de una matriz",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[,] tabla = { { 2, 3, 4 }, { 5, 6, 7 } };\nConsole.WriteLine(tabla.GetLength(0));\nConsole.WriteLine(tabla.GetLength(1));\nConsole.WriteLine(tabla.Length);\nConsole.WriteLine(tabla[1, 0]);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba el número de filas, el número de columnas y la celda de fila uno y columna cero.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n3\n6\n5\n",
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
        "archive": "proyectos/arrays-y-tuplas/matrices/leer-cuadricula.zip",
        "textOutput": "2\n3\n6\n5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arrays-y-tuplas/jagged-array",
    "remember": "`filas[i].Length` da la longitud de esa fila. Usa dos accesos separados para leer una celda.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/arrays",
    "examples": [
      {
        "id": "csharp/arrays-y-tuplas/jagged-array/recorrer-filas-dispares",
        "title": "Consultar dos filas de diferente longitud",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[][] filas = { new[] { 2 }, new[] { 4, 6, 8 } };\nConsole.WriteLine(filas[0].Length);\nConsole.WriteLine(filas[1].Length);\nConsole.WriteLine(filas[1][2]);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa cómo el tamaño de la primera fila difiere del de la segunda.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n3\n8\n",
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
        "archive": "proyectos/arrays-y-tuplas/jagged-array/recorrer-filas-dispares.zip",
        "textOutput": "1\n3\n8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arrays-y-tuplas/index-range",
    "remember": "`^0` señala el final que ya queda fuera de los elementos. Un rango sobre un array crea otro array con la sección.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/tutorials/ranges-indexes",
    "examples": [
      {
        "id": "csharp/arrays-y-tuplas/index-range/copiar-segmento",
        "title": "Extraer una sección y comprobar que es una copia",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] valores = { 7, 9, 11, 13 };\nint[] centro = valores[1..^1];\ncentro[0] = 99;\nConsole.WriteLine(valores[^1]);\nConsole.WriteLine(valores[1]);\nConsole.WriteLine(centro[0]);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia la sección extraída y verifica que la posición original sigue igual.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "13\n9\n99\n",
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
        "archive": "proyectos/arrays-y-tuplas/index-range/copiar-segmento.zip",
        "textOutput": "13\n9\n99\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arrays-y-tuplas/ordenar",
    "remember": "Para conservar la secuencia original, crea una copia antes de ordenarla o invertirla.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.array.sort",
    "examples": [
      {
        "id": "csharp/arrays-y-tuplas/ordenar/ordenar-e-invertir",
        "title": "Ordenar un array y después invertir el orden",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] valores = { 3, 1, 2 };\nArray.Sort(valores);\nConsole.WriteLine(string.Join(\",\", valores));\nArray.Reverse(valores);\nConsole.WriteLine(string.Join(\",\", valores));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara los dos órdenes que toma el mismo array.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1,2,3\n3,2,1\n",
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
        "archive": "proyectos/arrays-y-tuplas/ordenar/ordenar-e-invertir.zip",
        "textOutput": "1,2,3\n3,2,1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arrays-y-tuplas/copia",
    "remember": "Al ampliar un array con `Resize`, los elementos nuevos reciben el valor predeterminado. Otras referencias siguen apuntando al array anterior.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/api/system.array.resize?view=net-10.0",
    "examples": [
      {
        "id": "csharp/arrays-y-tuplas/copia/copiar-y-ampliar",
        "title": "Copiar valores y ampliar sin cambiar el array anterior",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] original = { 5, 7 };\nint[] copia = new int[original.Length];\nArray.Copy(original, copia, original.Length);\nArray.Resize(ref copia, 3);\ncopia[0] = 8;\nConsole.WriteLine(string.Join(\",\", original));\nConsole.WriteLine(string.Join(\",\", copia));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa que la copia conserva sus posiciones y que los nuevos enteros empiezan en cero.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5,7\n8,7,0\n",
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
        "archive": "proyectos/arrays-y-tuplas/copia/copiar-y-ampliar.zip",
        "textOutput": "5,7\n8,7,0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arrays-y-tuplas/collection-expressions",
    "remember": "En `int[] datos = []` el lado izquierdo fija el tipo. Sin un tipo de destino, `var datos = [1, 2]` no se puede inferir.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/collection-expressions",
    "examples": [
      {
        "id": "csharp/arrays-y-tuplas/collection-expressions/combinar-elementos",
        "title": "Combinar valores y crear un array vacío con corchetes",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] inicio = [1, 2];\nint[] completo = [..inicio, 3];\nint[] vacio = [];\nConsole.WriteLine(string.Join(\",\", completo));\nConsole.WriteLine(vacio.Length);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba el orden de la expansión y la longitud del array vacío.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "12.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1,2,3\n0\n",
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
        "archive": "proyectos/arrays-y-tuplas/collection-expressions/combinar-elementos.zip",
        "textOutput": "1,2,3\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/arrays-y-tuplas/tuplas",
    "remember": "Da nombres a los elementos cuando el orden no baste para entenderlos. Una tupla es un tipo de valor.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/value-tuples",
    "examples": [
      {
        "id": "csharp/arrays-y-tuplas/tuplas/deconstruir-lote",
        "title": "Leer por nombre y deconstruir una tupla",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\n(string Nombre, int Cantidad) lote = (\"Carpeta\", 3);\nConsole.WriteLine(lote.Cantidad);\nvar (nombre, cantidad) = lote;\nConsole.WriteLine($\"{nombre}: {cantidad}\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el acceso a `Cantidad` con las variables que salen de la deconstrucción.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3\nCarpeta: 3\n",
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
        "archive": "proyectos/arrays-y-tuplas/tuplas/deconstruir-lote.zip",
        "textOutput": "3\nCarpeta: 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
