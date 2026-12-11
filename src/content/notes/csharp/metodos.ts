// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/metodos/definicion",
    "remember": "Un argumento es el valor de una llamada. Un parámetro es el nombre que usa la implementación para recibirlo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/methods",
    "examples": [
      {
        "id": "csharp/metodos/definicion/llamar-metodo",
        "title": "Llamar dos veces a un método con argumentos distintos",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Sumar(2, 3));\nConsole.WriteLine(Sumar(7, 4));\n\nstatic int Sumar(int izquierda, int derecha)\n{\n    return izquierda + derecha;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el resultado de ambas llamadas a la misma implementación.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\n11\n",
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
        "archive": "proyectos/metodos/definicion/llamar-metodo.zip",
        "textOutput": "5\n11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metodos/firma",
    "remember": "`void` indica que la llamada no produce un valor. Un método con retorno `int` debe entregar un entero o terminar sin devolver normalmente.",
    "related": [
      "lenguajes/csharp/arrays-y-tuplas/recorrido"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/methods",
    "examples": [
      {
        "id": "csharp/metodos/firma/devolver-y-mostrar",
        "title": "Separar un cálculo de un método de salida",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nMostrar(CalcularTotal(3, 4));\n\nstatic int CalcularTotal(int unidades, int precio)\n{\n    return unidades * precio;\n}\n\nstatic void Mostrar(int total)\n{\n    Console.WriteLine(total);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Localiza el retorno del cálculo y observa dónde se escribe en consola.",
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
        "archive": "proyectos/metodos/firma/devolver-y-mostrar.zip",
        "textOutput": "12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metodos/parametros-valor",
    "remember": "Reasignar un parámetro ordinario no reasigna la variable del llamador. Cambiar el objeto compartido sí puede observarse fuera del método.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/method-parameters",
    "examples": [
      {
        "id": "csharp/metodos/parametros-valor/observar-copia",
        "title": "Modificar una copia sin cambiar el entero del llamador",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint unidades = 4;\nDuplicarCopia(unidades);\nConsole.WriteLine(unidades);\n\nstatic void DuplicarCopia(int valor)\n{\n    valor *= 2;\n    Console.WriteLine(valor);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa el valor dentro del método y el que conserva la variable original.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\n4\n",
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
        "archive": "proyectos/metodos/parametros-valor/observar-copia.zip",
        "textOutput": "8\n4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metodos/parametros-referencia",
    "remember": "Inicializa la variable antes de pasarla con `ref` o `in`. Para `out`, comprueba el resultado del método antes de usar la salida.",
    "related": [
      "lenguajes/csharp/tipos-y-variables/parse-y-tryparse"
    ],
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/method-parameters",
    "examples": [
      {
        "id": "csharp/metodos/parametros-referencia/mover-valores",
        "title": "Actualizar con ref, validar con out y leer con in",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Globalization;\n\nint cantidad = 4;\nDuplicar(ref cantidad);\nConsole.WriteLine(cantidad);\n\nbool valido = Leer(\"15\", out int leido);\nConsole.WriteLine(valido);\nConsole.WriteLine(leido);\nConsole.WriteLine(SoloLectura(in cantidad));\n\nvalido = Leer(\"lote\", out leido);\nConsole.WriteLine(valido);\nConsole.WriteLine(leido);\n\nstatic void Duplicar(ref int valor) => valor *= 2;\nstatic int SoloLectura(in int valor) => valor;\nstatic bool Leer(string texto, out int valor) =>\n    int.TryParse(texto, NumberStyles.Integer, CultureInfo.InvariantCulture, out valor);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara los valores antes y después de normalizar. Observa qué ocurre al intentar leer un entero válido y otro inválido.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\nTrue\n15\n8\nFalse\n0\n",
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
        "archive": "proyectos/metodos/parametros-referencia/mover-valores.zip",
        "textOutput": "8\nTrue\n15\n8\nFalse\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metodos/params",
    "remember": "La llamada puede no proporcionar ningún elemento. El método debe decidir qué hacer con la colección vacía.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/method-parameters#params-modifier",
    "examples": [
      {
        "id": "csharp/metodos/params/sumar-lista-variable",
        "title": "Sumar varios argumentos o una lista vacía",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Sumar(2, 3, 5));\nConsole.WriteLine(Sumar());\n\nstatic int Sumar(params int[] numeros)\n{\n    int suma = 0;\n    foreach (int numero in numeros)\n    {\n        suma += numero;\n    }\n    return suma;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara una llamada con tres enteros con otra sin argumentos.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10\n0\n",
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
        "archive": "proyectos/metodos/params/sumar-lista-variable.zip",
        "textOutput": "10\n0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metodos/parametros-opcionales",
    "remember": "Usa nombres cuando aclaren el significado de un argumento o permitan omitir un parámetro opcional anterior.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/named-and-optional-arguments",
    "examples": [
      {
        "id": "csharp/metodos/parametros-opcionales/usar-opcionales",
        "title": "Omitir un parámetro y nombrar otro",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Describir(3));\nConsole.WriteLine(Describir(3, etiqueta: \"cables\"));\n\nstatic string Describir(int cantidad, string ubicacion = \"A\", string etiqueta = \"piezas\")\n{\n    return $\"{cantidad} {etiqueta} en {ubicacion}\";\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara la llamada que conserva todos los valores predeterminados con la que cambia la etiqueta.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "3 piezas en A\n3 cables en A\n",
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
        "archive": "proyectos/metodos/parametros-opcionales/usar-opcionales.zip",
        "textOutput": "3 piezas en A\n3 cables en A\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metodos/sobrecarga",
    "remember": "Cambiar solo el tipo de retorno no crea otra sobrecarga. Usa entradas que distingan cuál debe ejecutarse.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/methods",
    "examples": [
      {
        "id": "csharp/metodos/sobrecarga/elegir-sobrecarga",
        "title": "Elegir una sobrecarga por el tipo de argumento",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Etiquetas.Describir(24));\nConsole.WriteLine(Etiquetas.Describir(\"Ana\"));\n\nstatic class Etiquetas\n{\n    public static string Describir(int valor) => $\"Número {valor}\";\n    public static string Describir(string valor) => $\"Texto {valor}\";\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara qué método recibe un entero y cuál recibe una cadena.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Número 24\nTexto Ana\n",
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
        "archive": "proyectos/metodos/sobrecarga/elegir-sobrecarga.zip",
        "textOutput": "Número 24\nTexto Ana\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metodos/static",
    "remember": "Llama a un método estático por el nombre del tipo cuando esté definido en otro tipo.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/static",
    "examples": [
      {
        "id": "csharp/metodos/static/invocar-estatico",
        "title": "Llamar un método estático por el nombre de su tipo",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Unidades.ACentavos(7));\n\nstatic class Unidades\n{\n    public static int ACentavos(int unidades) => unidades * 100;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia el número enviado al método sin crear un objeto de la clase.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "700\n",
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
        "archive": "proyectos/metodos/static/invocar-estatico.zip",
        "textOutput": "700\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metodos/funciones-locales",
    "remember": "Una función local sin `static` puede usar variables del bloque que la contiene. Con `static` debes pasarle el dato que necesita.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/local-functions",
    "examples": [
      {
        "id": "csharp/metodos/funciones-locales/capturar-umbral",
        "title": "Usar una función local que lee un límite",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint minimo = 5;\nConsole.WriteLine(SuperaMinimo(6));\nminimo = 8;\nConsole.WriteLine(SuperaMinimo(6));\n\nbool SuperaMinimo(int valor) => valor > minimo;",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Cambia el límite entre dos llamadas y observa qué valor consulta la función.",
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
        "archive": "proyectos/metodos/funciones-locales/capturar-umbral.zip",
        "textOutput": "True\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metodos/expression-body",
    "remember": "Usa un bloque si necesitas varias instrucciones o si la expresión deja de ser clara.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/statements-expressions-operators/expression-bodied-members",
    "examples": [
      {
        "id": "csharp/metodos/expression-body/expresar-doble",
        "title": "Definir un cálculo con un cuerpo de expresión",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Triplicar(4));\n\nstatic int Triplicar(int numero) => numero * 3;",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Predice el valor que devuelve la expresión sin introducir una variable intermedia.",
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
        "archive": "proyectos/metodos/expression-body/expresar-doble.zip",
        "textOutput": "12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metodos/recursividad",
    "remember": "Comprueba que cada llamada se acerca al caso base y valida el dominio. Para entradas muy grandes, considera una iteración.",
    "reference": "https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/methods",
    "examples": [
      {
        "id": "csharp/metodos/recursividad/sumar-hasta-cero",
        "title": "Sumar recursivamente con caso base y dominio explícito",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(SumarHasta(0));\nConsole.WriteLine(SumarHasta(1));\nConsole.WriteLine(SumarHasta(5));\ntry\n{\n    Console.WriteLine(SumarHasta(-1));\n}\ncatch (ArgumentOutOfRangeException)\n{\n    Console.WriteLine(\"Fuera de dominio\");\n}\n\nstatic int SumarHasta(int numero)\n{\n    if (numero < 0) throw new ArgumentOutOfRangeException(nameof(numero));\n    if (numero == 0) return 0;\n    return numero + SumarHasta(numero - 1);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Prueba los casos cero, uno, una entrada pequeña positiva y una entrada fuera del dominio.",
        "requirements": "SDK .NET indicado en global.json y biblioteca estándar.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n1\n15\nFuera de dominio\n",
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
        "archive": "proyectos/metodos/recursividad/sumar-hasta-cero.zip",
        "textOutput": "0\n1\n15\nFuera de dominio\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];
