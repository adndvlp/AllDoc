# C#

## Fundamentos

**Clave** `fundamentos`

### Definición

**Clave** `definicion`
**Definición** C# es un lenguaje de tipado estático de la plataforma .NET. Desde un programa de consola se puede usar su biblioteca estándar.
**Búsqueda** C#, C Sharp, CSharp, csharp, programación, lenguaje
**Para recordar** El compilador comprueba el uso de los tipos. `Console.WriteLine` escribe una línea en la salida estándar.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/tour-of-csharp/

#### Imprimir el primer saludo

**Clave** `saludar-consola`
**Objetivo** Cambia el mensaje y observa la salida del programa.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Hola, C#\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine("Hola, C#");
```

```bash
dotnet run --project Ejemplo.csproj
```

### C# y .NET

**Clave** `csharp-y-dotnet`
**Definición** C# define la sintaxis del código. .NET aporta el entorno de ejecución y las bibliotecas que utiliza el programa.
**Búsqueda** .NET, SDK, runtime, BCL, Roslyn, IL
**Para recordar** El compilador genera IL y metadatos. El runtime carga el programa y lo ejecuta.
**Referencia** https://learn.microsoft.com/es-es/dotnet/core/introduction

#### Consultar el nombre de un tipo de .NET

**Clave** `consultar-tipo-net`
**Objetivo** Compara el alias `string` de C# con el nombre del tipo en la biblioteca.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"System.String\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(typeof(string).FullName);
```

```bash
dotnet run --project Ejemplo.csproj
```

### SDK y primer programa

**Clave** `sdk-y-primer-programa`
**Definición** El SDK de .NET incluye el compilador y la CLI `dotnet`. El archivo del proyecto declara el destino que compilará el SDK.
**Búsqueda** dotnet, dotnet new console, dotnet build, dotnet run, SDK, csproj, net10.0
**Para recordar** Comprueba el SDK activo con `dotnet --version`. `dotnet run --project Ejemplo.csproj` compila y ejecuta este proyecto.
**Referencia** https://learn.microsoft.com/es-es/dotnet/core/tools/

#### Ejecutar un proyecto de consola

**Clave** `ejecutar-proyecto`
**Objetivo** Abre el archivo de proyecto del ZIP y encuentra `TargetFramework` antes de ejecutar.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Proyecto listo\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine("Proyecto listo");
```

```bash
dotnet run --project Ejemplo.csproj
```

### Main y top-level statements

**Clave** `punto-de-entrada`
**Definición** El programa comienza en `Main`. Las instrucciones de nivel superior permiten escribir el mismo inicio sin declarar ese método.
**Búsqueda** Main, punto de entrada, top-level statements, exit code, return
**Para recordar** Con `static int Main()` puedes devolver un estado al terminal. Al terminar correctamente se usa cero.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/program-structure/main-command-line

#### Declarar Main y el estado de salida

**Clave** `devolver-estado`
**Objetivo** Localiza el método de entrada y el valor que devuelve al concluir.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `1.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Inicio explícito\n","stderr":"","status":0}

```csharp
using System;

internal class Program
{
    static int Main()
    {
        Console.WriteLine("Inicio explícito");
        return 0;
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Comentarios

**Clave** `comentarios`
**Definición** `//` comenta hasta el fin de la línea. `/*` y `*/` delimitan un comentario de bloque. `///` se usa para documentación de miembros.
**Búsqueda** comentarios, //, /*, */, XML, código comentado
**Para recordar** Explica la razón de una decisión. Cambiar un comentario ordinario deja igual el comportamiento del programa.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/tokens/comments

#### Comentar la razón de una conversión

**Clave** `documentar-unidades`
**Objetivo** Cambia el texto del comentario y comprueba que el total sigue siendo el mismo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"750\n","stderr":"","status":0}

```csharp
using System;

// Se calcula en centavos para guardar el importe como entero.
int precioEnCentavos = 250;
/* Tres unidades del mismo artículo. */
Console.WriteLine(3 * precioEnCentavos);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Identificadores y palabras clave

**Clave** `identificadores`
**Definición** Un identificador da nombre a una variable u otro elemento. C# distingue mayúsculas de minúsculas y reserva palabras como `class`.
**Búsqueda** identificadores, camelCase, palabras reservadas, @class, keywords
**Para recordar** El prefijo `@` permite usar una palabra reservada como identificador. El prefijo no forma parte del nombre.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/coding-style/identifier-names

#### Usar una palabra reservada como identificador

**Clave** `nombrar-reservada`
**Objetivo** Compara `@class` con el nombre descriptivo `totalUnidades`.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

```csharp
using System;

int @class = 3;
int totalUnidades = @class + 2;
Console.WriteLine(totalUnidades);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Console.WriteLine y Write

**Clave** `salida-consola`
**Definición** `Console.Write` escribe texto sin cerrar la línea. `Console.WriteLine` añade un salto de línea después de escribir.
**Búsqueda** Console.Write, Console.WriteLine, consola, stdout, imprimir, salto de línea
**Para recordar** Usa `Write` para continuar en la misma línea y `WriteLine` para empezar la siguiente.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.console.writeline

#### Componer una línea con Write y WriteLine

**Clave** `armar-linea`
**Objetivo** Predice en qué línea aparecerá cada fragmento antes de ejecutar.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Lote 12\nListo\n","stderr":"","status":0}

```csharp
using System;

Console.Write("Lote ");
Console.WriteLine(12);
Console.WriteLine("Listo");
```

```bash
dotnet run --project Ejemplo.csproj
```

### Console.ReadLine y argumentos

**Clave** `entrada-consola`
**Definición** `Console.ReadLine` lee una línea de la entrada estándar. Los argumentos son cadenas que recibe el programa al iniciarse.
**Búsqueda** Console.ReadLine, stdin, argumentos, args, entrada estándar, EOF
**Para recordar** `ReadLine()` devuelve `null` al terminar la entrada. Con `dotnet run`, coloca los argumentos del programa después de `--`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.console.readline

#### Combinar una línea de entrada con un argumento

**Clave** `leer-nombre`
**Objetivo** Cambia el nombre enviado por la tubería o el argumento entre comillas y observa el mensaje.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Entrada** "Ana\n"
**Argumentos** ["aula norte"]
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"aula norte: Ana\n","stderr":"","status":0}

```csharp
using System;

string nombre = Console.ReadLine() ?? "sin nombre";
string lugar = args.Length > 0 ? args[0] : "sin aula";
Console.WriteLine($"{lugar}: {nombre}");
```

```bash
printf '%s\n' 'Ana' | dotnet run --project Ejemplo.csproj -- "aula norte"
```

### Errores de compilación y lógica

**Clave** `errores`
**Definición** Un error de compilación impide generar el ejecutable. Un error de lógica permite ejecutar el programa y produce un resultado incorrecto.
**Búsqueda** CS0029, error de compilación, diagnóstico, asignación de tipo incompatible, error de lógica
**Para recordar** Revisa el código del diagnóstico y su línea. Aquí `"42"` es texto y `42` es un entero.
**Ver también** `tipos-y-variables/conversiones`, `operadores/division-y-resto`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/cs0029

#### Detectar una asignación incompatible

**Clave** `error-cs0029`
**Objetivo** Compila el código y localiza `CS0029`. Cambia `int cantidad = "42";` por `int cantidad = 42;` y vuelve a compilar.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"id":"CS0029","severity":"error","line":3}

```csharp
using System;

int cantidad = "42";
Console.WriteLine(cantidad);
```

```bash
dotnet build Ejemplo.csproj
```

## Tipos y variables

**Clave** `tipos-y-variables`

### Definición

**Clave** `definicion`
**Definición** En C#, el tipo de una variable determina qué valores puede guardar y cómo se pueden usar.
**Búsqueda** C#, C Sharp, CSharp, .NET, tipos, variables, tipado estático, var
**Para recordar** `var` deja que el compilador deduzca el tipo de la variable a partir del valor inicial.
**Ver también** `tipos-y-variables/nullable-referencia`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/

#### Declarar y sumar dos enteros

**Clave** `sumar-enteros`
**Objetivo** Cambia `unidades` para comprobar cómo se usa su valor al calcular el total.
**Archivo** `Program.cs`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `3.0`
**Requisitos** SDK .NET indicado en global.json. El proyecto fija C# 14 y solo usa la biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

```csharp
using System;

internal static class Program
{
    static void Main()
    {
        int unidades = 7;
        var unidadesNuevas = 5;
        Console.WriteLine(unidades + unidadesNuevas);
    }
}
```

```xml Ejemplo.csproj
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <LangVersion>14.0</LangVersion>
    <Nullable>enable</Nullable>
    <ImplicitUsings>disable</ImplicitUsings>
    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>
    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>
```

```bash
dotnet run --project Ejemplo.csproj
```

### Declaración y asignación

**Clave** `variables`
**Definición** Una declaración indica el tipo y el nombre de una variable. La asignación cambia el valor que guarda.
**Búsqueda** variables, declaración, inicialización, asignación, variable local
**Para recordar** Una variable local debe tener un valor asignado en todos los caminos que llegan a su lectura.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/declarations

#### Declarar y actualizar una variable

**Clave** `asignar-valores`
**Objetivo** Compara el primer valor asignado con el valor que se lee después.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n9\n","stderr":"","status":0}

```csharp
using System;

int total;
total = 4;
Console.WriteLine(total);
total = 9;
Console.WriteLine(total);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Tipos de valor y referencia

**Clave** `valor-y-referencia`
**Definición** Asignar un tipo de valor copia su valor. Al asignar una referencia, las dos variables pueden apuntar al mismo objeto.
**Búsqueda** tipos de valor, tipos de referencia, copia, alias, value type, reference type
**Para recordar** Con dos referencias al mismo objeto, un cambio en sus propiedades se observa desde ambas variables.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/

#### Comparar la copia de un entero con la de una referencia

**Clave** `comparar-copias`
**Objetivo** Modifica el entero y el objeto a través de las segundas variables y consulta las primeras.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n12\n","stderr":"","status":0}

```csharp
using System;

int precio = 4;
int copia = precio;
copia += 8;

Cuenta original = new Cuenta { Saldo = 4 };
Cuenta alias = original;
alias.Saldo = copia;
Console.WriteLine(precio);
Console.WriteLine(original.Saldo);

sealed class Cuenta
{
    public int Saldo { get; set; }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Enteros

**Clave** `enteros`
**Definición** `byte`, `int` y `long` representan enteros con distintos rangos. El signo determina si el tipo admite valores negativos.
**Búsqueda** byte, short, int, long, enteros, rango, MaxValue, MinValue
**Para recordar** Amplía un operando antes de calcular si el resultado puede superar el rango de `int`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/integral-numeric-types

#### Sumar más allá del máximo de int

**Clave** `ampliar-rango`
**Objetivo** Convierte el operando a `long` antes de sumar y compara el resultado con `byte.MaxValue`.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"255\n2147483648\n","stderr":"","status":0}

```csharp
using System;

byte maximoByte = byte.MaxValue;
long siguiente = (long)int.MaxValue + 1;
Console.WriteLine(maximoByte);
Console.WriteLine(siguiente);
```

```bash
dotnet run --project Ejemplo.csproj
```

### float y double

**Clave** `punto-flotante`
**Definición** `float` y `double` representan números de punto flotante binario. `double` ofrece mayor precisión que `float`.
**Búsqueda** float, double, punto flotante, precisión, redondeo, sufijo f
**Para recordar** Un literal con parte fraccionaria es `double` por defecto. El sufijo `f` indica `float`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/floating-point-numeric-types

#### Comparar la precisión de float y double

**Clave** `comparar-precision`
**Objetivo** Observa qué ocurre al guardar el mismo número en dos tipos con distinta precisión.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"16777216\n16777217\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

float simple = 16_777_217f;
double doble = 16_777_217d;
Console.WriteLine(simple.ToString("F0", CultureInfo.InvariantCulture));
Console.WriteLine(doble.ToString("F0", CultureInfo.InvariantCulture));
```

```bash
dotnet run --project Ejemplo.csproj
```

### decimal

**Clave** `decimal`
**Definición** `decimal` representa fracciones en base diez. Es útil cuando importan los dígitos decimales, como al registrar importes.
**Búsqueda** decimal, dinero, importes, precision decimal, sufijo m
**Para recordar** Usa el sufijo `m` para que un literal decimal tenga tipo `decimal`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/floating-point-numeric-types

#### Sumar dos importes decimales

**Clave** `sumar-importes`
**Objetivo** Comprueba el valor exacto de la suma y después su formato con dos decimales.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\n0.30\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

decimal total = 0.10m + 0.20m;
Console.WriteLine(total == 0.30m);
Console.WriteLine(total.ToString("F2", CultureInfo.InvariantCulture));
```

```bash
dotnet run --project Ejemplo.csproj
```

### bool

**Clave** `bool`
**Definición** `bool` tiene los valores `true` y `false`. Las comparaciones y las operaciones lógicas producen valores de ese tipo.
**Búsqueda** bool, booleano, true, false, condición
**Para recordar** Una condición necesita un valor booleano. Para saber si un entero es distinto de cero, escribe `cantidad != 0`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/bool

#### Guardar una comparación en un booleano

**Clave** `guardar-condicion`
**Objetivo** Cambia la cantidad para observar las dos salidas posibles.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\n","stderr":"","status":0}

```csharp
using System;

int cantidad = 3;
bool hayExistencias = cantidad > 0;
Console.WriteLine(hayExistencias);
Console.WriteLine(!hayExistencias);
```

```bash
dotnet run --project Ejemplo.csproj
```

### char y Unicode

**Clave** `char`
**Definición** `char` almacena una unidad UTF-16. Un punto de código fuera del plano básico necesita dos unidades.
**Búsqueda** char, Unicode, UTF-16, surrogate, carácter, par sustituto
**Para recordar** `string.Length` cuenta unidades UTF-16. Un emoji como `😀` ocupa dos.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/char

#### Medir un símbolo Unicode y una letra

**Clave** `contar-unidades`
**Objetivo** Compara el código de la letra con el número de unidades y el par sustituto del emoji.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"65\n2\nTrue\n","stderr":"","status":0}

```csharp
using System;

char letra = 'A';
string simbolo = "😀";
Console.WriteLine((int)letra);
Console.WriteLine(simbolo.Length);
Console.WriteLine(char.IsSurrogatePair(simbolo, 0));
```

```bash
dotnet run --project Ejemplo.csproj
```

### string

**Clave** `string`
**Definición** `string` representa una secuencia inmutable de unidades UTF-16. Las operaciones que cambian su contenido devuelven otra cadena.
**Búsqueda** string, cadena, texto, inmutable, ToUpperInvariant, System.String
**Para recordar** Conserva el valor que devuelve el método si quieres usar el texto transformado.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/reference-types#the-string-type

#### Transformar una cadena sin modificar el original

**Clave** `cambiar-mayusculas`
**Objetivo** Compara la cadena asignada con la que devuelve `ToUpperInvariant`.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"sol\nSOL\n","stderr":"","status":0}

```csharp
using System;

string original = "sol";
string transformada = original.ToUpperInvariant();
Console.WriteLine(original);
Console.WriteLine(transformada);
```

```bash
dotnet run --project Ejemplo.csproj
```

### object

**Clave** `object`
**Definición** `object` es el alias de `System.Object`. Una variable de ese tipo puede referirse a valores de muchos tipos distintos.
**Búsqueda** object, System.Object, tipo base, GetType, patrón de tipo
**Para recordar** Con `is string texto` compruebas el tipo del contenido y tienes acceso a los miembros de `string`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/reference-types#the-object-type

#### Reconocer el tipo contenido en object

**Clave** `reconocer-contenido`
**Objetivo** Consulta el tipo del objeto y usa su longitud solo cuando contiene texto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"String\n5\n","stderr":"","status":0}

```csharp
using System;

object dato = "texto";
Console.WriteLine(dato.GetType().Name);
if (dato is string palabra)
{
    Console.WriteLine(palabra.Length);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### var

**Clave** `var`
**Definición** `var` permite omitir el tipo de una variable local inicializada. El compilador lo deduce a partir de la expresión de inicio.
**Búsqueda** var, inferencia, variable local, tipo inferido, tipo estático
**Para recordar** El tipo inferido permanece durante la vida de la variable. Para guardar otro tipo usa otra variable o elige un tipo apropiado.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/declarations#implicitly-typed-local-variables

#### Comprobar el tipo inferido de un literal

**Clave** `inferir-entero`
**Objetivo** Cambia `4` por `4L` y observa el tipo con el que se declara la variable.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Int32\n","stderr":"","status":0}

```csharp
using System;

var unidades = 4;
Console.WriteLine(unidades.GetType().Name);
```

```bash
dotnet run --project Ejemplo.csproj
```

### const y readonly

**Clave** `const-y-readonly`
**Definición** Una constante `const` requiere un valor conocido al compilar. Un campo `readonly` se puede fijar al declararlo o en el constructor correspondiente.
**Búsqueda** const, readonly, constantes, constructor, campo
**Para recordar** Si un campo `readonly` guarda una referencia, fija qué objeto se guarda. El objeto puede seguir siendo mutable.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/readonly

#### Combinar una constante y un campo readonly

**Clave** `fijar-configuracion`
**Objetivo** Cambia el valor que recibe el constructor y observa cómo se conserva en el objeto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10\n3\n","stderr":"","status":0}

```csharp
using System;

Ajustes ajustes = new Ajustes(3);
Console.WriteLine(Ajustes.Maximo);
Console.WriteLine(ajustes.Reintentos);

sealed class Ajustes
{
    public const int Maximo = 10;
    public readonly int Reintentos;

