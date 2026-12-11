// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/memoria-e-interoperabilidad/definicion",
    "remember": "Elige una vista para trabajar con una región de un búfer. Para llamar a una biblioteca nativa, comprueba su firma y su plataforma.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/write-safe-efficient-code",
    "examples": [
      {
        "id": "csharp/memoria-e-interoperabilidad/definicion/obtener-una-vista",
        "title": "Obtener una vista de parte de una cadena",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nReadOnlySpan<char> etiqueta = \"SQL C#\".AsSpan(4);\nConsole.WriteLine(etiqueta.ToString());",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Toma el tramo desde el índice cuatro y escribe sus caracteres.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "C#\n",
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
        "archive": "proyectos/memoria-e-interoperabilidad/definicion/obtener-una-vista.zip",
        "textOutput": "C#\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/memoria-e-interoperabilidad/gc",
    "remember": "`GC.KeepAlive` mantiene un objeto alcanzable hasta ese punto. Para liberar un recurso de forma determinista, usa `Dispose` o `using`.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals",
    "examples": [
      {
        "id": "csharp/memoria-e-interoperabilidad/gc/mantener-una-referencia",
        "title": "Mantener alcanzable un objeto",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nobject original = new();\nvar referencia = new WeakReference<object>(original);\nConsole.WriteLine($\"Activa: {referencia.TryGetTarget(out _)}\");\nGC.KeepAlive(original);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Lee la referencia débil mientras `GC.KeepAlive` conserva el objeto alcanzable durante la comprobación.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Activa: True\n",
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
        "archive": "proyectos/memoria-e-interoperabilidad/gc/mantener-una-referencia.zip",
        "textOutput": "Activa: True\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/memoria-e-interoperabilidad/span",
    "remember": "Una porción hereda la vida útil del búfer. Cambiar una posición a través de `Span<T>` modifica el búfer original.",
    "related": [
      "lenguajes/csharp/memoria-e-interoperabilidad/memory"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/standard/memory-and-spans/",
    "examples": [
      {
        "id": "csharp/memoria-e-interoperabilidad/span/editar-una-porcion",
        "title": "Actualizar el arreglo a través de una porción",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint[] datos = { 10, 20, 30 };\nSpan<int> tramo = datos.AsSpan(1);\ntramo[0] = 25;\n\nReadOnlySpan<int> lectura = tramo;\nConsole.WriteLine(string.Join(\",\", datos));\nConsole.WriteLine($\"Porción: {lectura[0]},{lectura[1]}\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Selecciona los elementos desde el índice uno, cambia el primero de la porción y lee el resultado.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "10,25,30\nPorción: 25,30\n",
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
        "archive": "proyectos/memoria-e-interoperabilidad/span/editar-una-porcion.zip",
        "textOutput": "10,25,30\nPorción: 25,30\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/memoria-e-interoperabilidad/memory",
    "remember": "Conserva `Memory<T>` al cruzar un `await`. Pide el `Span<T>` cuando vayas a usarlo y mantén vigente el propietario del búfer.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/standard/memory-and-spans/memory-t-usage-guidelines",
    "examples": [
      {
        "id": "csharp/memoria-e-interoperabilidad/memory/conservar-una-porcion-al-esperar",
        "title": "Leer una porción después de esperar",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Threading.Tasks;\n\nint[] datos = { 10, 20, 30 };\nConsole.WriteLine($\"Total: {await SumarAsync(datos.AsMemory(1))}\");\n\nstatic async Task<int> SumarAsync(ReadOnlyMemory<int> datos)\n{\n    await Task.Yield();\n    return datos.Span[0] + datos.Span[1];\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Conserva los dos últimos elementos de un arreglo durante una espera asíncrona y súmalos al reanudar.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Total: 50\n",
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
        "archive": "proyectos/memoria-e-interoperabilidad/memory/conservar-una-porcion-al-esperar.zip",
        "textOutput": "Total: 50\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/memoria-e-interoperabilidad/ref-struct",
    "remember": "Devuelve un valor calculado para sacar el resultado de un método. El compilador impide que una referencia `scoped` salga por el retorno.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/ref-struct",
    "examples": [
      {
        "id": "csharp/memoria-e-interoperabilidad/ref-struct/consumir-un-buffer",
        "title": "Leer un búfer con un parámetro scoped",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nSpan<int> pila = stackalloc int[] { 4, 6 };\nConsole.WriteLine(Primero(new Buffer(pila)));\n\nstatic int Primero(scoped Buffer buffer) => buffer.Datos[0];\n\nreadonly ref struct Buffer(ReadOnlySpan<int> datos)\n{\n    public ReadOnlySpan<int> Datos { get; } = datos;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Pasa una vista sobre memoria de pila y devuelve el primer elemento como un valor entero.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "12.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\n",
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
        "archive": "proyectos/memoria-e-interoperabilidad/ref-struct/consumir-un-buffer.zip",
        "textOutput": "4\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "csharp/memoria-e-interoperabilidad/ref-struct/rechazar-escape-scoped",
        "title": "Rechazar un retorno que escape de scoped",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nstatic Span<int> Escapar(scoped Span<int> datos) => datos;\nint[] valores = { 4, 6 };\nConsole.WriteLine(Escapar(valores)[0]);",
        "commands": "dotnet build Ejemplo.csproj",
        "instructions": "Intenta devolver la vista que el método recibió como scoped. Observa el diagnóstico del compilador en la expresión de retorno.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "11.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "id": "CS8352",
          "severity": "error",
          "line": 3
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
        "archive": "proyectos/memoria-e-interoperabilidad/ref-struct/rechazar-escape-scoped.zip",
        "textOutput": "CS8352",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/memoria-e-interoperabilidad/stackalloc",
    "remember": "Usa un tamaño pequeño y acotado. Inicializa los elementos que vas a leer y evita crear el bloque repetidamente dentro de un bucle.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/stackalloc",
    "examples": [
      {
        "id": "csharp/memoria-e-interoperabilidad/stackalloc/sumar-un-buffer-pequeno",
        "title": "Sumar tres valores en un búfer de pila",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nSpan<int> bloque = stackalloc int[] { 2, 3, 4 };\nint total = 0;\nforeach (int valor in bloque) total += valor;\nConsole.WriteLine(total);",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Inicializa el bloque con tres valores y suma sus elementos.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "9\n",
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
        "archive": "proyectos/memoria-e-interoperabilidad/stackalloc/sumar-un-buffer-pequeno.zip",
        "textOutput": "9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/memoria-e-interoperabilidad/unsafe",
    "remember": "Conserva la validez de la dirección durante todo el acceso. Usa `Span<T>` si te basta una vista con longitud.",
    "related": [
      "lenguajes/csharp/memoria-e-interoperabilidad/span",
      "lenguajes/csharp/memoria-e-interoperabilidad/p-invoke"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/unsafe-code",
    "examples": [
      {
        "id": "csharp/memoria-e-interoperabilidad/unsafe/modificar-un-entero-local",
        "title": "Modificar un entero a través de su dirección",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nunsafe\n{\n    int valor = 2;\n    int* direccion = &valor;\n    *direccion += 3;\n    Console.WriteLine(valor);\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Toma la dirección de una variable local y suma tres mientras la variable está en alcance. El proyecto habilita AllowUnsafeBlocks para este ejemplo local.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\n",
          "stderr": "",
          "status": 0
        },
        "sourceFiles": [
          {
            "path": "Ejemplo.csproj",
            "language": "xml",
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>true</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/memoria-e-interoperabilidad/unsafe/modificar-un-entero-local.zip",
        "textOutput": "5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/memoria-e-interoperabilidad/p-invoke",
    "remember": "Compila la biblioteca para la arquitectura del proceso .NET y usa el mismo nombre de símbolo que exporta el código C.",
    "related": [
      "lenguajes/csharp/memoria-e-interoperabilidad/trimming-aot"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/standard/native-interop/pinvoke",
    "examples": [
      {
        "filename": "Program.cs",
        "language": "csharp",
        "code": "using System;\nusing System.Runtime.InteropServices;\n\nConsole.WriteLine($\"2 + 3 = {Operaciones.Sumar(2, 3)}\");\n\ninternal static class Operaciones\n{\n    [DllImport(\"alldoc_sum\", EntryPoint = \"alldoc_sum\", CallingConvention = CallingConvention.Cdecl)]\n    internal static extern int Sumar(int izquierda, int derecha);\n}",
        "id": "csharp/memoria-e-interoperabilidad/p-invoke/sumar-con-biblioteca-c",
        "title": "Sumar desde C con DllImport",
        "instructions": "Ejecuta el proyecto. La compilación crea la biblioteca de C y la consola llama a la función alldoc_sum.",
        "requirements": "SDK fijado y compilador de C. En Windows, abre la terminal de desarrollo de Visual Studio con `cl`. El README indica los requisitos por sistema.",
        "commands": "dotnet run --project NativeInterop.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/native-interop.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`2 + 3 = 5`."
        },
        "textOutput": "`2 + 3 = 5`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/memoria-e-interoperabilidad/trimming-aot",
    "remember": "Revisa las advertencias cuando una biblioteca dependa de reflexión o de generación dinámica de código. Ejecuta el artefacto publicado en su plataforma objetivo.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/deploying/native-aot/",
    "examples": [
      {
        "filename": "NativeAot.csproj",
        "language": "xml",
        "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <PublishAot>true</PublishAot>\n    <InvariantGlobalization>true</InvariantGlobalization>\n  </PropertyGroup>\n</Project>",
        "id": "csharp/memoria-e-interoperabilidad/trimming-aot/publicar-un-binario-nativo",
        "title": "Publicar y ejecutar un programa Native AOT",
        "instructions": "Publica con la configuración del proyecto. Ejecuta publicado/NativeAot en macOS o Linux y publicado/NativeAot.exe en Windows.",
        "requirements": "SDK fijado, herramientas nativas y paquetes de publicación del sistema. Consulta el README del proyecto.",
        "commands": "dotnet publish NativeAot.csproj -c Release -o publicado",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/native-aot.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El binario imprime `Suma: 5` y `Código dinámico: False`."
        },
        "textOutput": "El binario imprime `Suma: 5` y `Código dinámico: False`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
