// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/algoritmos/definicion",
    "remember": "Especifica la entrada, el resultado esperado y qué sucede cuando no hay datos.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/collections/selecting-a-collection-class",
    "examples": [
      {
        "id": "csharp/algoritmos/definicion/buscar-estado",
        "title": "Buscar una posición y manejar una ausencia",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] ids = { 4, 7, 12 };\nConsole.WriteLine(Array.IndexOf(ids, 7));\nConsole.WriteLine(Array.IndexOf(ids, 99));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Prueba un valor presente y otro ausente en el mismo array.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1\n-1\n",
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
        "archive": "proyectos/algoritmos/definicion/buscar-estado.zip",
        "textOutput": "1\n-1\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/algoritmos/busqueda",
    "remember": "Para un valor ausente, comprueba que el resultado de BinarySearch sea negativo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.array.binarysearch?view=net-10.0",
    "examples": [
      {
        "id": "csharp/algoritmos/busqueda/contrastar-busquedas",
        "title": "Comparar la búsqueda lineal y binaria con el mismo array",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] ids = { 1, 4, 7, 12 };\nConsole.WriteLine(Array.IndexOf(ids, 7));\nConsole.WriteLine(Array.BinarySearch(ids, 7));\nConsole.WriteLine(Array.BinarySearch(ids, 99) < 0);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara la posición de un valor presente y verifica que el ausente produce un resultado negativo.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2\n2\nTrue\n",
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
        "archive": "proyectos/algoritmos/busqueda/contrastar-busquedas.zip",
        "textOutput": "2\n2\nTrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/algoritmos/ordenamiento",
    "remember": "Mueve a la derecha los valores estrictamente mayores para conservar el orden de los que son iguales.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.array.sort?view=net-10.0",
    "examples": [
      {
        "id": "csharp/algoritmos/ordenamiento/ordenar-por-insercion",
        "title": "Insertar cada elemento en el prefijo ordenado",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] lista = { 4, 1, 4, 2 };\nOrdenar(lista);\nConsole.WriteLine(string.Join(\",\", lista));\nint[] vacio = Array.Empty<int>();\nOrdenar(vacio);\nConsole.WriteLine(vacio.Length);\n\nstatic void Ordenar(int[] valores)\n{\n    for (int i = 1; i < valores.Length; i++)\n    {\n        int actual = valores[i];\n        int j = i - 1;\n        while (j >= 0 && valores[j] > actual)\n        {\n            valores[j + 1] = valores[j];\n            j--;\n        }\n        valores[j + 1] = actual;\n    }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba la salida con valores repetidos y con un array vacío.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1,2,4,4\n0\n",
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
        "archive": "proyectos/algoritmos/ordenamiento/ordenar-por-insercion.zip",
        "textOutput": "1,2,4,4\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/algoritmos/vectores-paralelos",
    "remember": "Si reordenas objetos, sus datos asociados viajan juntos.",
    "related": [
      "lenguajes/csharp/herencia-e-interfaces/composicion"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/",
    "examples": [
      {
        "id": "csharp/algoritmos/vectores-paralelos/mantener-datos-unidos",
        "title": "Comparar una posición de dos arrays con un objeto reordenado",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstring[] titulos = { \"Leer\", \"Probar\" };\nbool[] estados = { false, true };\nConsole.WriteLine($\"{titulos[1]}: {estados[1]}\");\n\nTarea[] tareas = { new(titulos[0], estados[0]), new(titulos[1], estados[1]) };\nArray.Reverse(tareas);\nConsole.WriteLine($\"{tareas[0].Titulo}: {tareas[0].Completada}\");\n\nsealed record Tarea(string Titulo, bool Completada);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Comprueba si el estado se conserva junto al título cuando cambia la posición de la tarea.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Probar: True\nProbar: True\n",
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
        "archive": "proyectos/algoritmos/vectores-paralelos/mantener-datos-unidos.zip",
        "textOutput": "Probar: True\nProbar: True\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/algoritmos/lista-enlazada",
    "remember": "Al insertar al inicio, el nodo nuevo enlaza con la cabecera anterior.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.linkedlist-1?view=net-10.0",
    "examples": [
      {
        "id": "csharp/algoritmos/lista-enlazada/insertar-al-inicio",
        "title": "Insertar dos valores y recorrer los enlaces",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nNodo? inicio = null;\ninicio = Insertar(inicio, 7);\ninicio = Insertar(inicio, 4);\n\nfor (Nodo? actual = inicio; actual is not null; actual = actual.Siguiente)\n{\n    Console.WriteLine(actual.Valor);\n}\n\nstatic Nodo Insertar(Nodo? inicio, int valor) => new Nodo(valor, inicio);\nsealed record Nodo(int Valor, Nodo? Siguiente);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa qué elemento queda primero al insertar siempre por la cabecera.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n7\n",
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
        "archive": "proyectos/algoritmos/lista-enlazada/insertar-al-inicio.zip",
        "textOutput": "4\n7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/algoritmos/pila-cola",
    "remember": "Al retirar el único nodo de una cola, limpia los dos extremos para poder volver a insertar.",
    "related": [
      "lenguajes/csharp/colecciones/queue",
      "lenguajes/csharp/colecciones/stack"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/standard/collections/selecting-a-collection-class",
    "examples": [
      {
        "id": "csharp/algoritmos/pila-cola/mantener-extremos",
        "title": "Contrastar pila y cola enlazadas y reutilizar una cola vacía",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nNodo? cima = null;\nNodo? primero = null;\nNodo? ultimo = null;\n\nApilar(1);\nApilar(2);\nEncolar(1);\nEncolar(2);\n\nConsole.WriteLine($\"{SacarPila()},{SacarPila()}\");\nConsole.WriteLine($\"{SacarCola()},{SacarCola()}\");\nConsole.WriteLine(SacarCola() is null);\nEncolar(3);\nConsole.WriteLine(SacarCola());\n\nvoid Apilar(int valor) => cima = new Nodo(valor) { Siguiente = cima };\n\nint? SacarPila()\n{\n    if (cima is null) return null;\n    int valor = cima.Valor;\n    cima = cima.Siguiente;\n    return valor;\n}\n\nvoid Encolar(int valor)\n{\n    var nodo = new Nodo(valor);\n    if (ultimo is null) primero = nodo;\n    else ultimo.Siguiente = nodo;\n    ultimo = nodo;\n}\n\nint? SacarCola()\n{\n    if (primero is null) return null;\n    int valor = primero.Valor;\n    primero = primero.Siguiente;\n    if (primero is null) ultimo = null;\n    return valor;\n}\n\nsealed class Nodo\n{\n    public Nodo(int valor) => Valor = valor;\n    public int Valor { get; }\n    public Nodo? Siguiente { get; set; }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Inserta en el mismo orden y compara ambas salidas. Vacía la cola e inserta de nuevo.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2,1\n1,2\nTrue\n3\n",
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
        "archive": "proyectos/algoritmos/pila-cola/mantener-extremos.zip",
        "textOutput": "2,1\n1,2\nTrue\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/algoritmos/arbol-binario",
    "remember": "Define qué hacer con un duplicado antes de insertar. En este ejemplo se conserva una sola entrada.",
    "related": [
      "lenguajes/csharp/algoritmos/recorrido-arbol"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.sortedset-1?view=net-10.0",
    "examples": [
      {
        "id": "csharp/algoritmos/arbol-binario/insertar-en-arbol",
        "title": "Insertar y buscar valores en un árbol binario",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nNodo? raiz = null;\nforeach (int valor in new[] { 8, 4, 12, 4 }) raiz = Insertar(raiz, valor);\nConsole.WriteLine(Existe(raiz, 4));\nConsole.WriteLine(Existe(raiz, 99));\n\nstatic Nodo Insertar(Nodo? nodo, int valor)\n{\n    if (nodo is null) return new Nodo(valor);\n    if (valor < nodo.Valor) nodo.Izquierda = Insertar(nodo.Izquierda, valor);\n    if (valor > nodo.Valor) nodo.Derecha = Insertar(nodo.Derecha, valor);\n    return nodo;\n}\n\nstatic bool Existe(Nodo? nodo, int valor) =>\n    nodo is not null && (valor == nodo.Valor || Existe(valor < nodo.Valor ? nodo.Izquierda : nodo.Derecha, valor));\n\nsealed class Nodo\n{\n    public Nodo(int valor) => Valor = valor;\n    public int Valor { get; }\n    public Nodo? Izquierda { get; set; }\n    public Nodo? Derecha { get; set; }\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Busca un valor presente y uno ausente después de insertar también un duplicado.",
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
        "archive": "proyectos/algoritmos/arbol-binario/insertar-en-arbol.zip",
        "textOutput": "True\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/algoritmos/recorrido-arbol",
    "remember": "En un árbol binario de búsqueda, el recorrido inorden entrega los valores ordenados.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.sortedset-1?view=net-10.0",
    "examples": [
      {
        "id": "csharp/algoritmos/recorrido-arbol/recorrer-en-orden",
        "title": "Comparar inorden y preorden con el mismo árbol",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Collections.Generic;\n\nvar raiz = new Nodo(8, new Nodo(4, new Nodo(2), new Nodo(6)), new Nodo(12));\nvar enOrden = new List<int>();\nvar preOrden = new List<int>();\nInorden(raiz, enOrden);\nPreorden(raiz, preOrden);\nConsole.WriteLine(string.Join(\",\", enOrden));\nConsole.WriteLine(string.Join(\",\", preOrden));\n\nstatic void Inorden(Nodo? nodo, List<int> salida)\n{\n    if (nodo is null) return;\n    Inorden(nodo.Izquierda, salida);\n    salida.Add(nodo.Valor);\n    Inorden(nodo.Derecha, salida);\n}\n\nstatic void Preorden(Nodo? nodo, List<int> salida)\n{\n    if (nodo is null) return;\n    salida.Add(nodo.Valor);\n    Preorden(nodo.Izquierda, salida);\n    Preorden(nodo.Derecha, salida);\n}\n\nsealed record Nodo(int Valor, Nodo? Izquierda = null, Nodo? Derecha = null);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa dónde aparece la raíz en cada resultado.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "2,4,6,8,12\n8,4,2,6,12\n",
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
        "archive": "proyectos/algoritmos/recorrido-arbol/recorrer-en-orden.zip",
        "textOutput": "2,4,6,8,12\n8,4,2,6,12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/algoritmos/complejidad",
    "remember": "Una búsqueda binaria iterativa requiere datos ordenados. Su peor caso es O(log n) en tiempo y O(1) en espacio auxiliar.",
    "related": [
      "lenguajes/csharp/algoritmos/busqueda"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/api/system.array.binarysearch?view=net-10.0",
    "examples": [
      {
        "id": "csharp/algoritmos/complejidad/contar-comparaciones",
        "title": "Contar consultas en dos búsquedas del último valor",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] numeros = { 1, 2, 3, 4, 5, 6, 7, 8 };\nint lineal = 0;\nforeach (int numero in numeros)\n{\n    lineal++;\n    if (numero == 8) break;\n}\n\nint binaria = 0;\nint izquierda = 0;\nint derecha = numeros.Length - 1;\nwhile (izquierda <= derecha)\n{\n    int medio = izquierda + (derecha - izquierda) / 2;\n    binaria++;\n    if (numeros[medio] == 8) break;\n    if (numeros[medio] < 8) izquierda = medio + 1;\n    else derecha = medio - 1;\n}\n\nConsole.WriteLine($\"Lineal: {lineal}\");\nConsole.WriteLine($\"Binaria: {binaria}\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el trabajo de ambos algoritmos sobre el mismo array ordenado.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Lineal: 8\nBinaria: 4\n",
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
        "archive": "proyectos/algoritmos/complejidad/contar-comparaciones.zip",
        "textOutput": "Lineal: 8\nBinaria: 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