    public Ajustes(int reintentos)
    {
        Reintentos = reintentos;
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### default

**Clave** `default`
**Definición** `default` produce el valor inicial definido para un tipo. Para `int` es cero y para una referencia es `null`.
**Búsqueda** default, valor predeterminado, default(T), inicialización, cero
**Para recordar** El literal `default` necesita que el contexto indique el tipo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/default

#### Comparar el valor predeterminado de un entero y una referencia

**Clave** `mostrar-predeterminados`
**Objetivo** Observa cómo el destino de la asignación determina ambos valores.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\nTrue\n","stderr":"","status":0}

```csharp
using System;

int cantidad = default;
string? nombre = default;
Console.WriteLine(cantidad);
Console.WriteLine(nombre is null);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Conversiones implícitas y explícitas

**Clave** `conversiones`
**Definición** Una conversión implícita se aplica sin indicar un tipo de destino en la expresión. Una conversión explícita usa un cast y puede perder datos.
**Búsqueda** conversiones implícitas, conversiones explícitas, cast, truncar, double a int, int a long
**Para recordar** Al convertir un `double` dentro de rango a `int`, se descarta la parte fraccionaria hacia cero.
**Ver también** `fundamentos/errores`, `tipos-y-variables/parse-y-tryparse`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/numeric-conversions

#### Ampliar un entero y truncar un decimal binario

**Clave** `convertir-numeros`
**Objetivo** Compara la asignación a `long` con el cast que convierte un número negativo a `int`.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"42\n-3\n","stderr":"","status":0}

```csharp
using System;

int asistentes = 42;
long registro = asistentes;
double ajuste = -3.75;
Console.WriteLine(registro);
Console.WriteLine((int)ajuste);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Parse y TryParse

**Clave** `parse-y-tryparse`
**Definición** `Parse` convierte texto y lanza una excepción si el formato o el rango son inválidos. `TryParse` devuelve un booleano y entrega el valor mediante `out`.
**Búsqueda** Parse, TryParse, int.TryParse, CultureInfo, FormatException, OverflowException, convertir texto, validación
**Para recordar** Cuando lees datos de entrada, comprueba el booleano de `TryParse` antes de usar el entero.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.int32.tryparse

#### Validar texto antes de usarlo como entero

**Clave** `convertir-texto`
**Objetivo** Compara un texto válido, uno inválido y un valor mayor que `int.MaxValue`.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"24\n24\ninválido\ninválido\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

Console.WriteLine(int.Parse("24", CultureInfo.InvariantCulture));
foreach (string texto in new[] { "24", "lote", "2147483648" })
{
    bool valido = int.TryParse(texto, NumberStyles.Integer, CultureInfo.InvariantCulture, out int numero);
    Console.WriteLine(valido ? numero.ToString(CultureInfo.InvariantCulture) : "inválido");
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Boxing y unboxing

**Clave** `boxing`
**Definición** El boxing copia un valor en un objeto al asignarlo a una referencia como `object`. El unboxing extrae el valor con el tipo compatible.
**Búsqueda** boxing, unboxing, box, cast object, tipo de valor
**Para recordar** Al extraer un entero almacenado como `object`, usa el tipo con el que se empaquetó. Haz cualquier conversión numérica después.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/types/boxing-and-unboxing

#### Separar el entero original de la copia empaquetada

**Clave** `conservar-copia-empaquetada`
**Objetivo** Cambia la variable original después de asignarla a `object` y extrae la copia.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9\n4\n","stderr":"","status":0}

```csharp
using System;

int valor = 4;
object caja = valor;
valor = 9;
int copia = (int)caja;
Console.WriteLine(valor);
Console.WriteLine(copia);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Nullable de valor

**Clave** `nullable-valor`
**Definición** `int?` es una forma de escribir `Nullable<int>`. Guarda un entero o indica que no hay valor.
**Búsqueda** Nullable<T>, int?, nullable de valor, HasValue, Value, GetValueOrDefault
**Para recordar** Usa `HasValue` antes de leer `Value`. `GetValueOrDefault` entrega el valor predeterminado cuando falta.
**Ver también** `tipos-y-variables/nullable-referencia`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/nullable-value-types

#### Leer un entero opcional sin lanzar una excepción

**Clave** `leer-entero-opcional`
**Objetivo** Observa el valor de respaldo antes de asignar un entero al nullable.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"False\n0\n5\n","stderr":"","status":0}

```csharp
using System;

int? cantidad = null;
Console.WriteLine(cantidad.HasValue);
Console.WriteLine(cantidad.GetValueOrDefault());
cantidad = 5;
Console.WriteLine(cantidad.GetValueOrDefault());
```

```bash
dotnet run --project Ejemplo.csproj
```

### Referencias anulables

**Clave** `nullable-referencia`
**Definición** `string?` indica que una referencia admite `null`. Con el análisis de nulabilidad habilitado, el compilador advierte si se accede a un miembro de una referencia que podría ser nula.
**Búsqueda** nullable, referencias anulables, string?, null, ?., ??, CS8602, NullReferenceException
**Para recordar** `?.` accede al miembro solo si hay un objeto. `??` proporciona un valor cuando el resultado es nulo.
**Nota** Las anotaciones informan al compilador. Si el programa intenta leer `Length` en una referencia nula, se produce `NullReferenceException`.
**Ver también** `tipos-y-variables/definicion`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/nullable-warnings#possible-dereference-of-null

#### Proporcionar una longitud alternativa

**Clave** `valor-alternativo`
**Objetivo** Observa la longitud de `nombre` cuando vale `null` y cuando contiene `"Ana"`.
**Archivo** `Program.cs`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `8.0`
**Requisitos** SDK .NET indicado en global.json. El proyecto fija C# 14 y activa el análisis de nulabilidad.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\n3\n","stderr":"","status":0}

```csharp
using System;

internal static class Program
{
    static void Main()
    {
        string? nombre = null;
        Console.WriteLine(nombre?.Length ?? 0);
        nombre = "Ana";
        Console.WriteLine(nombre?.Length ?? 0);
    }
}
```

```xml Ejemplo.csproj
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <LangVersion>14.0</LangVersion>
    <Nullable>enable</Nullable>
    <ImplicitUsings>disable</ImplicitUsings>
    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>
    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>
```

```bash
dotnet run --project Ejemplo.csproj
```

#### Reconocer la advertencia CS8602

**Clave** `advertencia-cs8602`
**Objetivo** Compila para localizar `CS8602` en `nombre.Length`. Sustituye la expresión por `nombre?.Length ?? 0` y recompila para comprobar que desaparece la advertencia.
**Archivo** `Program.cs`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `8.0`
**Requisitos** SDK .NET indicado en global.json. El ejemplo solo requiere compilar con el análisis de nulabilidad habilitado.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"id":"CS8602","severity":"advertencia","line":9}

```csharp
using System;

internal static class Program
{
    static void Main()
    {
        string? nombre = null;

        Console.WriteLine(nombre.Length);
    }
}
```

```xml Ejemplo.csproj
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <LangVersion>14.0</LangVersion>
    <Nullable>enable</Nullable>
    <ImplicitUsings>disable</ImplicitUsings>
    <AllowUnsafeBlocks>false</AllowUnsafeBlocks>
    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>
```

```bash
dotnet build Ejemplo.csproj
```

### dynamic

**Clave** `dynamic`
**Definición** Con `dynamic`, el compilador deja para el tiempo de ejecución la resolución de ciertas operaciones y accesos a miembros.
**Búsqueda** dynamic, resolución dinámica, runtime binder, enlace dinámico
**Para recordar** Una operación incompatible sobre `dynamic` puede fallar al ejecutar. Elige `var` si el compilador puede conocer el tipo.
**Ver también** `tipos-y-variables/var`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/reference-types#the-dynamic-type

#### Resolver una suma y un acceso en ejecución

**Clave** `resolver-operaciones`
**Objetivo** Observa cómo cambian las operaciones disponibles al guardar un entero y luego texto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9\n2\n","stderr":"","status":0}

```csharp
using System;

dynamic dato = 7;
Console.WriteLine(dato + 2);
dato = "C#";
Console.WriteLine(dato.Length);
```

```bash
dotnet run --project Ejemplo.csproj
```

## Operadores

**Clave** `operadores`

### Definición

**Clave** `definicion`
**Definición** Un operador aplica una operación a uno o más operandos. El tipo de los operandos influye en la operación y su resultado.
**Búsqueda** operadores, operandos, expresión, unario, binario, ternario
**Para recordar** Identifica los operandos y su tipo antes de leer el resultado de una expresión.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/

#### Evaluar una expresión con dos operandos

**Clave** `evaluar-expresion`
**Objetivo** Identifica el operador en la expresión y comprueba el total.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"15\n","stderr":"","status":0}

```csharp
using System;

int unidades = 3;
int precio = 5;
Console.WriteLine(unidades * precio);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Aritméticos

**Clave** `aritmeticos`
**Definición** `+`, `-`, `*`, `/` y `%` permiten sumar, restar, multiplicar, dividir y obtener el resto.
**Búsqueda** aritméticos, suma, resta, multiplicación, /, %, operador unario
**Para recordar** El signo unario `-` cambia el signo de un valor. Con dos operandos, `-` calcula una diferencia.
**Ver también** `operadores/division-y-resto`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/arithmetic-operators

#### Calcular un subtotal con un ajuste

**Clave** `calcular-subtotal`
**Objetivo** Compara el total ajustado con el cambio de signo de ese mismo valor.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"13\n-13\n","stderr":"","status":0}

```csharp
using System;

int subtotal = 3 * 5;
int total = subtotal + 2 - 4;
Console.WriteLine(total);
Console.WriteLine(-total);
```

```bash
dotnet run --project Ejemplo.csproj
```

### División entera y resto

**Clave** `division-y-resto`
**Definición** Si ambos operandos son enteros, `/` trunca el cociente hacia cero. `%` devuelve el resto, con el signo del dividendo cuando el resto es distinto de cero.
**Búsqueda** división entera, cociente entero, resto, truncamiento, %, división real
**Para recordar** Convierte uno de los operandos antes de dividir si necesitas la parte fraccionaria.
**Ver también** `tipos-y-variables/conversiones`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/arithmetic-operators#division-operator-

#### Comparar cociente entero, resto y división real

**Clave** `comparar-cocientes`
**Objetivo** Compara el resultado para un dividendo positivo y uno negativo. Observa qué cambia al convertir antes de dividir.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\n1\n-2\n-1\n2.5\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

Console.WriteLine(5 / 2);
Console.WriteLine(5 % 2);
Console.WriteLine(-5 / 2);
Console.WriteLine(-5 % 2);
Console.WriteLine(((double)5 / 2).ToString(CultureInfo.InvariantCulture));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Asignación y asignación compuesta

**Clave** `asignacion`
**Definición** `=` guarda el valor de la derecha en el destino. Una asignación compuesta como `+=` combina una operación con la escritura en el destino.
**Búsqueda** asignación, =, +=, -=, *=, /=, compound assignment
**Para recordar** `saldo += ingreso` suma el ingreso al saldo actual y guarda el total.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/assignment-operator

#### Actualizar un saldo con asignaciones compuestas

**Clave** `actualizar-saldo`
**Objetivo** Sigue el valor de `saldo` después de sumar y de dividir.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n6\n","stderr":"","status":0}

```csharp
using System;

int saldo = 8;
saldo += 4;
Console.WriteLine(saldo);
saldo /= 2;
Console.WriteLine(saldo);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Incremento y decremento

**Clave** `incremento`
**Definición** `++` y `--` cambian el operando en una unidad. El prefijo devuelve el valor actualizado y el posfijo devuelve el valor previo.
**Búsqueda** ++, --, incremento, decremento, prefijo, posfijo
**Para recordar** En `n++` y `++n` cambia la misma variable. La diferencia está en el valor de la expresión.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/arithmetic-operators#increment-operator-

#### Comparar el valor de prefijo y posfijo

**Clave** `comparar-prefijo-y-posfijo`
**Objetivo** Anota el valor leído y el valor almacenado en cada línea.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n6\n6\n5\n","stderr":"","status":0}

```csharp
using System;

int numero = 4;
Console.WriteLine(numero++);
Console.WriteLine(++numero);
Console.WriteLine(numero--);
Console.WriteLine(numero);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Comparación e igualdad

**Clave** `comparacion`
**Definición** `<`, `>`, `<=` y `>=` comparan valores. `==` y `!=` comprueban igualdad o desigualdad según el tipo.
**Búsqueda** comparación, igualdad, ==, !=, <=, >=, operadores relacionales
**Para recordar** `==` compara. `=` asigna. Las cadenas comparan su contenido con `==`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/equality-operators

#### Aplicar tres comparaciones a un contador

**Clave** `comparar-intentos`
**Objetivo** Prueba el contador en el límite para distinguir menor de igual.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\nTrue\n","stderr":"","status":0}

```csharp
using System;

int intento = 7;
Console.WriteLine(intento < 8);
Console.WriteLine(intento == 8);
Console.WriteLine(intento != 8);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Lógicos y cortocircuito

**Clave** `logicos`
**Definición** `&&` y `||` evalúan la derecha solo cuando hace falta para decidir el resultado. `!` invierte una condición.
**Búsqueda** cortocircuito, operadores lógicos, &&, ||, !, short circuit
**Para recordar** Pon la validación a la izquierda cuando protege la operación de la derecha. Con operandos booleanos, `&` y `|` evalúan ambos lados.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/boolean-logical-operators

#### Evitar una división por cero con cortocircuito

**Clave** `proteger-division`
**Objetivo** Con divisor cero, predice el resultado de cada expresión y si alcanza la división.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"False\nTrue\n","stderr":"","status":0}

```csharp
using System;

int divisor = 0;
bool permitido = divisor != 0 && 12 / divisor > 1;
bool omitido = divisor == 0 || 12 / divisor > 1;
Console.WriteLine(permitido);
Console.WriteLine(omitido);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Bits y desplazamientos

**Clave** `bits`
**Definición** `&`, `|`, `^` y `~` operan sobre bits de enteros. `<<` y `>>` desplazan esos bits.
**Búsqueda** bits, máscara, AND bit a bit, OR bit a bit, <<, >>, desplazamiento
**Para recordar** Activa un indicador con OR. Comprueba si está presente con una máscara AND.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/bitwise-and-shift-operators

#### Activar y comprobar bits con una máscara

**Clave** `probar-mascara`
**Objetivo** Combina dos indicadores y luego consulta uno. Compara ambos desplazamientos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10\nTrue\n16\n5\n","stderr":"","status":0}

```csharp
using System;

int permisos = 0b0010 | 0b1000;
Console.WriteLine(permisos);
Console.WriteLine((permisos & 0b0010) != 0);
Console.WriteLine(1 << 4);
Console.WriteLine(permisos >> 1);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Operador condicional

**Clave** `condicional`
**Definición** `condición ? valorSiCierta : valorSiFalsa` elige una expresión a partir de una condición booleana.
**Búsqueda** ?:, ternario, operador condicional, condición
**Para recordar** Solo se evalúa la rama elegida. Usa una condición legible para que el resultado se entienda de un vistazo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/conditional-operator

#### Elegir un mensaje según el inventario

**Clave** `elegir-estado`
**Objetivo** Cambia la cantidad a un valor positivo para recorrer la otra rama.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"agotado\n","stderr":"","status":0}

```csharp
using System;

int cantidad = 0;
string estado = cantidad > 0 ? "disponible" : "agotado";
Console.WriteLine(estado);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Coalescencia y acceso condicional a null

**Clave** `operadores-null`
**Definición** `?.` omite el acceso cuando la referencia es nula. `??` aporta un respaldo y `??=` asigna un valor solo si el destino contiene `null`.
**Búsqueda** coalescencia, acceso condicional a null, ??, ?., ??=, null coalescing
**Para recordar** Se pueden encadenar `?.` y `??` para obtener un valor útil aunque falte el objeto.
**Ver también** `tipos-y-variables/nullable-referencia`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/null-coalescing-operator

#### Leer y completar una cadena que puede ser nula

**Clave** `completar-valor-ausente`
**Objetivo** Observa la longitud antes y después de asignar el título de respaldo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\n2\n","stderr":"","status":0}

```csharp
using System;

string? titulo = null;
Console.WriteLine(titulo?.Length ?? 0);
titulo ??= "C#";
Console.WriteLine(titulo.Length);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Precedencia y asociatividad

**Clave** `precedencia`
**Definición** La precedencia determina qué operadores agrupan primero. La asociatividad determina cómo se agrupan operadores de la misma precedencia.
**Búsqueda** precedencia, asociatividad, orden de operaciones, paréntesis
**Para recordar** Usa paréntesis cuando quieras cambiar el agrupamiento o hacerlo evidente. La multiplicación tiene mayor precedencia que la suma.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/#operator-precedence

#### Comparar tres agrupamientos de operaciones

**Clave** `agrupar-operaciones`
**Objetivo** Calcula a mano los resultados y compara las expresiones con y sin paréntesis.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"14\n20\n2\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(2 + 3 * 4);
Console.WriteLine((2 + 3) * 4);
Console.WriteLine(12 / 3 / 2);
```

```bash
dotnet run --project Ejemplo.csproj
```

### checked y unchecked

**Clave** `overflow`
**Definición** `checked` detecta el desbordamiento de las operaciones y conversiones enteras integradas. En `unchecked` se descartan los bits que no caben.
**Búsqueda** checked, unchecked, overflow, desbordamiento, OverflowException
**Para recordar** Usa un operando variable para observar el comportamiento en ejecución. El desbordamiento de una expresión constante comprobada se detecta al compilar.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/checked-and-unchecked

#### Comparar el desbordamiento comprobado con el truncado

**Clave** `observar-desbordamiento`
**Objetivo** Compara la excepción en `checked` con el valor obtenido en `unchecked`.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"OverflowException\n-2147483648\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

int maximo = int.MaxValue;
try
{
    Console.WriteLine(checked(maximo + 1));
}
catch (OverflowException)
{
    Console.WriteLine(nameof(OverflowException));
}
Console.WriteLine(unchecked(maximo + 1).ToString(CultureInfo.InvariantCulture));
```

```bash
dotnet run --project Ejemplo.csproj
```

### is y as

**Clave** `operadores-tipo`
**Definición** `is` comprueba un patrón y puede capturar un valor del tipo probado. `as` intenta una conversión admitida a una referencia o un tipo nullable y devuelve `null` si falla.
**Búsqueda** is, as, patrón de tipo, comprobación de tipo, cast seguro
**Para recordar** Después de `as` comprueba el resultado antes de acceder a sus miembros.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/type-testing-and-cast

#### Distinguir una coincidencia de una conversión fallida

**Clave** `comprobar-y-convertir-tipo`
**Objetivo** Lee el texto mediante el patrón y comprueba qué pasa al intentar obtener una URI.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\nTrue\n","stderr":"","status":0}

```csharp
using System;

object dato = "lote";
if (dato is string texto)
{
    Console.WriteLine(texto.Length);
}
Console.WriteLine((dato as Uri) is null);
```

```bash
dotnet run --project Ejemplo.csproj
```

## Cadenas

**Clave** `cadenas`

### Definición

**Clave** `definicion`
**Definición** Una cadena guarda texto como una secuencia inmutable de unidades UTF-16.
**Búsqueda** cadenas, strings, texto, inmutabilidad, System.String
**Para recordar** Los métodos que transforman el texto devuelven otra cadena. Guarda ese resultado si vas a usarlo.
**Ver también** `tipos-y-variables/string`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/reference-types#the-string-type

#### Conservar el texto original al concatenar

**Clave** `conservar-texto`
**Objetivo** Identifica el valor de cada variable después de añadir un prefijo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Revisar\nTarea: Revisar\n","stderr":"","status":0}

```csharp
using System;

string titulo = "Revisar";
string mensaje = "Tarea: " + titulo;
Console.WriteLine(titulo);
Console.WriteLine(mensaje);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Literales y escape

**Clave** `literales`
**Definición** Las comillas dobles delimitan un literal de cadena. Dentro puedes usar escapes como `\n`, `\t` y `\\`.
**Búsqueda** literal de cadena, escape, comillas, barra inversa, salto de línea, tabulación
**Para recordar** Escribe `\\` para obtener una barra inversa y `\"` para obtener una comilla doble dentro de un literal ordinario.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/tokens/verbatim

#### Escribir una barra inversa, una comilla y un tabulador

**Clave** `escribir-escapes`
**Objetivo** Compara lo escrito en el código con los caracteres que aparecen en consola.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"datos\\ventas\n\"Ana\"\t24\n","stderr":"","status":0}

```csharp
using System;

string ruta = "datos\\ventas";
string linea = "\"Ana\"\t24";
Console.WriteLine(ruta);
Console.WriteLine(linea);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Verbatim y raw strings

**Clave** `literales-multilinea`
**Definición** Un literal verbatim conserva las barras inversas. Un literal raw puede incluir comillas y saltos de línea sin escapes ordinarios.
**Búsqueda** verbatim, raw strings, @, literal multilínea, triple comilla, cadena sin escape
**Para recordar** Las comillas del delimitador raw deben ser más numerosas que cualquier secuencia de comillas del contenido. La sangría del cierre determina la que se quita de cada línea.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/tokens/raw-string

#### Escribir una ruta y un párrafo con comillas

**Clave** `escribir-raw`
**Objetivo** Compara el literal verbatim de una línea con el raw de dos líneas.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `11.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"C:\\datos\\ventas\nLínea 1\nLínea \"2\"\n","stderr":"","status":0}

