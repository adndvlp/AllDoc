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

## Fuentes

- [Tipos de C# en Microsoft Learn](https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/)
- [Referencias anulables en Microsoft Learn](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/nullable-reference-types)
- [Advertencias de nulabilidad y CS8602](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/nullable-warnings)
- [Versiones de C# y .NET](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/language-versioning)
- [Operadores aritméticos y división](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/arithmetic-operators)
- [Conversiones numéricas integradas](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/numeric-conversions)
- [Error de compilación CS0029](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/cs0029)
