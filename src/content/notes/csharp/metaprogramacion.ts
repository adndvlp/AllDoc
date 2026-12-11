// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/metaprogramacion/definicion",
    "remember": "`typeof(T)` obtiene el tipo a partir de su declaración. `GetType()` obtiene el tipo de una instancia.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/reflection-and-attributes/",
    "examples": [
      {
        "id": "csharp/metaprogramacion/definicion/obtener-tipo",
        "title": "Consultar el tipo de un valor",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nint total = 3;\nConsole.WriteLine($\"Tipo declarado: {typeof(int).Name}\");\nConsole.WriteLine($\"Tipo de la instancia: {total.GetType().Name}\");",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Compara el nombre del tipo conocido con el de la instancia.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Tipo declarado: Int32\nTipo de la instancia: Int32\n",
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
        "archive": "proyectos/metaprogramacion/definicion/obtener-tipo.zip",
        "textOutput": "Tipo declarado: Int32\nTipo de la instancia: Int32\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metaprogramacion/atributos",
    "remember": "Declara los destinos con `AttributeUsage`. Define el comportamiento en quien lee el atributo.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/reflection-and-attributes/",
    "examples": [
      {
        "id": "csharp/metaprogramacion/atributos/leer-atributo",
        "title": "Leer la categoría de una clase",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Reflection;\n\nvar categoria = typeof(Tarea).GetCustomAttribute<CategoriaAttribute>();\nConsole.WriteLine($\"Categoría: {categoria?.Nombre}\");\n\n[Categoria(\"planificación\")]\nsealed class Tarea { }\n\n[AttributeUsage(AttributeTargets.Class)]\nsealed class CategoriaAttribute(string nombre) : Attribute\n{\n    public string Nombre { get; } = nombre;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Aplica un atributo propio a Tarea y recupera su valor con reflexión.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "12.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Categoría: planificación\n",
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
        "archive": "proyectos/metaprogramacion/atributos/leer-atributo.zip",
        "textOutput": "Categoría: planificación\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metaprogramacion/reflexion",
    "remember": "Comprueba si el miembro existe antes de usarlo. Al publicar con trimming, revisa qué metadatos necesita la aplicación.",
    "related": [
      "lenguajes/csharp/metaprogramacion/atributos",
      "lenguajes/csharp/memoria-e-interoperabilidad/trimming-aot"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/fundamentals/reflection/reflection",
    "examples": [
      {
        "id": "csharp/metaprogramacion/reflexion/inspeccionar-y-crear",
        "title": "Inspeccionar y crear una tarea",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nType tipo = typeof(Tarea);\nobject tarea = Activator.CreateInstance(tipo) ?? throw new InvalidOperationException();\nvar propiedad = tipo.GetProperty(nameof(Tarea.Titulo)) ?? throw new InvalidOperationException();\nConsole.WriteLine($\"Tipo: {tipo.Name}\");\nConsole.WriteLine($\"Propiedad: {propiedad.Name}\");\nConsole.WriteLine($\"Valor: {propiedad.GetValue(tarea)}\");\n\npublic sealed class Tarea\n{\n    public string Titulo { get; } = \"Revisar\";\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Crea una instancia del tipo Tarea y lee el valor de su propiedad pública Titulo.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Tipo: Tarea\nPropiedad: Titulo\nValor: Revisar\n",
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
        "archive": "proyectos/metaprogramacion/reflexion/inspeccionar-y-crear.zip",
        "textOutput": "Tipo: Tarea\nPropiedad: Titulo\nValor: Revisar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metaprogramacion/expression-trees",
    "remember": "`Expression<Func<…>>` permite inspeccionar la estructura. Los proveedores LINQ solo traducen las expresiones que soportan.",
    "related": [
      "lenguajes/csharp/linq/where",
      "lenguajes/csharp/metaprogramacion/reflexion"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/expression-trees/",
    "examples": [
      {
        "id": "csharp/metaprogramacion/expression-trees/examinar-predicado",
        "title": "Examinar y aplicar un filtro",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\nusing System.Linq.Expressions;\n\nExpression<Func<int, bool>> filtro = puntos => puntos >= 3;\nConsole.WriteLine(filtro.Body.NodeType);\n\nFunc<int, bool> cumple = filtro.Compile();\nConsole.WriteLine(cumple(4));\nConsole.WriteLine(cumple(1));",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Observa el nodo del operador y compila el árbol como un predicado local.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "GreaterThanOrEqual\nTrue\nFalse\n",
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
        "archive": "proyectos/metaprogramacion/expression-trees/examinar-predicado.zip",
        "textOutput": "GreaterThanOrEqual\nTrue\nFalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metaprogramacion/preprocesador",
    "remember": "Cada compilación incorpora la rama que corresponde a sus símbolos. Puedes comparar las configuraciones Debug y Release.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/preprocessor-directives",
    "examples": [
      {
        "id": "csharp/metaprogramacion/preprocesador/distinguir-configuraciones",
        "title": "Identificar la compilación Debug",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\n#if DEBUG\nConsole.WriteLine(\"Debug\");\n#else\nConsole.WriteLine(\"Release\");\n#endif",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Ejecuta el proyecto en Debug. Con la configuración Release, la salida cambia a Release.",
        "requirements": "SDK .NET indicado en global.json.",
        "profile": "csharp",
        "minimumLanguageVersion": "9.0",
        "languageVersion": "14.0",
        "targetFramework": "net10.0",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Debug\n",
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
        "archive": "proyectos/metaprogramacion/preprocesador/distinguir-configuraciones.zip",
        "textOutput": "Debug\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metaprogramacion/xml-doc",
    "remember": "Usa `summary` para el propósito del miembro y `param` para explicar cada argumento.",
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/xmldoc/",
    "examples": [
      {
        "id": "csharp/metaprogramacion/xml-doc/documentar-un-metodo",
        "title": "Documentar una operación de suma",
        "language": "csharp",
        "filename": "Program.cs",
        "code": "using System;\n\nConsole.WriteLine(Mediciones.Sumar(2, 3));\n\ninternal static class Mediciones\n{\n    /// <summary>Suma dos mediciones.</summary>\n    /// <param name=\"primera\">Primera medición.</param>\n    /// <param name=\"segunda\">Segunda medición.</param>\n    /// <returns>La suma de ambas mediciones.</returns>\n    internal static int Sumar(int primera, int segunda) => primera + segunda;\n}",
        "commands": "dotnet run --project Ejemplo.csproj",
        "instructions": "Ejecuta el proyecto y revisa el miembro de Sumar en el archivo Ejemplo.xml que produce la compilación.",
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
            "code": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net10.0</TargetFramework>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>disable</ImplicitUsings>\n    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>\n    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>\n    <GenerateDocumentationFile>true</GenerateDocumentationFile>\n  </PropertyGroup>\n</Project>"
          },
          {
            "path": "global.json",
            "language": "json",
            "code": "{\n  \"sdk\": {\n    \"version\": \"10.0.405\",\n    \"rollForward\": \"disable\",\n    \"allowPrerelease\": false\n  }\n}"
          }
        ],
        "archive": "proyectos/metaprogramacion/xml-doc/documentar-un-metodo.zip",
        "textOutput": "5\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metaprogramacion/roslyn",
    "remember": "El árbol sintáctico identifica declaraciones. Para resolver símbolos y tipos, consulta el modelo semántico de una compilación.",
    "related": [
      "lenguajes/csharp/metaprogramacion/generadores"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/roslyn-sdk/get-started/syntax-analysis",
    "examples": [
      {
        "filename": "Program.cs",
        "language": "csharp",
        "code": "using Microsoft.CodeAnalysis.CSharp;\nusing Microsoft.CodeAnalysis.CSharp.Syntax;\n\nvar correcto = CSharpSyntaxTree.ParseText(\"class Tarea { int Contar() => 3; }\");\nvar metodos = correcto.GetRoot().DescendantNodes().OfType<MethodDeclarationSyntax>()\n    .Select(metodo => metodo.Identifier.ValueText);\nConsole.WriteLine(\"Métodos: \" + string.Join(\", \", metodos));\n\nvar incompleto = CSharpSyntaxTree.ParseText(\"class Tarea { int Contar() => 3 }\");\nConsole.WriteLine(\"Diagnóstico: \" + incompleto.GetDiagnostics().Single().Id);\nConsole.WriteLine(\"Etiqueta generada: \" + Etiquetas.Texto);",
        "id": "csharp/metaprogramacion/roslyn/analizar-codigo",
        "title": "Analizar dos fragmentos de C#",
        "instructions": "El proyecto analiza dos cadenas de código. La segunda tiene un punto y coma ausente.",
        "requirements": "El SDK indicado en `global.json` aporta las bibliotecas de Roslyn.",
        "commands": "dotnet run --project RoslynLab.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/roslyn-lab.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "`Métodos: Contar`, `Diagnóstico: CS1002` y `Etiqueta generada: tareas`."
        },
        "textOutput": "`Métodos: Contar`, `Diagnóstico: CS1002` y `Etiqueta generada: tareas`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/metaprogramacion/generadores",
    "remember": "Un generador incremental declara de dónde sale su código. Un analizador puede advertir sobre un símbolo y señalar la ubicación que lo originó.",
    "related": [
      "lenguajes/csharp/metaprogramacion/roslyn"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/csharp/roslyn-sdk/source-generators-overview",
    "examples": [
      {
        "filename": "Generador/GeneradorEtiqueta.cs",
        "language": "csharp",
        "code": "using Microsoft.CodeAnalysis;\n\n[Generator]\npublic sealed class GeneradorEtiqueta : IIncrementalGenerator\n{\n    public void Initialize(IncrementalGeneratorInitializationContext context)\n    {\n        context.RegisterPostInitializationOutput(output =>\n            output.AddSource(\"Etiquetas.g.cs\", \"\"\"\n                internal static class Etiquetas\n                {\n                    internal const string Texto = \"tareas\";\n                }\n                \"\"\"));\n    }\n}",
        "id": "csharp/metaprogramacion/generadores/generar-etiqueta-y-analizar",
        "title": "Generar un tipo y comprobar un diagnóstico",
        "instructions": "Ejecuta la consola. Luego añade `class Prueba { public void Temporal() {} }` al final de Program.cs y vuelve a compilar. El analizador está en Generador/AnalizadorNombres.cs.",
        "requirements": "El SDK indicado en `global.json` actúa como host del generador y del analizador.",
        "commands": "dotnet run --project RoslynLab.csproj\ndotnet build RoslynLab.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/roslyn-lab.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La consola imprime `Etiqueta generada: tareas`. Con el método `Temporal`, la compilación emite `ALLDOC001` y la advertencia desaparece al renombrarlo."
        },
        "textOutput": "La consola imprime `Etiqueta generada: tareas`. Con el método `Temporal`, la compilación emite `ALLDOC001` y la advertencia desaparece al renombrarlo.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];