```csharp
using System;

string ruta = @"C:\datos\ventas";
string mensaje = """
    Línea 1
    Línea "2"
    """;
Console.WriteLine(ruta);
Console.WriteLine(mensaje);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Interpolación

**Clave** `interpolacion`
**Definición** Una cadena que empieza con `$` puede evaluar expresiones entre llaves e incluir sus resultados.
**Búsqueda** interpolación, cadena interpolada, formato, FormattableString.Invariant
**Para recordar** Una especificación como `F2` controla el número de decimales. Fija la cultura cuando la salida se va a comparar o intercambiar.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/tutorials/string-interpolation

#### Interpolar un total con dos decimales

**Clave** `interpolar-total`
**Objetivo** Cambia el número de unidades y conserva el formato de dos decimales.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cable: 7.50\n","stderr":"","status":0}

```csharp
using System;

string producto = "Cable";
int unidades = 3;
decimal precio = 2.5m;
Console.WriteLine(FormattableString.Invariant($"{producto}: {unidades * precio:F2}"));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Longitud e índices

**Clave** `longitud-e-indices`
**Definición** `Length` cuenta unidades UTF-16. El índice cero corresponde a la primera unidad de una cadena con contenido.
**Búsqueda** string.Length, índice, UTF-16, cadena vacía, primer carácter
**Para recordar** Antes de usar un índice, verifica que sea menor que `Length` y que no sea negativo.
**Referencia** https://learn.microsoft.com/en-us/dotnet/api/system.string.length?view=net-10.0

#### Leer los extremos y comprobar el caso vacío

**Clave** `consultar-extremos`
**Objetivo** Consulta las unidades de una palabra y compara con una cadena vacía.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\nL\nz\n0\n","stderr":"","status":0}

```csharp
using System;

string palabra = "Luz";
Console.WriteLine(palabra.Length);
Console.WriteLine(palabra[0]);
Console.WriteLine(palabra[palabra.Length - 1]);
Console.WriteLine(string.Empty.Length);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Substring y rangos

**Clave** `substring`
**Definición** `Substring(inicio, longitud)` recibe una posición y una cantidad. Un rango `inicio..fin` excluye la posición final.
**Búsqueda** Substring, rangos de texto, inicio, longitud, sección, subcadena
**Para recordar** Un intervalo vacío produce una cadena vacía. Usa posiciones que estén dentro de los límites del texto.
**Ver también** `arrays-y-tuplas/index-range`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/tutorials/ranges-indexes

#### Extraer un prefijo, un sufijo y un segmento vacío

**Clave** `extraer-segmentos`
**Objetivo** Compara el resultado de `Substring` con la sintaxis de rango.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"DOC\n24\nTrue\n","stderr":"","status":0}

```csharp
using System;

string codigo = "DOC-24";
Console.WriteLine(codigo.Substring(0, 3));
Console.WriteLine(codigo[4..]);
Console.WriteLine(codigo[0..0] == string.Empty);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Contains, StartsWith y EndsWith

**Clave** `buscar`
**Definición** `Contains` busca un fragmento en cualquier posición. `StartsWith` y `EndsWith` lo comprueban al inicio o al final.
**Búsqueda** Contains, StartsWith, EndsWith, empieza por, termina en, buscar texto
**Para recordar** Indica `StringComparison.Ordinal` en códigos y tokens cuya coincidencia debe ser exacta.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/base-types/best-practices-strings

#### Comprobar un nombre al inicio, dentro y al final

**Clave** `consultar-partes`
**Objetivo** Distingue los tres lugares de búsqueda y observa el efecto de las mayúsculas.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\nTrue\n","stderr":"","status":0}

```csharp
using System;

string archivo = "DOC-24.txt";
Console.WriteLine(archivo.Contains("24", StringComparison.Ordinal));
Console.WriteLine(archivo.StartsWith("doc", StringComparison.Ordinal));
Console.WriteLine(archivo.EndsWith(".txt", StringComparison.Ordinal));
```

```bash
dotnet run --project Ejemplo.csproj
```

### IndexOf

**Clave** `index-of`
**Definición** `IndexOf` devuelve la posición de la primera coincidencia. Si no encuentra el fragmento, devuelve `-1`.
**Búsqueda** IndexOf, posición, primera coincidencia, posición ausente, buscar índice
**Para recordar** Cero es una posición válida. Verifica `>= 0` antes de usar el resultado como índice.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.string.indexof

#### Distinguir la primera posición de una coincidencia ausente

**Clave** `localizar-coincidencia`
**Objetivo** Busca un prefijo, un separador y un texto que no aparece.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\n3\n-1\n","stderr":"","status":0}

```csharp
using System;

string codigo = "DOC-24";
Console.WriteLine(codigo.IndexOf("DOC", StringComparison.Ordinal));
Console.WriteLine(codigo.IndexOf("-", StringComparison.Ordinal));
Console.WriteLine(codigo.IndexOf("ZZ", StringComparison.Ordinal));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Replace

**Clave** `replace`
**Definición** `Replace` devuelve una cadena en la que se sustituyen las coincidencias encontradas.
**Búsqueda** Replace, sustituir, reemplazar, coincidencias, inmutable
**Para recordar** Guarda el resultado. La variable original sigue apuntando a la cadena anterior.
**Referencia** https://learn.microsoft.com/en-us/dotnet/api/system.string.replace?view=net-10.0

#### Reemplazar separadores sin modificar el original

**Clave** `sustituir-separador`
**Objetivo** Observa cómo se cambian los dos guiones a la vez.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"lote-07-azul\nlote/07/azul\n","stderr":"","status":0}

```csharp
using System;

string codigo = "lote-07-azul";
string ruta = codigo.Replace('-', '/');
Console.WriteLine(codigo);
Console.WriteLine(ruta);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Split y Join

**Clave** `split-y-join`
**Definición** `Split` separa el texto en partes. `Join` intercala un separador entre los elementos y devuelve una cadena.
**Búsqueda** Split, Join, separar texto, delimitador, StringSplitOptions, partes vacías
**Para recordar** Combina `TrimEntries` y `RemoveEmptyEntries` si los campos vacíos y los espacios de borde no forman parte del dato.
**Referencia** https://learn.microsoft.com/en-us/dotnet/api/system.stringsplitoptions?view=net-10.0

#### Separar y volver a unir nombres

**Clave** `recomponer-lista`
**Objetivo** Comprueba el número de nombres que queda después de limpiar los vacíos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\nAna / Luis / Eva\n","stderr":"","status":0}

```csharp
using System;

string lista = " Ana, , Luis ,Eva,";
string[] nombres = lista.Split(',', StringSplitOptions.TrimEntries | StringSplitOptions.RemoveEmptyEntries);
Console.WriteLine(nombres.Length);
Console.WriteLine(string.Join(" / ", nombres));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Trim y espacios

**Clave** `trim`
**Definición** `Trim` elimina los espacios en blanco de los extremos. `TrimStart` aplica el recorte al inicio y `TrimEnd` al final.
**Búsqueda** Trim, TrimStart, TrimEnd, espacios, extremos, limpiar entradas
**Para recordar** Después de recortar, una cadena compuesta solo por espacios puede quedar vacía.
**Referencia** https://learn.microsoft.com/en-us/dotnet/api/system.string.trim?view=net-10.0

#### Recortar espacios exteriores y conservar el interior

**Clave** `limpiar-extremos`
**Objetivo** Usa los corchetes para ver qué espacios siguen presentes.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"[Ana María]\n0\n","stderr":"","status":0}

```csharp
using System;

string nombre = "  Ana María  ";
Console.WriteLine($"[{nombre.Trim()}]");
Console.WriteLine("   ".Trim().Length);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Comparación ordinal y cultural

**Clave** `comparacion`
**Definición** La comparación ordinal usa el valor de las unidades de texto. Las comparaciones culturales aplican las reglas de ordenación de una cultura.
**Búsqueda** StringComparison.Ordinal, StringComparison.OrdinalIgnoreCase, cultura, comparar texto, InvariantCulture
**Para recordar** Para identificadores y formatos técnicos elige una comparación ordinal explícita. Para ordenación lingüística, elige la cultura apropiada.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/base-types/best-practices-strings

#### Comparar por unidades de texto o por reglas culturales

**Clave** `comparar-criterios`
**Objetivo** Compara el orden de una minúscula y una mayúscula con los dos criterios.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nTrue\nTrue\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(string.Compare("a", "B", StringComparison.Ordinal) > 0);
Console.WriteLine(string.Compare("a", "B", StringComparison.InvariantCulture) < 0);
Console.WriteLine(string.Equals("DOC", "doc", StringComparison.OrdinalIgnoreCase));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Formato de valores

**Clave** `formato`
**Definición** Una cadena de formato controla cómo se representa un valor como texto. El valor almacenado conserva su tipo y su precisión.
**Búsqueda** ToString, formato, F2, D4, CultureInfo.InvariantCulture, decimales
**Para recordar** `F2` muestra dos lugares decimales. `D4` da al entero un mínimo de cuatro dígitos.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/base-types/standard-numeric-format-strings

#### Dar formato reproducible a un importe y un número de lote

**Clave** `formatear-valores`
**Objetivo** Compara el formato de punto fijo con el formato entero que añade ceros a la izquierda.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1250.50\n0023\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

decimal importe = 1250.5m;
Console.WriteLine(importe.ToString("F2", CultureInfo.InvariantCulture));
Console.WriteLine(23.ToString("D4", CultureInfo.InvariantCulture));
```

```bash
dotnet run --project Ejemplo.csproj
```

### StringBuilder

**Clave** `string-builder`
**Definición** `StringBuilder` acumula texto en un búfer mutable. `ToString()` devuelve el contenido como cadena.
**Búsqueda** StringBuilder, Append, ToString, construir texto, concatenar en un bucle
**Para recordar** Úsalo cuando vayas a hacer muchas modificaciones o a añadir fragmentos de forma repetida.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/base-types/stringbuilder

#### Construir un rótulo en varios pasos

**Clave** `acumular-fragmentos`
**Objetivo** Añade un fragmento y vuelve a obtener el texto completo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Lote 24 disponible\n","stderr":"","status":0}

```csharp
using System;
using System.Text;

var texto = new StringBuilder("Lote ");
texto.Append(24);
texto.Append(" disponible");
Console.WriteLine(texto.ToString());
```

```bash
dotnet run --project Ejemplo.csproj
```

## Control de flujo

**Clave** `control-de-flujo`

### Definición

**Clave** `definicion`
**Definición** El control de flujo decide qué instrucciones se ejecutan, cuántas veces se repiten y cuándo terminan.
**Búsqueda** control de flujo, secuencia, condición, bucle, selección
**Para recordar** Empieza por identificar la condición, el bloque que puede ejecutarse y el punto en que continúa el programa.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/selection-statements

#### Seguir el orden antes y después de una condición

**Clave** `seguir-ejecucion`
**Objetivo** Cambia la condición y observa qué línea puede omitirse.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Inicio\nProcesar\nFin\n","stderr":"","status":0}

```csharp
using System;

bool disponible = true;
Console.WriteLine("Inicio");
if (disponible)
{
    Console.WriteLine("Procesar");
}
Console.WriteLine("Fin");
```

```bash
dotnet run --project Ejemplo.csproj
```

### if y else

**Clave** `if-else`
**Definición** `if` ejecuta un bloque si la condición es cierta. `else` ejecuta el bloque alternativo si la condición es falsa.
**Búsqueda** if, else, else if, condición, bifurcación
**Para recordar** En una cadena `if / else if / else` se ejecuta la primera rama cuya condición se cumple, o la última si ninguna se cumple.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/selection-statements

#### Clasificar una cantidad según su signo

**Clave** `clasificar-cantidad`
**Objetivo** Cambia el cero a un número negativo y a uno positivo para recorrer las otras ramas.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cero\n","stderr":"","status":0}

```csharp
using System;

int cantidad = 0;
if (cantidad < 0)
{
    Console.WriteLine("Negativa");
}
else if (cantidad == 0)
{
    Console.WriteLine("Cero");
}
else
{
    Console.WriteLine("Positiva");
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### switch

**Clave** `switch`
**Definición** `switch` selecciona un bloque según el valor o patrón que coincida. El caso `default` sirve para valores no reconocidos.
**Búsqueda** switch, case, default, selección, patrones
**Para recordar** Un `break` al final de la rama sale del `switch`. También se puede terminar la rama mediante `return` cuando corresponda.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/selection-statements#the-switch-statement

#### Elegir una acción según el estado de una tarea

**Clave** `mostrar-estado`
**Objetivo** Cambia el estado por uno desconocido para observar la rama `default`.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Revisar\n","stderr":"","status":0}

```csharp
using System;

string estado = "pendiente";
switch (estado)
{
    case "pendiente":
        Console.WriteLine("Revisar");
        break;
    case "completada":
        Console.WriteLine("Archivar");
        break;
    default:
        Console.WriteLine("Estado desconocido");
        break;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### while

**Clave** `while`
**Definición** `while` comprueba una condición antes de cada vuelta. Si la condición inicial es falsa, el cuerpo no se ejecuta.
**Búsqueda** while, bucle, EOF, Console.ReadLine, repetir mientras, sumar entrada
**Para recordar** Al leer de un flujo, deja que `null` termine el bucle. Una línea inválida se puede saltar sin abandonar las demás.
**Ver también** `fundamentos/entrada-consola`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/iteration-statements#the-while-statement

#### Sumar enteros hasta el fin de la entrada

**Clave** `sumar-hasta-fin`
**Objetivo** Envía dos números y una línea inválida. La suma incluye el valor negativo y el programa termina cuando se cierra la entrada.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Entrada** "5\n?\n-2\n"
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

int suma = 0;
while (Console.ReadLine() is string linea)
{
    if (int.TryParse(linea, NumberStyles.Integer, CultureInfo.InvariantCulture, out int numero))
    {
        suma += numero;
    }
}
Console.WriteLine(suma);
```

```bash
printf '%s\n' '5' '?' '-2' | dotnet run --project Ejemplo.csproj
```

### do while

**Clave** `do-while`
**Definición** `do while` ejecuta el cuerpo y después evalúa la condición para decidir si repite.
**Búsqueda** do while, condición al final, al menos una vez, bucle poscondicional
**Para recordar** Usa `do while` cuando debas intentar la acción una vez antes de decidir si hace falta otra vuelta.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/iteration-statements#the-do-statement

#### Ejecutar una comprobación con la condición inicial falsa

**Clave** `comprobar-una-vez`
**Objetivo** Observa cuántas veces se imprime la comprobación con el contador inicial en cero.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Comprobado\n","stderr":"","status":0}

```csharp
using System;

int pendientes = 0;
do
{
    Console.WriteLine("Comprobado");
    if (pendientes > 0)
    {
        pendientes--;
    }
}
while (pendientes > 0);
```

```bash
dotnet run --project Ejemplo.csproj
```

### for

**Clave** `for`
**Definición** `for` reúne la inicialización, la condición y la actualización de un bucle en una sola cabecera.
**Búsqueda** for, contador, inicialización, incremento, iteración
**Para recordar** Con `i < límite` se puede contar desde cero hasta la posición anterior al límite.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/iteration-statements#the-for-statement

#### Contar tres turnos desde cero

**Clave** `enumerar-turnos`
**Objetivo** Identifica la primera iteración, la actualización y el valor que deja falsa la condición.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\n1\n2\n","stderr":"","status":0}

```csharp
using System;

for (int i = 0; i < 3; i++)
{
    Console.WriteLine(i);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### foreach

**Clave** `foreach`
**Definición** `foreach` recorre los elementos de una secuencia y entrega uno en cada vuelta.
**Búsqueda** foreach, recorrer, elemento, enumeración, secuencia
**Para recordar** Elige `foreach` si necesitas cada elemento. Usa un índice cuando la posición forme parte del cálculo.
**Ver también** `arrays-y-tuplas/recorrido`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/iteration-statements#the-foreach-statement

#### Recorrer las unidades de una palabra

**Clave** `recorrer-letras`
**Objetivo** Compara el orden de la palabra con el orden en que se imprimen sus letras.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"A\nn\na\n","stderr":"","status":0}

```csharp
using System;

string nombre = "Ana";
foreach (char letra in nombre)
{
    Console.WriteLine(letra);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### break y continue

**Clave** `break-continue`
**Definición** `break` sale del bucle más cercano. `continue` omite el resto de la vuelta actual y continúa con la siguiente.
**Búsqueda** break, continue, salir del bucle, saltar, iteración
**Para recordar** Usa `continue` para saltar un dato y `break` cuando ya no debas examinar más datos.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/jump-statements

#### Omitir una posición y detener el recorrido en otra

**Clave** `omitir-y-detener`
**Objetivo** Determina por qué primero falta un número y luego desaparecen todos los siguientes.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\n2\n3\n","stderr":"","status":0}

```csharp
using System;

for (int i = 0; i < 6; i++)
{
    if (i == 1) continue;
    if (i == 4) break;
    Console.WriteLine(i);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### return y goto

**Clave** `transferencia`
**Definición** `return` termina la llamada actual y puede devolver un valor. `goto` transfiere el control a una etiqueta dentro del alcance permitido.
**Búsqueda** return, goto, etiqueta, transferencia de control, salida anticipada
**Para recordar** Una salida temprana puede resolver un caso inválido. Para una decisión ordinaria, un `if` o un `switch` suele dejar más claro el recorrido.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/jump-statements

#### Retornar de inmediato o continuar desde una etiqueta

**Clave** `comparar-transferencias`
**Objetivo** Sigue las dos llamadas y localiza en qué momento vuelve el control al código principal.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Inválida\nCompleta\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Revisar(-1));
Console.WriteLine(Revisar(2));

static string Revisar(int cantidad)
{
    if (cantidad < 0) return "Inválida";
    if (cantidad == 2) goto Completa;
    return "Pendiente";

Completa:
    return "Completa";
}
```

```bash
dotnet run --project Ejemplo.csproj
```

## Métodos

**Clave** `metodos`

### Definición

**Clave** `definicion`
**Definición** Un método agrupa instrucciones bajo un nombre. Sus parámetros describen las entradas y su tipo de retorno indica qué valor entrega.
**Búsqueda** método, función, llamada, argumento, parámetro, retorno
**Para recordar** Un argumento es el valor de una llamada. Un parámetro es el nombre que usa la implementación para recibirlo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/methods

#### Llamar dos veces a un método con argumentos distintos

**Clave** `llamar-metodo`
**Objetivo** Compara el resultado de ambas llamadas a la misma implementación.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5\n11\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Sumar(2, 3));
Console.WriteLine(Sumar(7, 4));

static int Sumar(int izquierda, int derecha)
{
    return izquierda + derecha;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Firma y retorno

**Clave** `firma`
**Definición** La firma de un método distingue su nombre y la forma de sus parámetros. El retorno indica qué entrega la llamada y no basta por sí solo para crear una sobrecarga.
**Búsqueda** firma, retorno, void, return, tipo de retorno, nombre de método
**Para recordar** `void` indica que la llamada no produce un valor. Un método con retorno `int` debe entregar un entero o terminar sin devolver normalmente.
**Ver también** `arrays-y-tuplas/recorrido`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/methods

#### Separar un cálculo de un método de salida

**Clave** `devolver-y-mostrar`
**Objetivo** Localiza el retorno del cálculo y observa dónde se escribe en consola.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

```csharp
using System;

Mostrar(CalcularTotal(3, 4));

static int CalcularTotal(int unidades, int precio)
{
    return unidades * precio;
}

static void Mostrar(int total)
{
    Console.WriteLine(total);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Parámetros por valor

**Clave** `parametros-valor`
**Definición** Por defecto un método recibe una copia del valor pasado. Si ese valor es una referencia, la copia puede apuntar al mismo objeto.
**Búsqueda** paso por valor, parámetros por valor, copia, referencia copiada
**Para recordar** Reasignar un parámetro ordinario no reasigna la variable del llamador. Cambiar el objeto compartido sí puede observarse fuera del método.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/method-parameters

#### Modificar una copia sin cambiar el entero del llamador

**Clave** `observar-copia`
**Objetivo** Observa el valor dentro del método y el que conserva la variable original.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8\n4\n","stderr":"","status":0}

```csharp
using System;

int unidades = 4;
DuplicarCopia(unidades);
Console.WriteLine(unidades);

static void DuplicarCopia(int valor)
{
    valor *= 2;
    Console.WriteLine(valor);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### ref, out e in

**Clave** `parametros-referencia`
**Definición** `ref` permite leer y cambiar la variable del llamador. `out` obliga al método a asignarla. `in` permite leerla mediante una referencia de solo lectura.
**Búsqueda** ref out in, ref, out, in, pasar por referencia, asignación de salida
**Para recordar** Inicializa la variable antes de pasarla con `ref` o `in`. Para `out`, comprueba el resultado del método antes de usar la salida.
**Ver también** `tipos-y-variables/parse-y-tryparse`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/method-parameters

#### Actualizar con ref, validar con out y leer con in

**Clave** `mover-valores`
**Objetivo** Compara los valores antes y después de normalizar. Observa qué ocurre al intentar leer un entero válido y otro inválido.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"8\nTrue\n15\n8\nFalse\n0\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

int cantidad = 4;
Duplicar(ref cantidad);
Console.WriteLine(cantidad);

bool valido = Leer("15", out int leido);
Console.WriteLine(valido);
Console.WriteLine(leido);
Console.WriteLine(SoloLectura(in cantidad));

valido = Leer("lote", out leido);
Console.WriteLine(valido);
Console.WriteLine(leido);

static void Duplicar(ref int valor) => valor *= 2;
static int SoloLectura(in int valor) => valor;
static bool Leer(string texto, out int valor) =>
    int.TryParse(texto, NumberStyles.Integer, CultureInfo.InvariantCulture, out valor);
```

```bash
dotnet run --project Ejemplo.csproj
```

### params

**Clave** `params`
**Definición** `params` acepta una lista de argumentos de un mismo tipo en el último parámetro. Un caso habitual usa `params int[]`.
**Búsqueda** params, cantidad variable de argumentos, argumentos variables, params int[]
**Para recordar** La llamada puede no proporcionar ningún elemento. El método debe decidir qué hacer con la colección vacía.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/method-parameters#params-modifier

#### Sumar varios argumentos o una lista vacía

**Clave** `sumar-lista-variable`
**Objetivo** Compara una llamada con tres enteros con otra sin argumentos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10\n0\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Sumar(2, 3, 5));
Console.WriteLine(Sumar());

static int Sumar(params int[] numeros)
{
    int suma = 0;
    foreach (int numero in numeros)
    {
        suma += numero;
    }
    return suma;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Parámetros opcionales y nombrados

**Clave** `parametros-opcionales`
**Definición** Un parámetro opcional tiene un valor predeterminado. Un argumento nombrado indica explícitamente qué parámetro recibe el valor.
**Búsqueda** parámetros opcionales, argumentos nombrados, valor por defecto, argumentos con nombre
**Para recordar** Usa nombres cuando aclaren el significado de un argumento o permitan omitir un parámetro opcional anterior.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/named-and-optional-arguments

#### Omitir un parámetro y nombrar otro

**Clave** `usar-opcionales`
**Objetivo** Compara la llamada que conserva todos los valores predeterminados con la que cambia la etiqueta.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3 piezas en A\n3 cables en A\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Describir(3));
Console.WriteLine(Describir(3, etiqueta: "cables"));

static string Describir(int cantidad, string ubicacion = "A", string etiqueta = "piezas")
{
    return $"{cantidad} {etiqueta} en {ubicacion}";
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Sobrecarga

**Clave** `sobrecarga`
**Definición** Una sobrecarga permite usar el mismo nombre de método con distintas listas de parámetros. El compilador selecciona la llamada aplicable.
**Búsqueda** sobrecarga, overload, resolución de sobrecarga, métodos, parámetros
**Para recordar** Cambiar solo el tipo de retorno no crea otra sobrecarga. Usa entradas que distingan cuál debe ejecutarse.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/methods

#### Elegir una sobrecarga por el tipo de argumento

**Clave** `elegir-sobrecarga`
**Objetivo** Compara qué método recibe un entero y cuál recibe una cadena.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Número 24\nTexto Ana\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Etiquetas.Describir(24));
Console.WriteLine(Etiquetas.Describir("Ana"));

static class Etiquetas
{
    public static string Describir(int valor) => $"Número {valor}";
    public static string Describir(string valor) => $"Texto {valor}";
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Métodos estáticos

**Clave** `static`
**Definición** Un método `static` pertenece al tipo y se puede llamar sin crear una instancia. Para usar datos de una instancia, necesita recibirla o tener acceso a ella.
**Búsqueda** static, método estático, método de tipo, método sin instancia
**Para recordar** Llama a un método estático por el nombre del tipo cuando esté definido en otro tipo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/static

#### Llamar un método estático por el nombre de su tipo

**Clave** `invocar-estatico`
**Objetivo** Cambia el número enviado al método sin crear un objeto de la clase.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"700\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Unidades.ACentavos(7));

static class Unidades
{
    public static int ACentavos(int unidades) => unidades * 100;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Funciones locales

**Clave** `funciones-locales`
**Definición** Una función local se declara dentro de otro bloque y solo se puede llamar desde el alcance habilitado por esa declaración.
**Búsqueda** funciones locales, local functions, captura, alcance
**Para recordar** Una función local sin `static` puede usar variables del bloque que la contiene. Con `static` debes pasarle el dato que necesita.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/local-functions

#### Usar una función local que lee un límite

**Clave** `capturar-umbral`
**Objetivo** Cambia el límite entre dos llamadas y observa qué valor consulta la función.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\n","stderr":"","status":0}

```csharp
using System;

int minimo = 5;
Console.WriteLine(SuperaMinimo(6));
minimo = 8;
Console.WriteLine(SuperaMinimo(6));

bool SuperaMinimo(int valor) => valor > minimo;
```

```bash
dotnet run --project Ejemplo.csproj
```

### Miembros con cuerpo de expresión

**Clave** `expression-body`
**Definición** Un cuerpo de expresión define un miembro sencillo con `=>` y una expresión. En métodos con retorno, la expresión calcula el valor devuelto.
**Búsqueda** expression body, =>, cuerpo de expresión, método de una línea
**Para recordar** Usa un bloque si necesitas varias instrucciones o si la expresión deja de ser clara.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/statements-expressions-operators/expression-bodied-members

#### Definir un cálculo con un cuerpo de expresión

**Clave** `expresar-doble`
**Objetivo** Predice el valor que devuelve la expresión sin introducir una variable intermedia.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Triplicar(4));

static int Triplicar(int numero) => numero * 3;
```

```bash
dotnet run --project Ejemplo.csproj
```

### Recursividad

**Clave** `recursividad`
**Definición** Un método recursivo se llama a sí mismo con un problema más pequeño. Un caso base devuelve directamente un resultado.
**Búsqueda** recursividad, caso base, pila, llamada recursiva, suma recursiva
**Para recordar** Comprueba que cada llamada se acerca al caso base y valida el dominio. Para entradas muy grandes, considera una iteración.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/methods

#### Sumar recursivamente con caso base y dominio explícito

**Clave** `sumar-hasta-cero`
**Objetivo** Prueba los casos cero, uno, una entrada pequeña positiva y una entrada fuera del dominio.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"0\n1\n15\nFuera de dominio\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(SumarHasta(0));
Console.WriteLine(SumarHasta(1));
Console.WriteLine(SumarHasta(5));
try
{
    Console.WriteLine(SumarHasta(-1));
}
catch (ArgumentOutOfRangeException)
{
    Console.WriteLine("Fuera de dominio");
}

static int SumarHasta(int numero)
{
    if (numero < 0) throw new ArgumentOutOfRangeException(nameof(numero));
    if (numero == 0) return 0;
    return numero + SumarHasta(numero - 1);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

## Arrays y tuplas

**Clave** `arrays-y-tuplas`

### Definición

**Clave** `definicion`
**Definición** Un array contiene una cantidad fija de elementos de un mismo tipo. Una tupla agrupa un número pequeño de valores que pueden tener tipos distintos.
**Búsqueda** arrays, tuplas, arreglo, colección de longitud fija, valores agrupados
**Para recordar** El array deja cambiar sus elementos. La tupla sirve para agrupar valores y dar nombre a sus posiciones.
**Ver también** `arrays-y-tuplas/recorrido`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/arrays

#### Guardar posiciones en un array y datos distintos en una tupla

**Clave** `comparar-agrupaciones`
**Objetivo** Compara el acceso por índice con el acceso por nombre al elemento de la tupla.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\nCable\n","stderr":"","status":0}

```csharp
using System;

int[] posiciones = { 7, 11 };
(string Nombre, int Codigo) lote = ("Cable", 7);
Console.WriteLine(posiciones[0]);
Console.WriteLine(lote.Nombre);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Array unidimensional

**Clave** `array`
**Definición** Un array unidimensional tiene un solo índice. La primera posición es cero y la última es `Length - 1` si hay elementos.
**Búsqueda** array unidimensional, arreglo, índice, Length, asignar elemento
**Para recordar** Cambiar un elemento conserva el tamaño del array. Para un tamaño distinto se necesita otro array.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/arrays

#### Cambiar el primer elemento de un array

**Clave** `actualizar-elemento`
**Objetivo** Compara el contenido original con la primera posición después de cambiarla.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"bajo\nmínimo\n3\n","stderr":"","status":0}

```csharp
using System;

string[] niveles = { "bajo", "medio", "alto" };
Console.WriteLine(niveles[0]);
niveles[0] = "mínimo";
Console.WriteLine(niveles[0]);
Console.WriteLine(niveles.Length);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Length y recorrido

**Clave** `recorrido`
**Definición** `Length` indica cuántos elementos contiene el array. Un recorrido puede leerlos por índice con `for` o recibir cada valor con `foreach`.
**Búsqueda** Length, recorrer array, contar tareas, conteo de tareas, conteo tareas, completadas y pendientes, gestor de tareas, array vacío
**Para recordar** Con `for`, limita el índice con `i < Length`. Para contar, inicia el acumulador en cero y aumenta solo cuando se cumple la condición.
**Ver también** `control-de-flujo/foreach`, `metodos/firma`, `herencia-e-interfaces/composicion`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/arrays

#### Recorrer un array por posición y acumular la suma

**Clave** `sumar-elementos`
**Objetivo** Calcula la suma y la longitud con un bucle cuyo límite viene del propio array.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\n5\n","stderr":"","status":0}

```csharp
using System;

int[] valores = { 4, 1, 0 };
int suma = 0;
for (int i = 0; i < valores.Length; i++)
{
    suma += valores[i];
}
Console.WriteLine(valores.Length);
Console.WriteLine(suma);
```

```bash
dotnet run --project Ejemplo.csproj
```

#### Contar las tareas completadas y pendientes

**Clave** `contar-tareas`
**Objetivo** Usa los seis estados de la semilla y compara con tres bordes. Cambia un estado y verifica que el total de completadas y pendientes sigue siendo la longitud del array.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Semilla: 2 completadas, 4 pendientes\nVacío: 0 completadas, 0 pendientes\nTodas completadas: 2 completadas, 0 pendientes\nTodas pendientes: 0 completadas, 2 pendientes\n","stderr":"","status":0}

```csharp
using System;

bool[] tareas = { false, true, false, false, true, false };
MostrarResumen("Semilla", tareas);
MostrarResumen("Vacío", Array.Empty<bool>());
MostrarResumen("Todas completadas", new[] { true, true });
MostrarResumen("Todas pendientes", new[] { false, false });

static void MostrarResumen(string caso, bool[] estados)
{
    int completadas = ContarCompletadas(estados);
    int pendientes = estados.Length - completadas;
    Console.WriteLine($"{caso}: {completadas} completadas, {pendientes} pendientes");
}

static int ContarCompletadas(bool[] estados)
{
    int total = 0;
    foreach (bool completada in estados)
    {
        if (completada)
        {
            total++;
        }
    }
    return total;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Array multidimensional

**Clave** `matrices`
**Definición** Un array rectangular `T[,]` guarda una cuadrícula. Todas sus filas tienen el mismo número de columnas.
**Búsqueda** matriz, array multidimensional, array rectangular, GetLength, filas y columnas
**Para recordar** `GetLength(0)` obtiene el tamaño de la primera dimensión. `Length` cuenta todos los elementos de todas las dimensiones.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/arrays

#### Consultar dimensiones y una celda de una matriz

**Clave** `leer-cuadricula`
**Objetivo** Comprueba el número de filas, el número de columnas y la celda de fila uno y columna cero.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\n3\n6\n5\n","stderr":"","status":0}

```csharp
using System;

int[,] tabla = { { 2, 3, 4 }, { 5, 6, 7 } };
Console.WriteLine(tabla.GetLength(0));
Console.WriteLine(tabla.GetLength(1));
Console.WriteLine(tabla.Length);
Console.WriteLine(tabla[1, 0]);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Array dentado

**Clave** `jagged-array`
**Definición** Un array dentado `T[][]` contiene arrays como elementos. Cada array interior puede tener una longitud diferente.
**Búsqueda** array dentado, jagged array, filas irregulares, arrays dentro de arrays
**Para recordar** `filas[i].Length` da la longitud de esa fila. Usa dos accesos separados para leer una celda.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/arrays

#### Consultar dos filas de diferente longitud

**Clave** `recorrer-filas-dispares`
**Objetivo** Observa cómo el tamaño de la primera fila difiere del de la segunda.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1\n3\n8\n","stderr":"","status":0}

```csharp
using System;

int[][] filas = { new[] { 2 }, new[] { 4, 6, 8 } };
Console.WriteLine(filas[0].Length);
Console.WriteLine(filas[1].Length);
Console.WriteLine(filas[1][2]);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Índices y rangos

**Clave** `index-range`
**Definición** `^1` empieza a contar desde el último elemento. Un rango como `1..^1` describe una sección con el extremo final excluido.
**Búsqueda** índices y rangos, Index, Range, ^1, ^0, slice, copiar segmento
**Para recordar** `^0` señala el final que ya queda fuera de los elementos. Un rango sobre un array crea otro array con la sección.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/tutorials/ranges-indexes

#### Extraer una sección y comprobar que es una copia

**Clave** `copiar-segmento`
**Objetivo** Cambia la sección extraída y verifica que la posición original sigue igual.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"13\n9\n99\n","stderr":"","status":0}

```csharp
using System;

int[] valores = { 7, 9, 11, 13 };
int[] centro = valores[1..^1];
centro[0] = 99;
Console.WriteLine(valores[^1]);
Console.WriteLine(valores[1]);
Console.WriteLine(centro[0]);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Array.Sort y Array.Reverse

**Clave** `ordenar`
**Definición** `Array.Sort` ordena el array que recibe. `Array.Reverse` invierte el orden de ese mismo array.
**Búsqueda** Array.Sort, Array.Reverse, ordenar array, orden ascendente, invertir
**Para recordar** Para conservar la secuencia original, crea una copia antes de ordenarla o invertirla.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.array.sort

#### Ordenar un array y después invertir el orden

**Clave** `ordenar-e-invertir`
**Objetivo** Compara los dos órdenes que toma el mismo array.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1,2,3\n3,2,1\n","stderr":"","status":0}

```csharp
using System;

int[] valores = { 3, 1, 2 };
Array.Sort(valores);
Console.WriteLine(string.Join(",", valores));
Array.Reverse(valores);
Console.WriteLine(string.Join(",", valores));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Copia y redimensionamiento

**Clave** `copia`
**Definición** `Array.Copy` copia elementos a otro array. `Array.Resize` cambia la variable pasada por `ref` para señalar un array con el tamaño solicitado.
**Búsqueda** Array.Copy, Array.Resize, clonar, redimensionar, copia superficial
**Para recordar** Al ampliar un array con `Resize`, los elementos nuevos reciben el valor predeterminado. Otras referencias siguen apuntando al array anterior.
**Referencia** https://learn.microsoft.com/en-us/dotnet/api/system.array.resize?view=net-10.0

#### Copiar valores y ampliar sin cambiar el array anterior

**Clave** `copiar-y-ampliar`
**Objetivo** Observa que la copia conserva sus posiciones y que los nuevos enteros empiezan en cero.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5,7\n8,7,0\n","stderr":"","status":0}

```csharp
using System;

int[] original = { 5, 7 };
int[] copia = new int[original.Length];
Array.Copy(original, copia, original.Length);
Array.Resize(ref copia, 3);
copia[0] = 8;
Console.WriteLine(string.Join(",", original));
Console.WriteLine(string.Join(",", copia));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Collection expressions

**Clave** `collection-expressions`
**Definición** Una expresión de colección como `[1, 2]` crea una colección según el tipo que espera el contexto. `..` incorpora los elementos de otra secuencia.
**Búsqueda** collection expressions, expresiones de colección, spread, [], C# 12
**Para recordar** En `int[] datos = []` el lado izquierdo fija el tipo. Sin un tipo de destino, `var datos = [1, 2]` no se puede inferir.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/collection-expressions

#### Combinar valores y crear un array vacío con corchetes

**Clave** `combinar-elementos`
**Objetivo** Comprueba el orden de la expansión y la longitud del array vacío.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `12.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1,2,3\n0\n","stderr":"","status":0}

```csharp
using System;

int[] inicio = [1, 2];
int[] completo = [..inicio, 3];
int[] vacio = [];
Console.WriteLine(string.Join(",", completo));
Console.WriteLine(vacio.Length);
```

```bash
dotnet run --project Ejemplo.csproj
```

### ValueTuple y deconstrucción

**Clave** `tuplas`
**Definición** Las tuplas de C# usan `ValueTuple` y permiten agrupar varios valores con nombres opcionales. La deconstrucción asigna cada posición a una variable.
**Búsqueda** ValueTuple, tupla, deconstrucción, varios resultados, tupla con nombres
**Para recordar** Da nombres a los elementos cuando el orden no baste para entenderlos. Una tupla es un tipo de valor.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/value-tuples

#### Leer por nombre y deconstruir una tupla

**Clave** `deconstruir-lote`
**Objetivo** Compara el acceso a `Cantidad` con las variables que salen de la deconstrucción.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\nCarpeta: 3\n","stderr":"","status":0}

```csharp
using System;

(string Nombre, int Cantidad) lote = ("Carpeta", 3);
Console.WriteLine(lote.Cantidad);
var (nombre, cantidad) = lote;
Console.WriteLine($"{nombre}: {cantidad}");
```

```bash
dotnet run --project Ejemplo.csproj
```

## Clases y objetos

**Clave** `clases-y-objetos`

### Definición

**Clave** `definicion`
**Definición** Una clase define un tipo con datos y operaciones. Un objeto es una instancia de ese tipo.
**Búsqueda** clase, objeto, instancia, POO, tipo de referencia
**Para recordar** Las instancias pueden guardar estados distintos aunque compartan el mismo diseño.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/object-oriented/

#### Comparar dos objetos de la misma clase

**Clave** `observar-instancias`
**Objetivo** Crea dos lotes y comprueba que cada uno conserva su cantidad.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\n3\n","stderr":"","status":0}

```csharp
using System;

Lote cable = new Lote { Cantidad = 7 };
Lote sensor = new Lote { Cantidad = 3 };
Console.WriteLine(cable.Cantidad);
Console.WriteLine(sensor.Cantidad);

sealed class Lote
{
    public int Cantidad { get; set; }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### class y new

**Clave** `class`
**Definición** `class` declara un tipo de referencia. `new` crea una instancia y ejecuta el constructor aplicable.
**Búsqueda** class, new, objeto, instanciar, identidad
**Para recordar** Dos llamadas a `new` pueden producir objetos distintos con datos iguales.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/classes

#### Crear dos objetos y comparar sus referencias

**Clave** `crear-objetos`
**Objetivo** Compara un alias del primer objeto con una segunda instancia.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\n","stderr":"","status":0}

```csharp
using System;

Caja primera = new Caja();
Caja alias = primera;
Caja segunda = new Caja();
Console.WriteLine(ReferenceEquals(primera, alias));
Console.WriteLine(ReferenceEquals(primera, segunda));

sealed class Caja { }
```

```bash
dotnet run --project Ejemplo.csproj
```

### Campos

**Clave** `campos`
**Definición** Un campo guarda datos directamente en la instancia o en el tipo si es estático.
**Búsqueda** campo, fields, variable miembro, estado privado
**Para recordar** Un campo privado queda accesible al código del tipo que lo declara.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/class

#### Guardar un contador en un campo privado

**Clave** `guardar-contador`
**Objetivo** Comprueba cómo dos llamadas modifican el estado de la misma instancia.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\n","stderr":"","status":0}

```csharp
using System;

Contador contador = new Contador();
contador.Aumentar();
contador.Aumentar();
Console.WriteLine(contador.Leer());

sealed class Contador
{
    private int total;
    public void Aumentar() => total++;
    public int Leer() => total;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Propiedades y accesores

**Clave** `propiedades`
**Definición** Una propiedad expone un valor mediante accesores. `get` lo lee y `set` recibe el valor solicitado mediante `value`.
**Búsqueda** propiedad, property, get, set, value, accesores
**Para recordar** Una propiedad puede validar una escritura o calcular un valor al leerlo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/properties

#### Limitar el valor con un accesor set

**Clave** `validar-asignacion`
**Objetivo** Asigna una cantidad negativa y observa qué valor acepta la propiedad.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n0\n","stderr":"","status":0}

```csharp
using System;

Lote lote = new Lote();
lote.Cantidad = 4;
Console.WriteLine(lote.Cantidad);
lote.Cantidad = -3;
Console.WriteLine(lote.Cantidad);

sealed class Lote
{
    private int cantidad;
    public int Cantidad
    {
        get => cantidad;
        set => cantidad = Math.Max(0, value);
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Constructores

**Clave** `constructores`
**Definición** Un constructor inicializa la instancia creada por `new`. Lleva el nombre del tipo y carece de tipo de retorno.
**Búsqueda** constructor, constructores, new, inicializar, estado inicial
**Para recordar** Recibe en el constructor los datos necesarios para empezar con un objeto utilizable.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/constructors

#### Inicializar una tarea con su título

**Clave** `crear-tarea-inicial`
**Objetivo** Localiza dónde se valida el título y en qué momento queda disponible.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Revisar\n","stderr":"","status":0}

```csharp
using System;

Tarea tarea = new Tarea("Revisar");
Console.WriteLine(tarea.Titulo);

sealed class Tarea
{
    public string Titulo { get; }

    public Tarea(string titulo)
    {
        if (string.IsNullOrWhiteSpace(titulo))
            throw new ArgumentException("Se requiere un título.", nameof(titulo));

        Titulo = titulo;
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### this

**Clave** `this`
**Definición** `this` representa la instancia actual dentro de un miembro de instancia.
**Búsqueda** this, instancia actual, desambiguar, parámetro con el mismo nombre
**Para recordar** `this.nombre` distingue el miembro del parámetro `nombre`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/this

#### Distinguir un campo de un parámetro con el mismo nombre

**Clave** `distinguir-campo`
**Objetivo** Identifica qué nombre pertenece al objeto y cuál pertenece a la llamada.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Urgente\n","stderr":"","status":0}

```csharp
using System;

Etiqueta etiqueta = new Etiqueta("Urgente");
Console.WriteLine(etiqueta.Texto);

sealed class Etiqueta
{
    private readonly string texto;
    public string Texto => texto;
    public Etiqueta(string texto) => this.texto = texto;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Inicializadores de objetos

**Clave** `inicializadores`
**Definición** Un inicializador de objeto asigna miembros accesibles después del constructor como parte de la expresión de creación.
**Búsqueda** inicializador de objeto, object initializer, propiedades, new
**Para recordar** El constructor se ejecuta antes que las asignaciones del inicializador.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/how-to-initialize-objects-by-using-an-object-initializer

#### Completar propiedades después de invocar el constructor

**Clave** `inicializar-propiedades`
**Objetivo** Observa qué valor viene del constructor y cuál se fija al inicializar.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Leer: 25\n","stderr":"","status":0}

```csharp
using System;

Tarea tarea = new Tarea("Leer") { Minutos = 25 };
Console.WriteLine($"{tarea.Titulo}: {tarea.Minutos}");

sealed class Tarea
{
    public string Titulo { get; }
    public int Minutos { get; set; }
    public Tarea(string titulo) => Titulo = titulo;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Encapsulación y accesibilidad

**Clave** `accesibilidad`
**Definición** Los modificadores de acceso delimitan dónde se puede usar un tipo o miembro. `private` limita el acceso al tipo y `public` expone el miembro.
**Búsqueda** accesibilidad, public, private, internal, protected, encapsulación
**Para recordar** Expón operaciones que conservan las reglas del objeto y mantén privado su estado mutable.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/access-modifiers

#### Proteger una cantidad detrás de una operación

**Clave** `proteger-saldo`
**Objetivo** Compara una retirada permitida con una que supera el saldo disponible.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\n7\n","stderr":"","status":0}

```csharp
using System;

var cuenta = new Cuenta();
Console.WriteLine(cuenta.Retirar(3));
Console.WriteLine(cuenta.Retirar(8));
Console.WriteLine(cuenta.Saldo);

sealed class Cuenta
{
    private int saldo = 10;
    public int Saldo => saldo;

    public bool Retirar(int cantidad)
    {
        if (cantidad <= 0 || cantidad > saldo) return false;
        saldo -= cantidad;
        return true;
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Miembros y clases static

**Clave** `static`
**Definición** Un miembro `static` pertenece al tipo. Un campo de instancia se guarda por separado en cada objeto.
**Búsqueda** miembros estáticos, clase estática, campo static, estado compartido
**Para recordar** Invoca los miembros estáticos mediante el nombre del tipo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/static

#### Contar instancias desde un miembro estático

**Clave** `contar-instancias`
**Objetivo** Compara los números asignados a dos instancias con el contador del tipo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1\n2\n2\n","stderr":"","status":0}

```csharp
using System;

var primero = new Turno();
var segundo = new Turno();
Console.WriteLine(primero.Numero);
Console.WriteLine(segundo.Numero);
Console.WriteLine(Turno.Total);

sealed class Turno
{
    private static int total;
    public static int Total => total;
    public int Numero { get; } = ++total;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### init y required

**Clave** `init-required`
**Definición** `init` permite asignar una propiedad durante la inicialización. `required` obliga al código de creación a inicializar el miembro según el contrato del constructor.
**Búsqueda** init, required, inicialización obligatoria, propiedad de solo inicialización
**Para recordar** `required` comprueba que se inicialice el miembro. Para validar su contenido define una regla adicional.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/required

#### Dar un título obligatorio al crear el objeto

**Clave** `inicializar-dato-obligatorio`
**Objetivo** Quita la inicialización del título y observa el diagnóstico del compilador.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `11.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Leer\n","stderr":"","status":0}

```csharp
using System;

var tarea = new Tarea { Titulo = "Leer" };
Console.WriteLine(tarea.Titulo);

sealed class Tarea
{
    public required string Titulo { get; init; }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Indexadores

**Clave** `indexadores`
**Definición** Un indexador permite acceder a una instancia con corchetes. Se declara como `this[...]` y puede tener accesores.
**Búsqueda** indexador, this[], corchetes, get, set
**Para recordar** La clase decide cómo se interpreta el índice y cómo se comprueban los límites.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/indexers/

#### Acceder a un catálogo por medio de un indexador

**Clave** `consultar-indexador`
**Objetivo** Consulta dos posiciones usando la misma sintaxis que un array.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Ana\nLuis\n","stderr":"","status":0}

```csharp
using System;

var catalogo = new Catalogo();
Console.WriteLine(catalogo[0]);
Console.WriteLine(catalogo[1]);

sealed class Catalogo
{
    private readonly string[] nombres = { "Ana", "Luis" };
    public string this[int indice] => nombres[indice];
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Sobrecarga de operadores

**Clave** `sobrecarga-operadores`
**Definición** Un tipo propio puede definir qué significa un operador compatible para sus valores.
**Búsqueda** operator, sobrecarga de operadores, operador +, tipo definido por el usuario
**Para recordar** Define una operación cuyo significado sea coherente con el operador conocido.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/operator-overloading

#### Sumar dos distancias sin modificar las originales

**Clave** `sumar-distancias`
**Objetivo** Comprueba el resultado de `+` y el valor de uno de sus operandos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `10.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\n2\n","stderr":"","status":0}

```csharp
using System;

var izquierda = new Distancia(2);
var derecha = new Distancia(5);
Console.WriteLine((izquierda + derecha).Metros);
Console.WriteLine(izquierda.Metros);

readonly record struct Distancia(int Metros)
{
    public static Distancia operator +(Distancia a, Distancia b) => new(a.Metros + b.Metros);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### partial

**Clave** `partial`
**Definición** `partial` permite declarar partes del mismo tipo. El compilador reúne esas declaraciones durante la compilación.
**Búsqueda** partial, clase parcial, dividir tipo, varias declaraciones
**Para recordar** Las partes deben representar el mismo tipo. Un miembro de una parte puede usar los miembros de las demás.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/partial-type

#### Unir los datos y una operación de una clase parcial

**Clave** `combinar-partes`
**Objetivo** Observa cómo el método de la segunda declaración accede al estado de la primera.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Tarea: Revisar\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(new Tarea().Describir());

sealed partial class Tarea
{
    private readonly string titulo = "Revisar";
}

sealed partial class Tarea
{
    public string Describir() => "Tarea: " + titulo;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Primary constructors

**Clave** `primary-constructors`
**Definición** Un constructor principal coloca sus parámetros en la declaración del tipo. Esos parámetros se pueden usar para inicializar miembros o desde miembros de instancia.
**Búsqueda** primary constructor, constructor principal, C# 12, parámetros de clase
**Para recordar** En una clase ordinaria, los parámetros del constructor principal no generan propiedades públicas automáticamente.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/whats-new/tutorials/primary-constructors

#### Crear una propiedad desde un constructor principal

**Clave** `inicializar-desde-parametro`
**Objetivo** Localiza el parámetro y la propiedad pública que se inicializa con él.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `12.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Diseñar\n","stderr":"","status":0}

```csharp
using System;

var tarea = new Tarea("Diseñar");
Console.WriteLine(tarea.Titulo);

sealed class Tarea(string titulo)
{
    public string Titulo { get; } = titulo;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Igualdad e identidad

**Clave** `igualdad`
**Definición** La identidad pregunta si dos referencias apuntan a la misma instancia. La igualdad puede comparar valores según el contrato del tipo.
**Búsqueda** identidad, ReferenceEquals, Equals, igualdad, misma instancia
**Para recordar** Usa `ReferenceEquals` si necesitas distinguir instancias independientemente de su contenido.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/expressions/equality

#### Distinguir dos instancias de dos valores iguales

**Clave** `comparar-identidad`
**Objetivo** Compara dos records con el mismo contenido y luego sus referencias.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\n","stderr":"","status":0}

```csharp
using System;

var primera = new Etiqueta("Ana");
var segunda = new Etiqueta("Ana");
Console.WriteLine(primera.Equals(segunda));
Console.WriteLine(ReferenceEquals(primera, segunda));

sealed record Etiqueta(string Texto);
```

```bash
dotnet run --project Ejemplo.csproj
```

### field y propiedades

**Clave** `field`
**Definición** `field` accede al campo de respaldo generado por el compilador desde un accesor de propiedad.
**Búsqueda** field, propiedad, campo de respaldo, C# 14, accessor
**Para recordar** Combina un `get` automático con un `set` que escribe en `field` para validar el valor.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/field

#### Validar una propiedad con el campo de respaldo sintetizado

**Clave** `validar-field`
**Objetivo** Asigna un valor válido, intenta guardar un negativo y verifica el valor final.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `14.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Rechazada\n4\n","stderr":"","status":0}

```csharp
using System;

var lote = new Lote { Cantidad = 4 };
try
{
    lote.Cantidad = -1;
}
catch (ArgumentOutOfRangeException)
{
    Console.WriteLine("Rechazada");
}
Console.WriteLine(lote.Cantidad);

sealed class Lote
{
    public int Cantidad
    {
        get;
        set => field = value >= 0 ? value : throw new ArgumentOutOfRangeException(nameof(value));
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

## Herencia e interfaces

**Clave** `herencia-e-interfaces`

### Definición

**Clave** `definicion`
**Definición** La herencia define una relación entre una clase base y una derivada. Una interfaz expresa un contrato que pueden implementar distintos tipos.
**Búsqueda** herencia, interfaz, contrato, clase base, derivada
**Para recordar** Usa una referencia al contrato cuando al resto del código le interese el comportamiento disponible.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/object-oriented/inheritance

#### Usar un contrato desde dos implementaciones

**Clave** `obtener-nombre-comun`
**Objetivo** Llama a la misma operación a través de dos referencias del mismo tipo de interfaz.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Personal\nEquipo\n","stderr":"","status":0}

```csharp
using System;

IEtiqueta[] etiquetas = { new Personal(), new Equipo() };
foreach (IEtiqueta etiqueta in etiquetas)
{
    Console.WriteLine(etiqueta.Nombre);
}

interface IEtiqueta { string Nombre { get; } }

sealed class Personal : IEtiqueta { public string Nombre => "Personal"; }
sealed class Equipo : IEtiqueta { public string Nombre => "Equipo"; }
```

```bash
dotnet run --project Ejemplo.csproj
```

### Herencia y base

**Clave** `herencia`
**Definición** Una clase derivada recibe los miembros heredables de su clase base. `base` permite acceder a miembros de la base que estén disponibles.
**Búsqueda** herencia, base, clase base, derivada, acceso protegido
**Para recordar** Usa `base` cuando el método derivado deba reutilizar explícitamente el comportamiento heredado.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/base

#### Extender un mensaje usando base

**Clave** `reusar-metodo-base`
**Objetivo** Observa qué parte del resultado viene de la clase base y cuál agrega la derivada.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Lote: Cable\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(new EtiquetaConPrefijo().Describir());

class Etiqueta
{
    protected string Nombre() => "Cable";
}

sealed class EtiquetaConPrefijo : Etiqueta
{
    public string Describir() => "Lote: " + base.Nombre();
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Orden de constructores

**Clave** `constructores-base`
**Definición** El constructor de la clase base se ejecuta antes que el cuerpo del constructor derivado.
**Búsqueda** constructor base, orden de constructores, base(...), inicialización derivada
**Para recordar** Usa `: base(argumentos)` para seleccionar el constructor de la base.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/using-constructors

#### Observar el orden de los cuerpos de los constructores

**Clave** `trazar-constructores`
**Objetivo** Compara la primera línea de salida con la segunda.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Base: Leer\nDerivada: Leer\n","stderr":"","status":0}

```csharp
using System;

_ = new Tarea("Leer");

class Entidad
{
    protected Entidad(string titulo) => Console.WriteLine("Base: " + titulo);
}

sealed class Tarea : Entidad
{
    public Tarea(string titulo) : base(titulo)
    {
        Console.WriteLine("Derivada: " + titulo);
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### virtual y override

**Clave** `virtual-override`
**Definición** `virtual` permite redefinir un miembro heredado. `override` reemplaza su implementación para las instancias de la clase derivada.
**Búsqueda** virtual override, virtual, override, despacho virtual, dispatch
**Para recordar** Una llamada virtual se resuelve según el objeto real, aunque la variable esté declarada con el tipo base.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/virtual

#### Llamar a una implementación derivada desde la referencia base

**Clave** `resolver-virtual`
**Objetivo** Identifica el tipo declarado de la variable y el tipo del objeto creado.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Personal\n","stderr":"","status":0}

```csharp
using System;

Etiqueta etiqueta = new Personal();
Console.WriteLine(etiqueta.Nombre());

class Etiqueta
{
    public virtual string Nombre() => "General";
}

sealed class Personal : Etiqueta
{
    public override string Nombre() => "Personal";
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### abstract

**Clave** `abstract`
**Definición** Una clase `abstract` se usa como base. Un miembro abstracto declara la operación que una clase derivada concreta debe implementar.
**Búsqueda** abstract, clase abstracta, método abstracto, implementación concreta
**Para recordar** La declaración abstracta comparte un contrato y deja el cuerpo a cada implementación concreta.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/abstract

#### Implementar una operación abstracta de cálculo

**Clave** `implementar-operacion`
**Objetivo** Localiza el método cuya implementación proporciona la clase derivada.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"12\n","stderr":"","status":0}

```csharp
using System;

Tarifa tarifa = new TarifaFija();
Console.WriteLine(tarifa.Total(3));

abstract class Tarifa
{
    public abstract int Total(int cantidad);
}

sealed class TarifaFija : Tarifa
{
    public override int Total(int cantidad) => 4 * cantidad;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### sealed

**Clave** `sealed`
**Definición** Una clase `sealed` no admite clases derivadas. Un `sealed override` conserva esa implementación para las clases que hereden después.
**Búsqueda** sealed, clase sellada, sealed override, herencia
**Para recordar** Sellar una implementación permite usarla a través de su base y mantener su comportamiento virtual final.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/sealed

#### Llamar a una implementación sellada de una operación

**Clave** `usar-implementacion-sellada`
**Objetivo** Comprueba qué implementación se selecciona aunque la variable use el tipo base.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Fija\n","stderr":"","status":0}

```csharp
using System;

Etiqueta etiqueta = new Fija();
Console.WriteLine(etiqueta.Nombre());

class Etiqueta
{
    public virtual string Nombre() => "General";
}

sealed class Fija : Etiqueta
{
    public override string Nombre() => "Fija";
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### new y ocultación

**Clave** `ocultacion`
**Definición** `new` puede ocultar un miembro de la base mediante otro miembro del mismo nombre.
**Búsqueda** new ocultación, member hiding, ocultar método, tipo estático
**Para recordar** Con ocultación, el tipo declarado de la referencia decide qué miembro se usa.
**Ver también** `herencia-e-interfaces/virtual-override`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/new-modifier

#### Comparar la misma instancia mediante dos referencias

**Clave** `comparar-ocultacion`
**Objetivo** Predice la salida de la variable derivada y la de la variable base.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Derivada\nBase\n","stderr":"","status":0}

```csharp
using System;

var derivada = new Detalle();
Etiqueta baseEtiqueta = derivada;
Console.WriteLine(derivada.Nombre());
Console.WriteLine(baseEtiqueta.Nombre());

class Etiqueta
{
    public string Nombre() => "Base";
}

sealed class Detalle : Etiqueta
{
    public new string Nombre() => "Derivada";
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Polimorfismo

**Clave** `polimorfismo`
**Definición** El polimorfismo permite invocar un mismo contrato en objetos con comportamientos distintos.
**Búsqueda** polimorfismo, despacho dinámico, método virtual, override
**Para recordar** Guarda los objetos bajo el tipo base o la interfaz y deja que cada objeto responda a la llamada.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/object-oriented/polymorphism

#### Recorrer implementaciones distintas mediante la base

**Clave** `describir-fichas`
**Objetivo** Compara la llamada compartida que devuelve un texto distinto para cada objeto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Texto\nVídeo\n","stderr":"","status":0}

```csharp
using System;

Ficha[] fichas = { new Articulo(), new Video() };
foreach (Ficha ficha in fichas) Console.WriteLine(ficha.Formato());

abstract class Ficha { public abstract string Formato(); }
sealed class Articulo : Ficha { public override string Formato() => "Texto"; }
sealed class Video : Ficha { public override string Formato() => "Vídeo"; }
```

```bash
dotnet run --project Ejemplo.csproj
```

### interface

**Clave** `interface`
**Definición** Una interfaz define operaciones o propiedades que pueden ofrecer tipos diferentes.
**Búsqueda** interface, contrato, implementación, tipos independientes
**Para recordar** Si el código solo usa lo que declara la interfaz, otra implementación puede satisfacer la misma llamada.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/interface

#### Invocar dos implementaciones de la misma interfaz

**Clave** `intercambiar-etiqueta`
**Objetivo** Observa cómo se intercambia el objeto sin cambiar el tipo de la variable.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Local\nImportada\n","stderr":"","status":0}

```csharp
using System;

IEtiqueta etiqueta = new Local();
Console.WriteLine(etiqueta.Leer());
etiqueta = new Remota();
Console.WriteLine(etiqueta.Leer());

interface IEtiqueta { string Leer(); }
sealed class Local : IEtiqueta { public string Leer() => "Local"; }
sealed class Remota : IEtiqueta { public string Leer() => "Importada"; }
```

```bash
dotnet run --project Ejemplo.csproj
```

### Implementación explícita

**Clave** `implementacion-explicita`
**Definición** Una implementación explícita indica la interfaz a la que pertenece el miembro. Se invoca por medio de esa interfaz.
**Búsqueda** implementación explícita, explicit interface implementation, colisión
**Para recordar** Úsala cuando dos interfaces tengan un miembro del mismo nombre con significados diferentes.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/interfaces/explicit-interface-implementation

#### Implementar dos miembros que se llaman igual

**Clave** `resolver-dos-contratos`
**Objetivo** Llama a Leer mediante ambas interfaces sobre el mismo objeto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"DOC\nDocumento\n","stderr":"","status":0}

```csharp
using System;

var objeto = new Doble();
Console.WriteLine(((ICorta)objeto).Leer());
Console.WriteLine(((ILarga)objeto).Leer());

interface ICorta { string Leer(); }
interface ILarga { string Leer(); }

sealed class Doble : ICorta, ILarga
{
    string ICorta.Leer() => "DOC";
    string ILarga.Leer() => "Documento";
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Miembros predeterminados

**Clave** `default-interface`
**Definición** Una interfaz puede aportar un cuerpo predeterminado para un miembro.
**Búsqueda** miembros predeterminados, default interface methods, interfaz con cuerpo
**Para recordar** Accede al cuerpo predeterminado por medio de una referencia de la interfaz.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/advanced-topics/interface-implementation/default-interface-methods-versions

#### Invocar el cuerpo predeterminado de una interfaz

**Clave** `usar-valor-predeterminado`
**Objetivo** Comprueba el nombre que devuelve el contrato cuando la clase solo implementa su prefijo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Tarea local\n","stderr":"","status":0}

```csharp
using System;

IEtiqueta etiqueta = new Tarea();
Console.WriteLine(etiqueta.Describir());

interface IEtiqueta
{
    string Prefijo { get; }
    string Describir() => Prefijo + " local";
}

sealed class Tarea : IEtiqueta
{
    public string Prefijo => "Tarea";
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Composición e inyección por constructor

**Clave** `composicion`
**Definición** La composición construye un objeto a partir de otros. Con la inyección por constructor, el objeto recibe el colaborador del que depende.
**Búsqueda** composición, inyección por constructor, gestor de tareas en memoria, ITodoService, InMemoryTodoService, gestor tareas memoria
**Para recordar** Si el constructor pide una interfaz, el colaborador se puede sustituir sin cambiar la lógica que lo usa.
**Ver también** `arrays-y-tuplas/recorrido`, `tipos-definidos/record-class`, `colecciones/dictionary`
**Referencia** https://learn.microsoft.com/es-es/dotnet/core/extensions/dependency-injection

#### Recibir el origen de datos en el constructor

**Clave** `inyectar-origen`
**Objetivo** La vista consulta un contrato y el programa decide qué origen entregarle.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Leer\n","stderr":"","status":0}

```csharp
using System;

var vista = new Vista(new Memoria());
Console.WriteLine(vista.Titulo());

interface IOrigen { string Leer(); }
sealed class Memoria : IOrigen { public string Leer() => "Leer"; }

sealed class Vista
{
    private readonly IOrigen origen;
    public Vista(IOrigen origen) => this.origen = origen;
    public string Titulo() => origen.Leer();
}
```

```bash
dotnet run --project Ejemplo.csproj
```

#### Gestor de tareas en memoria

**Clave** `gestionar-tareas-en-memoria`
**Objetivo** Recorre las seis tareas en orden de ID. Comprueba la semilla y observa el rechazo de un ID repetido, un propietario inexistente y un título vacío.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Usuarios: 3\nTareas: 6\nPendientes: 1,3,4,6\nPendientes de Ana: 2\nPendientes vencidas: 1\nHoras pendientes: 9.5\nPendientes con prioridad High: 3\nEva: 0 tareas\nTarea 99: ausente\nTítulo repetido: Leer\nFecha ausente: 4\nFecha empatada: 3,6\nID repetido: rechazado\nPropietario inexistente: rechazado\nTítulo vacío: rechazado\nColección vacía: 0\nTareas tras los rechazos: 6\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;
using System.Globalization;

var usuarios = new[]
{
    new User(1, "Ana"),
    new User(2, "Luis"),
    new User(3, "Eva"),
};

var semilla = new[]
{
    new TodoItem(1, 1, "Leer", Priority.High, false, Fecha(14), 2.0m),
    new TodoItem(2, 1, "Probar", Priority.Medium, true, Fecha(15), 1.5m),
    new TodoItem(3, 1, "Revisar", Priority.High, false, Fecha(16), 3.0m),
    new TodoItem(4, 2, "Leer", Priority.Low, false, null, 0.5m),
    new TodoItem(5, 2, "Publicar", Priority.Medium, true, Fecha(17), 2.0m),
    new TodoItem(6, 2, "Diseñar", Priority.High, false, Fecha(16), 4.0m),
};

ITodoService servicio = new InMemoryTodoService(usuarios, semilla);
var reporte = new ReporteTareas(servicio);
reporte.Mostrar(Fecha(15));
ProbarRechazo("ID repetido", servicio, semilla[0]);
ProbarRechazo("Propietario inexistente", servicio, semilla[0] with { Id = 7, UserId = 99 });
ProbarRechazo("Título vacío", servicio, semilla[0] with { Id = 8, Title = " " });
var vacio = new InMemoryTodoService(usuarios, Array.Empty<TodoItem>());
Console.WriteLine($"Colección vacía: {vacio.CantidadTareas}");
Console.WriteLine($"Tareas tras los rechazos: {servicio.CantidadTareas}");

static DateTimeOffset Fecha(int dia) => new DateTimeOffset(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);

static void ProbarRechazo(string caso, ITodoService servicio, TodoItem candidata)
{
    try
    {
        servicio.Agregar(candidata);
        Console.WriteLine($"{caso}: aceptado");
    }
    catch (ArgumentException)
    {
        Console.WriteLine($"{caso}: rechazado");
    }
}

enum Priority { Low, Medium, High }

sealed record User(int Id, string Name);
sealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone,
    DateTimeOffset? DueAt, decimal EstimatedHours);

interface ITodoService
{
    int CantidadUsuarios { get; }
    int CantidadTareas { get; }
    IEnumerable<TodoItem> Tareas { get; }
    TodoItem? Buscar(int id);
    void Agregar(TodoItem tarea);
}

sealed class InMemoryTodoService : ITodoService
{
    private readonly Dictionary<int, User> usuarios = new();
    private readonly SortedDictionary<int, TodoItem> tareas = new();

    public InMemoryTodoService(IEnumerable<User> propietarios, IEnumerable<TodoItem> semilla)
    {
        foreach (User usuario in propietarios)
        {
            usuarios.Add(usuario.Id, usuario);
        }
        foreach (TodoItem tarea in semilla)
        {
            Agregar(tarea);
        }
    }

    public int CantidadUsuarios => usuarios.Count;
    public int CantidadTareas => tareas.Count;
    public IEnumerable<TodoItem> Tareas => tareas.Values;
    public TodoItem? Buscar(int id) => tareas.TryGetValue(id, out TodoItem? tarea) ? tarea : null;

    public void Agregar(TodoItem tarea)
    {
        if (!usuarios.ContainsKey(tarea.UserId))
            throw new ArgumentException("El propietario debe existir.", nameof(tarea));
        if (string.IsNullOrWhiteSpace(tarea.Title))
            throw new ArgumentException("La tarea necesita título.", nameof(tarea));

        tareas.Add(tarea.Id, tarea);
    }
}

sealed class ReporteTareas
{
    private readonly ITodoService servicio;

    public ReporteTareas(ITodoService servicio)
    {
        this.servicio = servicio;
    }

    public void Mostrar(DateTimeOffset reloj)
    {
        var pendientes = new List<int>();
        var sinFecha = new List<int>();
        var fechaEmpatada = new List<int>();
        int pendientesAna = 0;
        int vencidas = 0;
        int prioridadAlta = 0;
        int tareasEva = 0;
        decimal horas = 0;

        foreach (TodoItem tarea in servicio.Tareas)
        {
            if (tarea.UserId == 3) tareasEva++;
            if (tarea.DueAt is null) sinFecha.Add(tarea.Id);
            if (tarea.DueAt == reloj.AddDays(1)) fechaEmpatada.Add(tarea.Id);
            if (tarea.IsDone) continue;

            pendientes.Add(tarea.Id);
            if (tarea.UserId == 1) pendientesAna++;
            if (tarea.DueAt is DateTimeOffset fecha && fecha < reloj) vencidas++;
            if (tarea.Priority == Priority.High) prioridadAlta++;
            horas += tarea.EstimatedHours;
        }

        Console.WriteLine($"Usuarios: {servicio.CantidadUsuarios}");
        Console.WriteLine($"Tareas: {servicio.CantidadTareas}");
        Console.WriteLine($"Pendientes: {string.Join(",", pendientes)}");
        Console.WriteLine($"Pendientes de Ana: {pendientesAna}");
        Console.WriteLine($"Pendientes vencidas: {vencidas}");
        Console.WriteLine($"Horas pendientes: {horas.ToString("F1", CultureInfo.InvariantCulture)}");
        Console.WriteLine($"Pendientes con prioridad High: {prioridadAlta}");
        Console.WriteLine($"Eva: {tareasEva} tareas");
        Console.WriteLine($"Tarea 99: {servicio.Buscar(99)?.Title ?? "ausente"}");

        TodoItem? primera = servicio.Buscar(1);
        TodoItem? cuarta = servicio.Buscar(4);
        if (primera is not null && cuarta is not null && primera.Title == cuarta.Title)
            Console.WriteLine($"Título repetido: {primera.Title}");
        Console.WriteLine($"Fecha ausente: {string.Join(",", sinFecha)}");
        Console.WriteLine($"Fecha empatada: {string.Join(",", fechaEmpatada)}");
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

## Struct, enum y records

**Clave** `tipos-definidos`

### Definición

**Clave** `definicion`
**Definición** `struct` declara un tipo de valor, `enum` nombra un conjunto de valores enteros y `record` expresa datos con igualdad generada.
**Búsqueda** struct, enum, record, tipo definido, tipo de valor, igualdad
**Para recordar** Elige el tipo según qué datos representa y cómo debe copiarse o compararse.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/

#### Representar el estado y la cantidad con tipos propios

**Clave** `combinar-tipos`
**Objetivo** Consulta un valor de la enumeración guardado dentro del record.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\nDisponible\n","stderr":"","status":0}

```csharp
using System;

var lote = new Lote(3, Estado.Disponible);
Console.WriteLine(lote.Cantidad);
Console.WriteLine(lote.Estado);

enum Estado { Agotado, Disponible }
sealed record Lote(int Cantidad, Estado Estado);
```

```bash
dotnet run --project Ejemplo.csproj
```

### struct

**Clave** `struct`
**Definición** `struct` declara un tipo de valor. Al asignarlo a otra variable, se copian sus campos.
**Búsqueda** struct, estructura, tipo de valor, copia de una estructura
**Para recordar** Cambiar una propiedad de una copia de una estructura no modifica esa propiedad del original.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/struct

#### Cambiar una copia de un struct

**Clave** `copiar-valor`
**Objetivo** Compara la propiedad original con la misma propiedad tras modificar la copia.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\n9\n","stderr":"","status":0}

```csharp
using System;

Punto original = new Punto { X = 2 };
Punto copia = original;
copia.X = 9;
Console.WriteLine(original.X);
Console.WriteLine(copia.X);

struct Punto
{
    public int X { get; set; }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### readonly struct

**Clave** `readonly-struct`
**Definición** `readonly struct` indica que los miembros de instancia no cambian el estado propio de la estructura.
**Búsqueda** readonly struct, struct de solo lectura, inmutabilidad, campos
**Para recordar** Una referencia guardada en la estructura puede referirse a un objeto que siga siendo mutable.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/struct#readonly-struct

#### Calcular a partir de una estructura de solo lectura

**Clave** `medir-desplazamiento`
**Objetivo** Calcula otra medida y verifica que la instancia inicial conserva su valor.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\n8\n","stderr":"","status":0}

```csharp
using System;

var origen = new Punto(3);
Punto otro = origen.Mover(5);
Console.WriteLine(origen.X);
Console.WriteLine(otro.X);

readonly struct Punto
{
    public int X { get; }
    public Punto(int x) => X = x;
    public Punto Mover(int delta) => new Punto(X + delta);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### enum y Flags

**Clave** `enum`
**Definición** `enum` da nombres a valores enteros. Con `Flags` se pueden representar combinaciones si cada indicador independiente ocupa un bit.
**Búsqueda** enum, enumeración, Flags, bit, conjunto de permisos
**Para recordar** Usa cero para ningún indicador y potencias de dos para los indicadores individuales.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/enum

#### Combinar y consultar dos indicadores de una enumeración

**Clave** `combinar-permisos`
**Objetivo** Comprueba qué indicadores están presentes en una combinación.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\n","stderr":"","status":0}

```csharp
using System;

Permiso asignado = Permiso.Leer | Permiso.Editar;
Console.WriteLine(asignado.HasFlag(Permiso.Leer));
Console.WriteLine(asignado.HasFlag(Permiso.Borrar));

[Flags]
enum Permiso
{
    Ninguno = 0,
    Leer = 1,
    Editar = 2,
    Borrar = 4,
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### record class

**Clave** `record-class`
**Definición** `record class` es un tipo de referencia con igualdad por valor generada a partir de sus miembros.
**Búsqueda** record class, record, referencia, igualdad por valor, record posicional
**Para recordar** Dos instancias pueden ser iguales en contenido y tener identidades distintas.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record

#### Comparar dos records iguales con referencias distintas

**Clave** `equivalencia-sin-identidad`
**Objetivo** Compara la igualdad generada con `ReferenceEquals`.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\n","stderr":"","status":0}

```csharp
using System;

var primera = new Etiqueta("DOC", 24);
var segunda = new Etiqueta("DOC", 24);
Console.WriteLine(primera == segunda);
Console.WriteLine(ReferenceEquals(primera, segunda));

sealed record class Etiqueta(string Prefijo, int Numero);
```

```bash
dotnet run --project Ejemplo.csproj
```

### record struct

**Clave** `record-struct`
**Definición** `record struct` combina copia por valor con los miembros generados de un record.
**Búsqueda** record struct, record de valor, copia, propiedades posicionales, C# 10
**Para recordar** Un record struct posicional tiene propiedades modificables por defecto. Usa `readonly` cuando deban quedar fijas después de la inicialización.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record

#### Modificar una copia de un record struct

**Clave** `separar-copias`
**Objetivo** Comprueba que la modificación de la copia deja igual la posición original.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `10.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\n9\n","stderr":"","status":0}

```csharp
using System;

var original = new Punto(2);
var copia = original;
copia.X = 9;
Console.WriteLine(original == new Punto(2));
Console.WriteLine(copia.X);

record struct Punto(int X);
```

```bash
dotnet run --project Ejemplo.csproj
```

### with y copia no profunda

**Clave** `with`
**Definición** `with` crea una copia con las modificaciones indicadas. En un record con miembros de referencia, la copia por defecto comparte los objetos referidos.
**Búsqueda** with, copia superficial, copia no profunda, record, referencia compartida
**Para recordar** Si necesitas datos internos independientes, crea copias también de esos objetos.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record

#### Observar una lista compartida después de copiar un record

**Clave** `compartir-referencia`
**Objetivo** Cambia el título en la copia y añade un elemento a la lista que ambas instancias comparten.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Original: 2\nCopia: 2\nTrue\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var original = new Tarea("Lectura", new List<string> { "Inicio" });
var copia = original with { Titulo = "Revisión" };
copia.Notas.Add("Hecho");
Console.WriteLine($"Original: {original.Notas.Count}");
Console.WriteLine($"Copia: {copia.Notas.Count}");
Console.WriteLine(ReferenceEquals(original.Notas, copia.Notas));

sealed record Tarea(string Titulo, List<string> Notas);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Igualdad estructural

**Clave** `igualdad`
**Definición** La igualdad generada de un record compara sus miembros mediante los comparadores de sus respectivos tipos.
**Búsqueda** igualdad estructural, Equals, record, comparador de miembros, igualdad por valor
**Para recordar** Un array conserva su igualdad por referencia dentro de un record, salvo que definas otra estrategia.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record

#### Distinguir igualdad de un record de igualdad de una colección

**Clave** `comparar-miembros`
**Objetivo** Compara un miembro de texto y luego dos referencias a arrays con el mismo contenido.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(new Etiqueta("A") == new Etiqueta("A"));
Console.WriteLine(new Grupo(new[] { 1 }) == new Grupo(new[] { 1 }));

sealed record Etiqueta(string Nombre);
sealed record Grupo(int[] Valores);
```

```bash
dotnet run --project Ejemplo.csproj
```

## Genéricos

**Clave** `genericos`

### Definición

**Clave** `definicion`
**Definición** Los genéricos permiten escribir tipos y métodos que trabajan con un tipo indicado al usarlos.
**Búsqueda** genéricos, generic, parámetro de tipo, T, argumento de tipo
**Para recordar** `T` representa un tipo. La llamada o la declaración del objeto indica qué tipo concreto se usa.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/generics

#### Reutilizar un método con un entero y un texto

**Clave** `devolver-dos-tipos`
**Objetivo** Observa el resultado cuando cada llamada proporciona un tipo distinto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"24\nDOC\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Identidad(24));
Console.WriteLine(Identidad("DOC"));

static T Identidad<T>(T valor) => valor;
```

```bash
dotnet run --project Ejemplo.csproj
```

### Tipos genéricos

**Clave** `tipos-genericos`
**Definición** Un tipo genérico puede usar su parámetro de tipo en campos, propiedades, parámetros y retornos.
**Búsqueda** tipo genérico, clase genérica, Caja<T>, parámetro de tipo
**Para recordar** `Caja<int>` y `Caja<string>` son construcciones distintas de `Caja<T>`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/generics/generic-classes

#### Crear dos instancias de un tipo genérico

**Clave** `crear-cajas-tipadas`
**Objetivo** Compara los tipos guardados en una caja de enteros y en una caja de texto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7\nLote\n","stderr":"","status":0}

```csharp
using System;

var numero = new Caja<int>(7);
var texto = new Caja<string>("Lote");
Console.WriteLine(numero.Valor);
Console.WriteLine(texto.Valor);

sealed class Caja<T>
{
    public Caja(T valor) => Valor = valor;
    public T Valor { get; }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Métodos genéricos

**Clave** `metodos-genericos`
**Definición** Un método genérico declara sus propios parámetros de tipo. El compilador puede inferirlos a partir de los argumentos de una llamada.
**Búsqueda** método genérico, inferencia, argumento de tipo, Swap, T
**Para recordar** Si los argumentos no permiten inferir el tipo requerido, puedes indicarlo explícitamente con corchetes angulares.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/generics/generic-methods

#### Intercambiar dos valores con un método genérico

**Clave** `intercambiar-valores`
**Objetivo** Usa una llamada con inferencia y otra que indique el tipo explícitamente.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"7,3\nLuis,Ana\n","stderr":"","status":0}

```csharp
using System;

int izquierda = 3;
int derecha = 7;
Intercambiar(ref izquierda, ref derecha);
Console.WriteLine($"{izquierda},{derecha}");

string primero = "Ana";
string segundo = "Luis";
Intercambiar<string>(ref primero, ref segundo);
Console.WriteLine($"{primero},{segundo}");

static void Intercambiar<T>(ref T a, ref T b)
{
    (a, b) = (b, a);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Restricciones where

**Clave** `restricciones`
**Definición** Una cláusula `where` declara capacidades o categorías que debe cumplir el argumento de tipo.
**Búsqueda** restricciones where, constraints, new(), class, CS0452, tipo de referencia
**Para recordar** `where T : class, new()` exige un tipo de referencia con constructor público sin parámetros.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/generics/constraints-on-type-parameters

#### Crear una instancia a partir de un tipo restringido

**Clave** `construir-tipo-restringido`
**Objetivo** Identifica qué restricción permite usar `new T()` en el método.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"DOC\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Crear<Etiqueta>().Nombre);

static T Crear<T>() where T : class, new() => new T();

sealed class Etiqueta
{
    public string Nombre => "DOC";
}
```

```bash
dotnet run --project Ejemplo.csproj
```

#### Rechazar int cuando se requiere un tipo de referencia

**Clave** `rechazar-tipo-valor`
**Objetivo** Compila para observar que int no satisface la restricción class. Usa una clase con constructor público sin parámetros, como en la receta anterior.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"id":"CS0452","severity":"error","line":3}

```csharp
using System;

Console.WriteLine(Crear<int>());
static T Crear<T>() where T : class, new() => new T();
```

```bash
dotnet build Ejemplo.csproj
```

### Covarianza y contravarianza

**Clave** `varianza`
**Definición** La covarianza permite usar un contrato productor de un tipo derivado donde se espera uno de base. La contravarianza permite usar un consumidor de base para valores derivados.
**Búsqueda** varianza, covarianza, contravarianza, out, in, IEnumerable<T>, IComparer<T>
**Para recordar** La varianza depende del contrato genérico y se aplica a tipos de referencia. `List<T>` sigue siendo invariante.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/concepts/covariance-contravariance/

#### Adaptar un productor y un comparador mediante varianza

**Clave** `usar-productor-y-comparador`
**Objetivo** Observa el cambio de tipo en la secuencia productora y en el comparador consumidor.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Ana\nLuis\nTrue\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

IEnumerable<string> nombres = new[] { "Ana", "Luis" };
IEnumerable<object> objetos = nombres;
foreach (object nombre in objetos) Console.WriteLine(nombre);

IComparer<object> general = Comparer<object>.Create((a, b) =>
    StringComparer.Ordinal.Compare(a?.ToString(), b?.ToString()));
IComparer<string> porTexto = general;
Console.WriteLine(porTexto.Compare("Ana", "Luis") < 0);
```

```bash
dotnet run --project Ejemplo.csproj
```

### static abstract y matemática genérica

**Clave** `matematica-generica`
**Definición** Las interfaces con miembros estáticos abstractos permiten expresar operaciones como un operador disponible para un parámetro de tipo.
**Búsqueda** static abstract, matemática genérica, IAdditionOperators, generic math, C# 11
**Para recordar** Restringe T a la interfaz de la operación que quieres usar.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/generics/math

#### Sumar enteros y decimales con el mismo método

**Clave** `sumar-tipos-numericos`
**Objetivo** Comprueba cómo la restricción permite sumar dos valores de cada tipo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `11.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5\n3.5\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;
using System.Numerics;

Console.WriteLine(Sumar(2, 3));
Console.WriteLine(Sumar(1.2m, 2.3m).ToString("F1", CultureInfo.InvariantCulture));

static T Sumar<T>(T izquierda, T derecha) where T : IAdditionOperators<T, T, T>
    => izquierda + derecha;
```

```bash
dotnet run --project Ejemplo.csproj
```

## Colecciones

**Clave** `colecciones`

### Definición

**Clave** `definicion`
**Definición** Las colecciones agrupan elementos y ofrecen operaciones específicas. Una lista usa posiciones y un diccionario permite buscar por clave.
**Búsqueda** colecciones, lista, diccionario, conjunto, colección genérica
**Para recordar** Elige la estructura por las operaciones que necesitas: recorrer, acceder por posición, buscar por clave o evitar duplicados.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/collections/

#### Leer por posición y por clave

**Clave** `comparar-accesos`
**Objetivo** Identifica qué valor necesita un índice y cuál necesita una clave.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cable\nSensor\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var lista = new List<string> { "Cable", "Sensor" };
var porCodigo = new Dictionary<int, string> { [7] = "Sensor" };
Console.WriteLine(lista[0]);
Console.WriteLine(porCodigo[7]);
```

```bash
dotnet run --project Ejemplo.csproj
```

### IEnumerable e IEnumerator

**Clave** `ienumerable`
**Definición** `IEnumerable<T>` proporciona un enumerador. En cada paso, `MoveNext()` indica si se puede consultar `Current`.
**Búsqueda** IEnumerable, IEnumerator, MoveNext, Current, enumerador
**Para recordar** Recorre con `foreach` en el uso habitual. Si manejas directamente un enumerador genérico, dispón de él al terminar.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.ienumerator-1?view=net-10.0

#### Recorrer manualmente una secuencia con MoveNext

**Clave** `usar-enumerador`
**Objetivo** Comprueba que el primer elemento se lee después de avanzar el enumerador.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Ana\nLuis\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

IEnumerable<string> nombres = new[] { "Ana", "Luis" };
using IEnumerator<string> cursor = nombres.GetEnumerator();
while (cursor.MoveNext())
{
    Console.WriteLine(cursor.Current);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### List<T>

**Clave** `list`
**Definición** `List<T>` guarda elementos en orden y permite acceder por índice. Su tamaño varía al agregar o quitar elementos.
**Búsqueda** List<T>, lista, Add, Remove, Count, índice
**Para recordar** `Count` cuenta los elementos presentes. Los índices posteriores se desplazan al quitar un elemento.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.list-1?view=net-10.0

#### Agregar y quitar elementos de una lista

**Clave** `modificar-lista`
**Objetivo** Observa qué elemento ocupa la primera posición al quitar el valor original.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\nLuis\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var nombres = new List<string> { "Ana", "Luis" };
nombres.Add("Eva");
nombres.Remove("Ana");
Console.WriteLine(nombres.Count);
Console.WriteLine(nombres[0]);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Dictionary<TKey,TValue>

**Clave** `dictionary`
**Definición** `Dictionary<TKey,TValue>` asocia claves únicas con valores.
**Búsqueda** Dictionary<TKey,TValue>, diccionario, TryGetValue, clave, clave ausente
**Para recordar** `TryGetValue` indica si la clave existe. Consulta el booleano antes de usar el valor devuelto.
**Ver también** `herencia-e-interfaces/composicion`
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.dictionary-2?view=net-10.0

#### Leer una clave existente y otra ausente

**Clave** `consultar-claves`
**Objetivo** Comprueba que la clave ausente se maneja sin intentar acceder por el indexador.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Ana\nausente\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var usuarios = new Dictionary<int, string> { [1] = "Ana", [2] = "Luis" };
Console.WriteLine(usuarios.TryGetValue(1, out string? nombre) ? nombre : "ausente");
Console.WriteLine(usuarios.TryGetValue(99, out nombre) ? nombre : "ausente");
```

```bash
dotnet run --project Ejemplo.csproj
```

### HashSet<T>

**Clave** `hashset`
**Definición** `HashSet<T>` modela un conjunto de valores únicos según un comparador de igualdad.
**Búsqueda** HashSet<T>, conjunto, Add, Contains, duplicados, conjunto hash
**Para recordar** `Add` devuelve `false` si ya hay un elemento equivalente.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.hashset-1?view=net-10.0

#### Detectar un duplicado al agregar a un conjunto

**Clave** `evitar-duplicados`
**Objetivo** Agrega el mismo elemento dos veces y examina el booleano y la cantidad final.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\nTrue\n1\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var codigos = new HashSet<int>();
Console.WriteLine(codigos.Add(7));
Console.WriteLine(codigos.Add(7));
Console.WriteLine(codigos.Contains(7));
Console.WriteLine(codigos.Count);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Queue<T>

**Clave** `queue`
**Definición** `Queue<T>` entrega primero el elemento que entró primero.
**Búsqueda** Queue<T>, cola, FIFO, Enqueue, Dequeue, TryDequeue
**Para recordar** `TryDequeue` permite manejar el caso en que la cola está vacía.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.queue-1?view=net-10.0

#### Atender dos solicitudes en orden de llegada

**Clave** `atender-en-orden`
**Objetivo** Compara el primer elemento atendido y el resultado al intentar atender otra vez con la cola vacía.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Ana\nLuis\nFalse\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var cola = new Queue<string>();
cola.Enqueue("Ana");
cola.Enqueue("Luis");
while (cola.TryDequeue(out string? nombre)) Console.WriteLine(nombre);
Console.WriteLine(cola.TryDequeue(out _));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Stack<T>

**Clave** `stack`
**Definición** `Stack<T>` entrega primero el elemento agregado en último lugar.
**Búsqueda** Stack<T>, pila, LIFO, Push, Pop, TryPop
**Para recordar** Al deshacer acciones, la más reciente está arriba de la pila.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.stack-1?view=net-10.0

#### Sacar acciones en orden inverso

**Clave** `deshacer-acciones`
**Objetivo** Compara la salida con el orden en que se agregaron las acciones.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Editar\nAbrir\nFalse\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var acciones = new Stack<string>();
acciones.Push("Abrir");
acciones.Push("Editar");
while (acciones.TryPop(out string? accion)) Console.WriteLine(accion);
Console.WriteLine(acciones.TryPop(out _));
```

```bash
dotnet run --project Ejemplo.csproj
```

### LinkedList<T>

**Clave** `linked-list`
**Definición** `LinkedList<T>` guarda nodos enlazados en ambos sentidos. Se puede insertar con relación a un nodo que ya se conoce.
**Búsqueda** LinkedList<T>, LinkedListNode, lista doblemente enlazada, AddAfter, AddBefore
**Para recordar** Buscar un nodo y modificar enlaces son operaciones distintas. Conserva el nodo si vas a insertar junto a él.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.linkedlist-1?view=net-10.0

#### Insertar una tarea después de un nodo conocido

**Clave** `insertar-entre-nodos`
**Objetivo** Sigue el orden después de insertar una tarea entre dos nodos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Leer / Revisar / Publicar\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var tareas = new LinkedList<string>();
LinkedListNode<string> inicial = tareas.AddLast("Leer");
tareas.AddLast("Publicar");
tareas.AddAfter(inicial, "Revisar");
Console.WriteLine(string.Join(" / ", tareas));
```

```bash
dotnet run --project Ejemplo.csproj
```

### SortedDictionary y SortedSet

**Clave** `ordenadas`
**Definición** `SortedDictionary` recorre pares ordenados por clave. `SortedSet` conserva elementos únicos y los recorre según su comparador.
**Búsqueda** SortedDictionary, SortedSet, colecciones ordenadas, recorrer por orden
**Para recordar** Un conjunto ordenado trata como equivalentes dos elementos si el comparador de orden devuelve cero para ese par.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.sorteddictionary-2?view=net-10.0

#### Recorrer un diccionario y un conjunto en orden

**Clave** `ordenar-al-recorrer`
**Objetivo** Inserta valores fuera de orden y comprueba la secuencia al enumerarlos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1,6\n1,2,5\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var mapa = new SortedDictionary<int, string> { [6] = "Diseñar", [1] = "Leer" };
var conjunto = new SortedSet<int> { 5, 2, 5, 1 };
Console.WriteLine(string.Join(",", mapa.Keys));
Console.WriteLine(string.Join(",", conjunto));
```

```bash
dotnet run --project Ejemplo.csproj
```

### IReadOnlyCollection y solo lectura

**Clave** `solo-lectura`
**Definición** `IReadOnlyCollection<T>` expone el conteo y el recorrido. Una vista de solo lectura puede reflejar cambios realizados en la colección original.
**Búsqueda** IReadOnlyCollection, solo lectura, vista, AsReadOnly, Count
**Para recordar** Si necesitas una instantánea independiente, copia los datos o usa una colección inmutable.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.ireadonlycollection-1?view=net-10.0

#### Observar un cambio del origen desde una vista de solo lectura

**Clave** `observar-vista`
**Objetivo** Compara el conteo de la vista antes y después de modificar el origen.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1\n2\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var origen = new List<int> { 7 };
IReadOnlyCollection<int> vista = origen.AsReadOnly();
Console.WriteLine(vista.Count);
origen.Add(8);
Console.WriteLine(vista.Count);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Igualdad y comparadores

**Clave** `comparadores`
**Definición** Un comparador de igualdad decide qué valores deben considerarse equivalentes. Un comparador de orden decide cuál va primero.
**Búsqueda** comparador, IEqualityComparer, IComparer, OrdinalIgnoreCase, igualdad en colecciones
**Para recordar** Elige el comparador al construir la colección para que altas y consultas sigan la misma regla.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/base-types/best-practices-strings

#### Reconocer códigos equivalentes sin distinguir mayúsculas

**Clave** `comparar-codigos`
**Objetivo** Agrega un código y consulta su variante en mayúsculas.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\nTrue\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var codigos = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
Console.WriteLine(codigos.Add("doc"));
Console.WriteLine(codigos.Add("DOC"));
Console.WriteLine(codigos.Contains("Doc"));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Colecciones inmutables

**Clave** `inmutables`
**Definición** Una colección inmutable conserva su contenido. Una operación de cambio devuelve otra colección con el resultado.
**Búsqueda** colecciones inmutables, ImmutableArray, ImmutableList, instantánea
**Para recordar** Conserva el valor devuelto por `Add`. La colección que tenías antes sigue representando la versión anterior.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.immutable.immutablearray?view=net-10.0

#### Comparar un array inmutable con su nueva versión

**Clave** `conservar-versiones`
**Objetivo** Observa el tamaño original y el contenido después de agregar a una versión nueva.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\n1,2,3\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Immutable;

ImmutableArray<int> original = ImmutableArray.Create(1, 2);
ImmutableArray<int> ampliado = original.Add(3);
Console.WriteLine(original.Length);
Console.WriteLine(string.Join(",", ampliado));
```

```bash
dotnet run --project Ejemplo.csproj
```

## Estructuras y algoritmos

**Clave** `algoritmos`

### Definición

**Clave** `definicion`
**Definición** Una estructura de datos organiza valores. Un algoritmo define pasos para resolver un problema sobre esos valores.
**Búsqueda** algoritmo, estructura de datos, buscar, ordenar, recorrer
**Para recordar** Especifica la entrada, el resultado esperado y qué sucede cuando no hay datos.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/collections/selecting-a-collection-class

#### Buscar una posición y manejar una ausencia

**Clave** `buscar-estado`
**Objetivo** Prueba un valor presente y otro ausente en el mismo array.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1\n-1\n","stderr":"","status":0}

```csharp
using System;

int[] ids = { 4, 7, 12 };
Console.WriteLine(Array.IndexOf(ids, 7));
Console.WriteLine(Array.IndexOf(ids, 99));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Búsqueda lineal y binaria

**Clave** `busqueda`
**Definición** La búsqueda lineal revisa elementos en orden. La binaria reduce a la mitad el intervalo de búsqueda en cada paso cuando los datos están ordenados.
**Búsqueda** búsqueda lineal, búsqueda binaria, Array.BinarySearch, datos ordenados, ausencia
**Para recordar** Para un valor ausente, comprueba que el resultado de BinarySearch sea negativo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.array.binarysearch?view=net-10.0

#### Comparar la búsqueda lineal y binaria con el mismo array

**Clave** `contrastar-busquedas`
**Objetivo** Compara la posición de un valor presente y verifica que el ausente produce un resultado negativo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\n2\nTrue\n","stderr":"","status":0}

```csharp
using System;

int[] ids = { 1, 4, 7, 12 };
Console.WriteLine(Array.IndexOf(ids, 7));
Console.WriteLine(Array.BinarySearch(ids, 7));
Console.WriteLine(Array.BinarySearch(ids, 99) < 0);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Ordenamiento

**Clave** `ordenamiento`
**Definición** El ordenamiento por inserción recorre el array y coloca cada elemento en la posición que le corresponde dentro del prefijo ordenado.
**Búsqueda** ordenamiento, inserción, insertion sort, duplicados, estabilidad
**Para recordar** Mueve a la derecha los valores estrictamente mayores para conservar el orden de los que son iguales.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.array.sort?view=net-10.0

#### Insertar cada elemento en el prefijo ordenado

**Clave** `ordenar-por-insercion`
**Objetivo** Comprueba la salida con valores repetidos y con un array vacío.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1,2,4,4\n0\n","stderr":"","status":0}

```csharp
using System;

int[] lista = { 4, 1, 4, 2 };
Ordenar(lista);
Console.WriteLine(string.Join(",", lista));
int[] vacio = Array.Empty<int>();
Ordenar(vacio);
Console.WriteLine(vacio.Length);

static void Ordenar(int[] valores)
{
    for (int i = 1; i < valores.Length; i++)
    {
        int actual = valores[i];
        int j = i - 1;
        while (j >= 0 && valores[j] > actual)
        {
            valores[j + 1] = valores[j];
            j--;
        }
        valores[j + 1] = actual;
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Vectores paralelos y objetos

**Clave** `vectores-paralelos`
**Definición** Los arrays paralelos asocian valores mediante la misma posición en varios arrays. Una colección de objetos reúne los datos de cada elemento en una sola entrada.
**Búsqueda** vectores paralelos, arrays paralelos, colección de objetos, datos relacionados
**Para recordar** Si reordenas objetos, sus datos asociados viajan juntos.
**Ver también** `herencia-e-interfaces/composicion`
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/

#### Comparar una posición de dos arrays con un objeto reordenado

**Clave** `mantener-datos-unidos`
**Objetivo** Comprueba si el estado se conserva junto al título cuando cambia la posición de la tarea.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Probar: True\nProbar: True\n","stderr":"","status":0}

```csharp
using System;

string[] titulos = { "Leer", "Probar" };
bool[] estados = { false, true };
Console.WriteLine($"{titulos[1]}: {estados[1]}");

Tarea[] tareas = { new(titulos[0], estados[0]), new(titulos[1], estados[1]) };
Array.Reverse(tareas);
Console.WriteLine($"{tareas[0].Titulo}: {tareas[0].Completada}");

sealed record Tarea(string Titulo, bool Completada);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Lista enlazada manual

**Clave** `lista-enlazada`
**Definición** Una lista enlazada guarda en cada nodo el valor y una referencia al siguiente nodo.
**Búsqueda** lista enlazada manual, nodo, siguiente, cabecera, lista simple
**Para recordar** Al insertar al inicio, el nodo nuevo enlaza con la cabecera anterior.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.linkedlist-1?view=net-10.0

#### Insertar dos valores y recorrer los enlaces

**Clave** `insertar-al-inicio`
**Objetivo** Observa qué elemento queda primero al insertar siempre por la cabecera.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n7\n","stderr":"","status":0}

```csharp
using System;

Nodo? inicio = null;
inicio = Insertar(inicio, 7);
inicio = Insertar(inicio, 4);

for (Nodo? actual = inicio; actual is not null; actual = actual.Siguiente)
{
    Console.WriteLine(actual.Valor);
}

static Nodo Insertar(Nodo? inicio, int valor) => new Nodo(valor, inicio);
sealed record Nodo(int Valor, Nodo? Siguiente);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Pila y cola manual

**Clave** `pila-cola`
**Definición** Una pila enlazada agrega y retira por la cabecera. Una cola enlazada agrega por el extremo final y retira por la cabecera.
**Búsqueda** pila manual, cola manual, LIFO, FIFO, nodo, extremos
**Para recordar** Al retirar el único nodo de una cola, limpia los dos extremos para poder volver a insertar.
**Ver también** `colecciones/queue`, `colecciones/stack`
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/collections/selecting-a-collection-class

#### Contrastar pila y cola enlazadas y reutilizar una cola vacía

**Clave** `mantener-extremos`
**Objetivo** Inserta en el mismo orden y compara ambas salidas. Vacía la cola e inserta de nuevo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2,1\n1,2\nTrue\n3\n","stderr":"","status":0}

```csharp
using System;

Nodo? cima = null;
Nodo? primero = null;
Nodo? ultimo = null;

Apilar(1);
Apilar(2);
Encolar(1);
Encolar(2);

Console.WriteLine($"{SacarPila()},{SacarPila()}");
Console.WriteLine($"{SacarCola()},{SacarCola()}");
Console.WriteLine(SacarCola() is null);
Encolar(3);
Console.WriteLine(SacarCola());

void Apilar(int valor) => cima = new Nodo(valor) { Siguiente = cima };

int? SacarPila()
{
    if (cima is null) return null;
    int valor = cima.Valor;
    cima = cima.Siguiente;
    return valor;
}

void Encolar(int valor)
{
    var nodo = new Nodo(valor);
    if (ultimo is null) primero = nodo;
    else ultimo.Siguiente = nodo;
    ultimo = nodo;
}

int? SacarCola()
{
    if (primero is null) return null;
    int valor = primero.Valor;
    primero = primero.Siguiente;
    if (primero is null) ultimo = null;
    return valor;
}

sealed class Nodo
{
    public Nodo(int valor) => Valor = valor;
    public int Valor { get; }
    public Nodo? Siguiente { get; set; }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Árbol binario

**Clave** `arbol-binario`
**Definición** En un árbol binario de búsqueda, cada nodo tiene como máximo dos hijos. Los valores menores van a la izquierda y los mayores a la derecha según la regla elegida.
**Búsqueda** árbol binario, árbol de búsqueda, BST, nodo, raíz, insertar
**Para recordar** Define qué hacer con un duplicado antes de insertar. En este ejemplo se conserva una sola entrada.
**Ver también** `algoritmos/recorrido-arbol`
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.sortedset-1?view=net-10.0

#### Insertar y buscar valores en un árbol binario

**Clave** `insertar-en-arbol`
**Objetivo** Busca un valor presente y uno ausente después de insertar también un duplicado.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\n","stderr":"","status":0}

```csharp
using System;

Nodo? raiz = null;
foreach (int valor in new[] { 8, 4, 12, 4 }) raiz = Insertar(raiz, valor);
Console.WriteLine(Existe(raiz, 4));
Console.WriteLine(Existe(raiz, 99));

static Nodo Insertar(Nodo? nodo, int valor)
{
    if (nodo is null) return new Nodo(valor);
    if (valor < nodo.Valor) nodo.Izquierda = Insertar(nodo.Izquierda, valor);
    if (valor > nodo.Valor) nodo.Derecha = Insertar(nodo.Derecha, valor);
    return nodo;
}

static bool Existe(Nodo? nodo, int valor) =>
    nodo is not null && (valor == nodo.Valor || Existe(valor < nodo.Valor ? nodo.Izquierda : nodo.Derecha, valor));

sealed class Nodo
{
    public Nodo(int valor) => Valor = valor;
    public int Valor { get; }
    public Nodo? Izquierda { get; set; }
    public Nodo? Derecha { get; set; }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Recorrido de árboles

**Clave** `recorrido-arbol`
**Definición** Inorden visita izquierda, raíz y derecha. Preorden visita la raíz antes de recorrer sus dos hijos.
**Búsqueda** recorrido inorden, recorrido preorden, árboles, visitar nodo, traversal
**Para recordar** En un árbol binario de búsqueda, el recorrido inorden entrega los valores ordenados.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.collections.generic.sortedset-1?view=net-10.0

#### Comparar inorden y preorden con el mismo árbol

**Clave** `recorrer-en-orden`
**Objetivo** Observa dónde aparece la raíz en cada resultado.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2,4,6,8,12\n8,4,2,6,12\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

var raiz = new Nodo(8, new Nodo(4, new Nodo(2), new Nodo(6)), new Nodo(12));
var enOrden = new List<int>();
var preOrden = new List<int>();
Inorden(raiz, enOrden);
Preorden(raiz, preOrden);
Console.WriteLine(string.Join(",", enOrden));
Console.WriteLine(string.Join(",", preOrden));

static void Inorden(Nodo? nodo, List<int> salida)
{
    if (nodo is null) return;
    Inorden(nodo.Izquierda, salida);
    salida.Add(nodo.Valor);
    Inorden(nodo.Derecha, salida);
}

static void Preorden(Nodo? nodo, List<int> salida)
{
    if (nodo is null) return;
    salida.Add(nodo.Valor);
    Preorden(nodo.Izquierda, salida);
    Preorden(nodo.Derecha, salida);
}

sealed record Nodo(int Valor, Nodo? Izquierda = null, Nodo? Derecha = null);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Complejidad temporal y espacial

**Clave** `complejidad`
**Definición** La complejidad temporal describe cómo crece el trabajo con la entrada. La espacial describe cómo crece la memoria adicional.
**Búsqueda** complejidad, Big O, O(n), O(log n), memoria auxiliar, comparaciones
**Para recordar** Una búsqueda binaria iterativa requiere datos ordenados. Su peor caso es O(log n) en tiempo y O(1) en espacio auxiliar.
**Ver también** `algoritmos/busqueda`
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.array.binarysearch?view=net-10.0

#### Contar consultas en dos búsquedas del último valor

**Clave** `contar-comparaciones`
**Objetivo** Compara el trabajo de ambos algoritmos sobre el mismo array ordenado.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Lineal: 8\nBinaria: 4\n","stderr":"","status":0}

```csharp
using System;

int[] numeros = { 1, 2, 3, 4, 5, 6, 7, 8 };
int lineal = 0;
foreach (int numero in numeros)
{
    lineal++;
    if (numero == 8) break;
}

int binaria = 0;
int izquierda = 0;
int derecha = numeros.Length - 1;
while (izquierda <= derecha)
{
    int medio = izquierda + (derecha - izquierda) / 2;
    binaria++;
    if (numeros[medio] == 8) break;
    if (numeros[medio] < 8) izquierda = medio + 1;
    else derecha = medio - 1;
}

Console.WriteLine($"Lineal: {lineal}");
Console.WriteLine($"Binaria: {binaria}");
```

```bash
dotnet run --project Ejemplo.csproj
```

## Fuentes

- [Tipos de C# en Microsoft Learn](https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/)
- [Referencias anulables en Microsoft Learn](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/nullable-reference-types)
- [Advertencias de nulabilidad y CS8602](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/nullable-warnings)
- [Versiones de C# y .NET](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/language-versioning)
- [Operadores aritméticos y división](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/arithmetic-operators)
- [Conversiones numéricas integradas](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/numeric-conversions)
- [Error de compilación CS0029](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/cs0029)
- [Comparación de cadenas en .NET](https://learn.microsoft.com/es-es/dotnet/standard/base-types/best-practices-strings)
- [Parámetros y modificadores](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/method-parameters)
- [Índices y rangos](https://learn.microsoft.com/es-es/dotnet/csharp/tutorials/ranges-indexes)
- [Expresiones de colección](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/collection-expressions)
- [Records](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/record)
- [Restricciones de genéricos](https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/generics/constraints-on-type-parameters)
- [Matemática genérica](https://learn.microsoft.com/es-es/dotnet/standard/generics/math)
- [Palabra contextual field](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/keywords/field)
