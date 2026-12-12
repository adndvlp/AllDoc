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

## Patrones

**Clave** `patrones`

### Definición

**Clave** `definicion`
**Definición** Un patrón prueba el tipo, valor o forma de una expresión con `is` o `switch`.
**Búsqueda** pattern matching, patrones C#, is, switch
**Para recordar** Un patrón de declaración también extrae el valor convertido cuando coincide.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns

#### Distinguir texto de otros tipos

**Clave** `observar-un-patron`
**Objetivo** Distinguir texto de otros tipos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"DOC\nOtro\n","stderr":"","status":0}

```csharp
using System;

foreach (object entrada in new object[] { "DOC", 4 })
    Console.WriteLine(entrada is string texto ? texto : "Otro");
```

```bash
dotnet run --project Ejemplo.csproj
```

### Patrones de tipo y constantes

**Clave** `tipo-constante`
**Definición** Un patrón de tipo comprueba compatibilidad. Un patrón constante reconoce un valor fijo como cero o `null`.
**Búsqueda** patrón de tipo, patrón constante, null
**Para recordar** Comprueba la constante especial antes de la rama general del mismo tipo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns

#### Probar cero, entero y ausencia

**Clave** `distinguir-cero`
**Objetivo** Probar cero, entero y ausencia.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cero\nEntero: 4\nAusente\n","stderr":"","status":0}

```csharp
using System;

foreach (object? valor in new object?[] { 0, 4, null })
{
    Console.WriteLine(valor switch
    {
        0 => "Cero",
        int n => $"Entero: {n}",
        null => "Ausente",
        _ => "Otro"
    });
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Patrones relacionales y lógicos

**Clave** `relacionales-logicos`
**Definición** Los patrones relacionales comparan con un límite constante. `and`, `or` y `not` combinan coincidencias.
**Búsqueda** and, or, not, intervalos
**Para recordar** `and` tiene mayor precedencia que `or`. Usa paréntesis al combinar intervalos.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns

#### Probar límites inclusivos

**Clave** `clasificar-notas`
**Objetivo** Probar límites inclusivos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Fuera\nEn curso\nAprobada\nFuera\n","stderr":"","status":0}

```csharp
using System;

foreach (int nota in new[] { -1, 0, 100, 101 })
    Console.WriteLine(nota switch
    {
        < 0 or > 100 => "Fuera",
        >= 60 and <= 100 => "Aprobada",
        _ => "En curso"
    });
```

```bash
dotnet run --project Ejemplo.csproj
```

### Patrones de propiedad

**Clave** `propiedad`
**Definición** Un patrón de propiedad comprueba miembros por su nombre y requiere un valor exterior presente.
**Búsqueda** property pattern, propiedades, patrón recursivo
**Para recordar** Puedes comprobar una constante y una relación en dos miembros del mismo objeto.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns

#### Identificar una cuenta activa con saldo negativo

**Clave** `detectar-saldo-critico`
**Objetivo** Identificar una cuenta activa con saldo negativo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\nFalse\n","stderr":"","status":0}

```csharp
using System;

foreach (Cuenta? cuenta in new Cuenta?[] { new(true, -2), new(false, -2), null })
    Console.WriteLine(cuenta is { Activa: true, Saldo: < 0 });

sealed record Cuenta(bool Activa, decimal Saldo);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Patrones posicionales

**Clave** `posicionales`
**Definición** Un patrón posicional comprueba componentes en el orden de una tupla o de su deconstrucción.
**Búsqueda** positional pattern, Deconstruct, tupla
**Para recordar** Usa nombres de propiedades cuando el orden de los componentes resulte ambiguo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns

#### Distinguir origen, eje X y otro punto

**Clave** `leer-coordenadas`
**Objetivo** Distinguir origen, eje X y otro punto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Origen\nEje X: 4\nOtro punto\n","stderr":"","status":0}

```csharp
using System;

foreach (var punto in new[] { (0, 0), (4, 0), (4, 2) })
    Console.WriteLine(punto switch
    {
        (0, 0) => "Origen",
        (var x, 0) => $"Eje X: {x}",
        _ => "Otro punto"
    });
```

```bash
dotnet run --project Ejemplo.csproj
```

### Patrones de lista

**Clave** `lista`
**Definición** Un patrón de lista compara longitud y posiciones de una secuencia indexable. Una porción `..` permite elementos intermedios.
**Búsqueda** list patterns, slice pattern, patrones de lista
**Para recordar** `[1, .., 0]` requiere ambos extremos, incluso cuando no hay elementos intermedios.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns

#### Comprobar los extremos de cuatro secuencias

**Clave** `reconocer-extremos`
**Objetivo** Comprobar los extremos de cuatro secuencias.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `11.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nTrue\nFalse\nFalse\n","stderr":"","status":0}

```csharp
using System;

foreach (int[] datos in new[] { new[] { 1, 0 }, new[] { 1, 9, 0 }, new[] { 1 }, Array.Empty<int>() })
    Console.WriteLine(datos is [1, .., 0]);
```

```bash
dotnet run --project Ejemplo.csproj
```

### switch expression y exhaustividad

**Clave** `switch-expression`
**Definición** Una expresión `switch` devuelve el valor del primer brazo que coincide. El descarte `_` cubre valores restantes.
**Búsqueda** switch expression, exhaustividad, descarte
**Para recordar** Un enum puede contener números sin miembro nombrado. Decide qué resultado obtendrán.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns

#### Cubrir un valor de enum sin nombre

**Clave** `agregar-caso-restante`
**Objetivo** Cubrir un valor de enum sin nombre.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Nuevo\nCompletado\nDesconocido\n","stderr":"","status":0}

```csharp
using System;

foreach (Estado valor in new[] { Estado.Nuevo, Estado.Completado, (Estado)7 })
    Console.WriteLine(valor switch { Estado.Nuevo => "Nuevo", Estado.Completado => "Completado", _ => "Desconocido" });

enum Estado { Nuevo, Completado }
```

```bash
dotnet run --project Ejemplo.csproj
```

### Guards when

**Clave** `when`
**Definición** La guarda `when` añade una condición booleana que se evalúa después del patrón.
**Búsqueda** when guard, guarda switch
**Para recordar** Si la guarda falla, se consideran los brazos siguientes.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/operators/patterns

#### Evaluar una guarda con un umbral

**Clave** `aplicar-minimo-variable`
**Objetivo** Evaluar una guarda con un umbral.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Aceptado\nInsuficiente\nInválido\n","stderr":"","status":0}

```csharp
using System;

int minimo = 5;
foreach (object valor in new object[] { 7, 2, "7" })
    Console.WriteLine(valor switch
    {
        int n when n >= minimo => "Aceptado",
        int => "Insuficiente",
        _ => "Inválido"
    });
```

```bash
dotnet run --project Ejemplo.csproj
```


## Delegados y eventos

**Clave** `delegados-y-eventos`

### Definición

**Clave** `definicion`
**Definición** Un delegado representa operaciones que comparten una firma. Puedes guardarlo, pasarlo como argumento e invocarlo después.
**Búsqueda** delegado C#, función como valor, firma
**Para recordar** Puedes cambiar la operación asociada sin cambiar cómo la invocas.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview

#### Cambiar la operación guardada

**Clave** `elegir-operacion`
**Objetivo** Cambiar la operación guardada.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6\n9\n","stderr":"","status":0}

```csharp
using System;

Func<int, int> operar = n => n * 2;
Console.WriteLine(operar(3));
operar = n => n * n;
Console.WriteLine(operar(3));
```

```bash
dotnet run --project Ejemplo.csproj
```

### delegate

**Clave** `delegate`
**Definición** La declaración `delegate` crea un tipo con nombre y una firma propia. Los métodos compatibles se pueden asignar a ese tipo.
**Búsqueda** delegate, grupo de métodos, delegado con nombre
**Para recordar** La firma fija cuántos argumentos recibe la operación y qué devuelve.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview

#### Asignar un método a un delegado propio

**Clave** `declarar-un-delegado`
**Objetivo** Asignar un método a un delegado propio.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9\n3\n","stderr":"","status":0}

```csharp
using System;

Calculo combinar = Sumar;
Console.WriteLine(combinar(6, 3));
combinar = Restar;
Console.WriteLine(combinar(6, 3));

static int Sumar(int a, int b) => a + b;
static int Restar(int a, int b) => a - b;

delegate int Calculo(int izquierda, int derecha);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Action y Func

**Clave** `action-func`
**Definición** `Action` describe una operación sin resultado. En `Func`, el último argumento de tipo identifica el resultado.
**Búsqueda** Action, Func, tipos de delegado
**Para recordar** Separa la operación que calcula de la que usa o muestra su resultado.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview

#### Calcular e imprimir con firmas distintas

**Clave** `separar-calculo-y-salida`
**Objetivo** Calcular e imprimir con firmas distintas.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Resultado: 12\n","stderr":"","status":0}

```csharp
using System;

Func<int, int> triplicar = n => n * 3;
Action<int> mostrar = n => Console.WriteLine($"Resultado: {n}");
mostrar(triplicar(4));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Predicate

**Clave** `predicate`
**Definición** `Predicate<T>` recibe un elemento y devuelve una condición booleana. `Array.FindAll` acepta ese delegado como criterio de selección.
**Búsqueda** Predicate, bool, FindAll
**Para recordar** Una colección sin coincidencias produce una selección vacía.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview

#### Pasar un criterio al mismo método dos veces

**Clave** `elegir-pares`
**Objetivo** Pasar un criterio al mismo método dos veces.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2,4\n0\n","stderr":"","status":0}

```csharp
using System;

Predicate<int> esPar = n => n % 2 == 0;
Console.WriteLine(string.Join(",", Array.FindAll(new[] { 1, 2, 3, 4 }, esPar)));
Console.WriteLine(Array.FindAll(new[] { 1, 3, 5 }, esPar).Length);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Expresiones lambda

**Clave** `lambda`
**Definición** Una lambda declara una operación breve con una expresión o un bloque. El tipo de destino ayuda a inferir sus parámetros.
**Búsqueda** lambda, =>, expresión o bloque
**Para recordar** En una lambda de bloque que devuelve un valor, la salida se indica con `return`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview

#### Usar una lambda de expresión y otra de bloque

**Clave** `componer-lambdas`
**Objetivo** Usar una lambda de expresión y otra de bloque.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"6\n10\n","stderr":"","status":0}

```csharp
using System;

Func<int, int> sumarUno = n => n + 1;
Func<int, int> duplicar = n =>
{
    int resultado = n * 2;
    return resultado;
};
Console.WriteLine(sumarUno(5));
Console.WriteLine(duplicar(5));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Capturas y closures

**Clave** `closures`
**Definición** Una lambda puede capturar una variable de su entorno. Al invocarla observa el valor actual de esa variable.
**Búsqueda** closure, captura, variable capturada
**Para recordar** Guarda una copia en otra variable si la llamada debe conservar el valor de partida.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview

#### Comparar captura y valor guardado

**Clave** `observar-captura-cambiante`
**Objetivo** Comparar captura y valor guardado.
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

int umbral = 4;
int fijo = umbral;
Func<int, bool> actual = n => n >= umbral;
Func<int, bool> inicial = n => n >= fijo;

Console.WriteLine(actual(5));
umbral = 6;
Console.WriteLine(actual(5));
Console.WriteLine(inicial(5));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Eventos y suscripción

**Clave** `event`
**Definición** Un evento permite suscribirse a una notificación. La clase que lo declara decide cuándo emitirla.
**Búsqueda** event, suscripción, publicar, +=, -=
**Para recordar** Conserva el mismo delegado para retirar una suscripción con `-=`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/delegates-overview

#### Dejar de recibir notificaciones

**Clave** `suscribir-y-quitar`
**Objetivo** Dejar de recibir notificaciones.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Avisos: 1\n","stderr":"","status":0}

```csharp
using System;

var contador = new Contador();
int avisos = 0;
Action escuchar = () => avisos++;
contador.Cambio += escuchar;
contador.Avisar();
contador.Cambio -= escuchar;
contador.Avisar();
Console.WriteLine($"Avisos: {avisos}");

sealed class Contador
{
    public event Action? Cambio;
    public void Avisar() => Cambio?.Invoke();
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### EventHandler

**Clave** `event-handler`
**Definición** `EventHandler<TEventArgs>` ofrece una firma común para identificar el emisor y enviar datos junto a un aviso.
**Búsqueda** EventHandler, EventArgs, sender
**Para recordar** El emisor identifica el origen. Los argumentos describen lo que ocurrió.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.eventhandler-1

#### Comprobar el emisor y el valor publicados

**Clave** `recibir-datos-del-aviso`
**Objetivo** Comprobar el emisor y el valor publicados.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `12.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Emisor correcto: True\nCantidad: 4\n","stderr":"","status":0}

```csharp
using System;

var canal = new Canal();
canal.Recibido += (emisor, dato) =>
{
    Console.WriteLine($"Emisor correcto: {ReferenceEquals(emisor, canal)}");
    Console.WriteLine($"Cantidad: {dato.Cantidad}");
};
canal.Publicar(4);

sealed class Dato(int cantidad) : EventArgs
{
    public int Cantidad { get; } = cantidad;
}

sealed class Canal
{
    public event EventHandler<Dato>? Recibido;
    public void Publicar(int cantidad) => Recibido?.Invoke(this, new Dato(cantidad));
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Métodos de extensión

**Clave** `extension-methods`
**Definición** Un método estático con `this` en el primer parámetro puede llamarse con sintaxis de instancia si está en ámbito.
**Búsqueda** extension method, this, métodos de extensión
**Para recordar** El compilador resuelve la extensión al compilar. El método solo usa los miembros accesibles del receptor.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/extension-methods

#### Comparar las dos formas de llamar a una extensión

**Clave** `llamar-un-metodo-de-extension`
**Objetivo** Comparar las dos formas de llamar a una extensión.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"DOC\nDOC\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(" doc ".Normalizar());
Console.WriteLine(TextoExtensions.Normalizar(" doc "));

static class TextoExtensions
{
    public static string Normalizar(this string texto) => texto.Trim().ToUpperInvariant();
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Bloques de extensión

**Clave** `extension-blocks`
**Definición** C# 14 reúne miembros relacionados en un bloque `extension`. También permite definir propiedades de extensión.
**Búsqueda** extension blocks, extensión C# 14, propiedad de extensión
**Para recordar** Declara el bloque en una clase estática no anidada. La propiedad se resuelve al compilar.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/programming-guide/classes-and-structs/extension-methods

#### Leer una propiedad de extensión con dos receptores

**Clave** `agregar-propiedad-de-extension`
**Objetivo** Leer una propiedad de extensión con dos receptores.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `14.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3\n0\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(" DOC ".LongitudUtil);
Console.WriteLine("".LongitudUtil);

static class TextoExtensions
{
    extension(string texto)
    {
        public int LongitudUtil => texto.Trim().Length;
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```


## LINQ

**Clave** `linq`

### Definición

**Clave** `definicion`
**Definición** LINQ reúne operadores tipados para seleccionar, ordenar y combinar datos.
**Búsqueda** LINQ, Language Integrated Query, consultas en memoria
**Para recordar** Cada operador transforma la secuencia según su contrato. Puedes decidir cuándo materializarla.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Filtrar y después proyectar

**Clave** `encadenar-operadores`
**Objetivo** Filtrar y después proyectar.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"20,40\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

int[] datos = { 1, 2, 3, 4 };
Console.WriteLine(string.Join(",", datos.Where(n => n % 2 == 0).Select(n => n * 10)));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Sintaxis de consulta y de métodos

**Clave** `sintaxis`
**Definición** Puedes escribir algunas consultas con cláusulas como `from` y `where`, o con métodos. El compilador traduce las cláusulas a llamadas.
**Búsqueda** query syntax, method syntax, from where select
**Para recordar** Compara ambas formas manteniendo la fuente y las operaciones.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Comparar los resultados de ambas sintaxis

**Clave** `comparar-sintaxis`
**Objetivo** Comparar los resultados de ambas sintaxis.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"16,25\nTrue\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

int[] datos = { 1, 4, 5 };
var consulta = from n in datos where n > 2 select n * n;
var metodos = datos.Where(n => n > 2).Select(n => n * n);
Console.WriteLine(string.Join(",", consulta));
Console.WriteLine(consulta.SequenceEqual(metodos));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Where

**Clave** `where`
**Definición** `Where` selecciona los elementos que cumplen un predicado. En LINQ to Objects el filtro se aplica al recorrer la consulta.
**Búsqueda** Where, Enumerable.Where, filtrar pendientes, predicado, tareas vencidas
**Para recordar** Filtra primero las pendientes y compara las fechas presentes con el reloj fijo UTC.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.linq.enumerable.where
**Ver también** `linq/ejecucion-diferida`, `asincronia-y-concurrencia/cancelacion`

#### Encontrar pendientes y vencidas en la semilla

**Clave** `filtrar-pendientes`
**Objetivo** Encontrar pendientes y vencidas en la semilla.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Pendientes: 1,3,4,6\nAna: 2\nVencidas: 1\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

User[] usuarios = { new(1, "Ana"), new(2, "Luis"), new(3, "Eva") };
TodoItem[] tareas =
{
    new(1, 1, "Leer", Priority.High, false, Utc(14), 2.0m),
    new(2, 1, "Probar", Priority.Medium, true, Utc(15), 1.5m),
    new(3, 1, "Revisar", Priority.High, false, Utc(16), 3.0m),
    new(4, 2, "Leer", Priority.Low, false, null, 0.5m),
    new(5, 2, "Publicar", Priority.Medium, true, Utc(17), 2.0m),
    new(6, 2, "Diseñar", Priority.High, false, Utc(16), 4.0m)
};

DateTimeOffset reloj = Utc(15);
int ana = usuarios.Single(user => user.Name == "Ana").Id;
var pendientes = tareas.Where(tarea => !tarea.IsDone).OrderBy(tarea => tarea.Id).ToArray();

Console.WriteLine("Pendientes: " + string.Join(",", pendientes.Select(tarea => tarea.Id)));
Console.WriteLine($"Ana: {pendientes.Count(tarea => tarea.UserId == ana)}");
Console.WriteLine($"Vencidas: {pendientes.Count(tarea => tarea.DueAt is { } vence && vence < reloj)}");

static DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);

sealed record User(int Id, string Name);
sealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);
enum Priority { Low, Medium, High }
```

```bash
dotnet run --project Ejemplo.csproj
```

### Select y SelectMany

**Clave** `select`
**Definición** `Select` proyecta un resultado por elemento. `SelectMany` concatena los elementos de las secuencias proyectadas.
**Búsqueda** Select, SelectMany, proyectar, aplanar
**Para recordar** Una secuencia interna vacía aporta cero elementos al aplanar.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Contrastar proyección y aplanado

**Clave** `transformar-y-aplanar`
**Objetivo** Contrastar proyección y aplanado.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2,0,1\nAna,Luis,Eva\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

string[][] equipos = { new[] { "Ana", "Luis" }, Array.Empty<string>(), new[] { "Eva" } };
Console.WriteLine(string.Join(",", equipos.Select(equipo => equipo.Length)));
Console.WriteLine(string.Join(",", equipos.SelectMany(equipo => equipo)));
```

```bash
dotnet run --project Ejemplo.csproj
```

### OrderBy y ThenBy

**Clave** `order-by`
**Definición** `OrderBy` establece el criterio principal y `ThenBy` agrega un criterio para los empates.
**Búsqueda** OrderBy, ThenBy, ordenar, desempate, fechas nulas
**Para recordar** Decide dónde quedan las fechas nulas y usa el ID para desempatar.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Ordenar fechas con empates y ausencias

**Clave** `ordenar-por-fecha-e-id`
**Objetivo** Ordenar fechas con empates y ausencias.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1,2,3,6,5,4\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

User[] usuarios = { new(1, "Ana"), new(2, "Luis"), new(3, "Eva") };
TodoItem[] tareas =
{
    new(1, 1, "Leer", Priority.High, false, Utc(14), 2.0m),
    new(2, 1, "Probar", Priority.Medium, true, Utc(15), 1.5m),
    new(3, 1, "Revisar", Priority.High, false, Utc(16), 3.0m),
    new(4, 2, "Leer", Priority.Low, false, null, 0.5m),
    new(5, 2, "Publicar", Priority.Medium, true, Utc(17), 2.0m),
    new(6, 2, "Diseñar", Priority.High, false, Utc(16), 4.0m)
};

var ordenadas = tareas.OrderBy(tarea => tarea.DueAt is null)
    .ThenBy(tarea => tarea.DueAt)
    .ThenBy(tarea => tarea.Id);
Console.WriteLine(string.Join(",", ordenadas.Select(tarea => tarea.Id)));

static DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);

sealed record User(int Id, string Name);
sealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);
enum Priority { Low, Medium, High }
```

```bash
dotnet run --project Ejemplo.csproj
```

### GroupBy

**Clave** `group-by`
**Definición** `GroupBy` reúne elementos por una clave común. Cada grupo ofrece su clave y sus elementos.
**Búsqueda** GroupBy, agrupación, IGrouping, prioridad
**Para recordar** Ordena las claves si importa el orden de salida.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Contar pendientes por prioridad

**Clave** `agrupar-pendientes`
**Objetivo** Contar pendientes por prioridad.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Low: 1\nHigh: 3\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

User[] usuarios = { new(1, "Ana"), new(2, "Luis"), new(3, "Eva") };
TodoItem[] tareas =
{
    new(1, 1, "Leer", Priority.High, false, Utc(14), 2.0m),
    new(2, 1, "Probar", Priority.Medium, true, Utc(15), 1.5m),
    new(3, 1, "Revisar", Priority.High, false, Utc(16), 3.0m),
    new(4, 2, "Leer", Priority.Low, false, null, 0.5m),
    new(5, 2, "Publicar", Priority.Medium, true, Utc(17), 2.0m),
    new(6, 2, "Diseñar", Priority.High, false, Utc(16), 4.0m)
};

var grupos = tareas.Where(tarea => !tarea.IsDone).GroupBy(tarea => tarea.Priority).OrderBy(grupo => grupo.Key);
foreach (var grupo in grupos)
    Console.WriteLine($"{grupo.Key}: {grupo.Count()}");

static DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);

sealed record User(int Id, string Name);
sealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);
enum Priority { Low, Medium, High }
```

```bash
dotnet run --project Ejemplo.csproj
```

### Join y GroupJoin

**Clave** `join`
**Definición** `Join` devuelve pares con claves coincidentes. `GroupJoin` asocia cada elemento izquierdo con su grupo, que puede estar vacío.
**Búsqueda** Join, GroupJoin, Left Join, DefaultIfEmpty, Eva
**Para recordar** Usa `DefaultIfEmpty` al aplanar si necesitas conservar los usuarios sin tareas.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/standard-query-operators/join-operations

#### Comparar unión interna y unión externa

**Clave** `conservar-usuarios-sin-tareas`
**Objetivo** Comparar unión interna y unión externa.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Join: Ana,Luis\nAna: 1,2,3\nLuis: 4,5,6\nEva: ninguna\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

User[] usuarios = { new(1, "Ana"), new(2, "Luis"), new(3, "Eva") };
TodoItem[] tareas =
{
    new(1, 1, "Leer", Priority.High, false, Utc(14), 2.0m),
    new(2, 1, "Probar", Priority.Medium, true, Utc(15), 1.5m),
    new(3, 1, "Revisar", Priority.High, false, Utc(16), 3.0m),
    new(4, 2, "Leer", Priority.Low, false, null, 0.5m),
    new(5, 2, "Publicar", Priority.Medium, true, Utc(17), 2.0m),
    new(6, 2, "Diseñar", Priority.High, false, Utc(16), 4.0m)
};

var interno = usuarios.Join(tareas, user => user.Id, tarea => tarea.UserId, (user, _) => user.Name);
Console.WriteLine("Join: " + string.Join(",", interno.Distinct().OrderBy(nombre => nombre, StringComparer.Ordinal)));

var externo = from user in usuarios
              join tarea in tareas on user.Id equals tarea.UserId into grupo
              from tarea in grupo.DefaultIfEmpty()
              select (user.Name, TareaId: tarea?.Id);
foreach (var grupo in externo.GroupBy(fila => fila.Name))
{
    var ids = grupo.Where(fila => fila.TareaId.HasValue).Select(fila => fila.TareaId).OrderBy(id => id).ToArray();
    Console.WriteLine($"{grupo.Key}: {(ids.Length == 0 ? "ninguna" : string.Join(",", ids))}");
}

static DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);

sealed record User(int Id, string Name);
sealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);
enum Priority { Low, Medium, High }
```

```bash
dotnet run --project Ejemplo.csproj
```

### Distinct y operaciones de conjuntos

**Clave** `conjuntos`
**Definición** `Distinct` elimina duplicados. `Union`, `Intersect` y `Except` combinan secuencias según un criterio de igualdad.
**Búsqueda** Distinct, Union, Intersect, Except, conjuntos
**Para recordar** Si el orden forma parte de la salida, aplícalo explícitamente al resultado.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Consultar unión, intersección y diferencia

**Clave** `comparar-conjuntos`
**Objetivo** Consultar unión, intersección y diferencia.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1,2\n1,2,3\n2\n1\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

int[] a = { 2, 1, 1 };
int[] b = { 2, 3 };
Console.WriteLine(string.Join(",", a.Distinct().OrderBy(n => n)));
Console.WriteLine(string.Join(",", a.Union(b).OrderBy(n => n)));
Console.WriteLine(string.Join(",", a.Intersect(b).OrderBy(n => n)));
Console.WriteLine(string.Join(",", a.Except(b).OrderBy(n => n)));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Any y All

**Clave** `any-all`
**Definición** `Any` pregunta si hay una coincidencia. `All` pregunta si cada elemento cumple la condición.
**Búsqueda** Any, All, cuantificador, secuencia vacía
**Para recordar** En una secuencia vacía, `Any` devuelve `false` y `All` devuelve `true`.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Probar cuantificadores con entradas vacías

**Clave** `evaluar-cuantificadores`
**Objetivo** Probar cuantificadores con entradas vacías.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\nFalse\nTrue\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

int[] datos = { 1, -1 };
int[] vacio = Array.Empty<int>();
Console.WriteLine(datos.Any(n => n > 0));
Console.WriteLine(datos.All(n => n > 0));
Console.WriteLine(vacio.Any());
Console.WriteLine(vacio.All(n => n > 0));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Count y agregaciones

**Clave** `agregaciones`
**Definición** `Count` devuelve la cantidad de elementos. `Sum`, `Min`, `Max` y `Average` resumen valores.
**Búsqueda** Count, Sum, Min, Max, Average, agregaciones
**Para recordar** Comprueba el contrato para una entrada vacía antes de pedir un mínimo o promedio.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Contar y sumar horas pendientes

**Clave** `resumir-horas`
**Objetivo** Contar y sumar horas pendientes.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Cantidad: 4\nSuma: 9.5\nPromedio: 2.375\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;
using System.Globalization;

User[] usuarios = { new(1, "Ana"), new(2, "Luis"), new(3, "Eva") };
TodoItem[] tareas =
{
    new(1, 1, "Leer", Priority.High, false, Utc(14), 2.0m),
    new(2, 1, "Probar", Priority.Medium, true, Utc(15), 1.5m),
    new(3, 1, "Revisar", Priority.High, false, Utc(16), 3.0m),
    new(4, 2, "Leer", Priority.Low, false, null, 0.5m),
    new(5, 2, "Publicar", Priority.Medium, true, Utc(17), 2.0m),
    new(6, 2, "Diseñar", Priority.High, false, Utc(16), 4.0m)
};

var horas = tareas.Where(tarea => !tarea.IsDone).Select(tarea => tarea.EstimatedHours).ToArray();
Console.WriteLine($"Cantidad: {horas.Length}");
Console.WriteLine("Suma: " + horas.Sum().ToString("0.0", CultureInfo.InvariantCulture));
Console.WriteLine("Promedio: " + horas.Average().ToString(CultureInfo.InvariantCulture));

static DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);

sealed record User(int Id, string Name);
sealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);
enum Priority { Low, Medium, High }
```

```bash
dotnet run --project Ejemplo.csproj
```

### First y FirstOrDefault

**Clave** `first`
**Definición** `First` obtiene el primer resultado y falla si falta. `FirstOrDefault` devuelve un valor predeterminado cuando no encuentra elementos.
**Búsqueda** First, FirstOrDefault, primera fila, ausencia
**Para recordar** Define un orden explícito antes de seleccionar la primera fila cuando la posición tiene significado.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Encontrar la primera pendiente y manejar ausencia

**Clave** `encontrar-primera-tarea`
**Objetivo** Encontrar la primera pendiente y manejar ausencia.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Primera: 1\nEva: ninguna\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

User[] usuarios = { new(1, "Ana"), new(2, "Luis"), new(3, "Eva") };
TodoItem[] tareas =
{
    new(1, 1, "Leer", Priority.High, false, Utc(14), 2.0m),
    new(2, 1, "Probar", Priority.Medium, true, Utc(15), 1.5m),
    new(3, 1, "Revisar", Priority.High, false, Utc(16), 3.0m),
    new(4, 2, "Leer", Priority.Low, false, null, 0.5m),
    new(5, 2, "Publicar", Priority.Medium, true, Utc(17), 2.0m),
    new(6, 2, "Diseñar", Priority.High, false, Utc(16), 4.0m)
};

var primera = tareas.OrderBy(tarea => tarea.Id).First(tarea => !tarea.IsDone);
int eva = usuarios.Single(user => user.Name == "Eva").Id;
var ausente = tareas.FirstOrDefault(tarea => tarea.UserId == eva);
Console.WriteLine($"Primera: {primera.Id}");
Console.WriteLine($"Eva: {ausente?.Title ?? "ninguna"}");

static DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);

sealed record User(int Id, string Name);
sealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);
enum Priority { Low, Medium, High }
```

```bash
dotnet run --project Ejemplo.csproj
```

### Single y SingleOrDefault

**Clave** `single`
**Definición** `Single` exige una coincidencia. `SingleOrDefault` admite cero coincidencias y rechaza las coincidencias múltiples.
**Búsqueda** Single, SingleOrDefault, ID único, duplicados
**Para recordar** Elige una clave única cuando el contrato exige unicidad. En la semilla un título puede repetirse.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Distinguir ausencia y duplicados

**Clave** `detectar-multiplicidad`
**Objetivo** Distinguir ausencia y duplicados.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Por ID: Revisar\n99: ausente\nTítulo repetido\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

User[] usuarios = { new(1, "Ana"), new(2, "Luis"), new(3, "Eva") };
TodoItem[] tareas =
{
    new(1, 1, "Leer", Priority.High, false, Utc(14), 2.0m),
    new(2, 1, "Probar", Priority.Medium, true, Utc(15), 1.5m),
    new(3, 1, "Revisar", Priority.High, false, Utc(16), 3.0m),
    new(4, 2, "Leer", Priority.Low, false, null, 0.5m),
    new(5, 2, "Publicar", Priority.Medium, true, Utc(17), 2.0m),
    new(6, 2, "Diseñar", Priority.High, false, Utc(16), 4.0m)
};

Console.WriteLine($"Por ID: {tareas.Single(tarea => tarea.Id == 3).Title}");
Console.WriteLine($"99: {tareas.SingleOrDefault(tarea => tarea.Id == 99)?.Title ?? "ausente"}");
try { _ = tareas.SingleOrDefault(tarea => tarea.Title == "Leer"); }
catch (InvalidOperationException) { Console.WriteLine("Título repetido"); }

static DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);

sealed record User(int Id, string Name);
sealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);
enum Priority { Low, Medium, High }
```

```bash
dotnet run --project Ejemplo.csproj
```

### Skip y Take

**Clave** `paginacion`
**Definición** `Skip` descarta elementos de la secuencia y `Take` limita los siguientes.
**Búsqueda** Skip, Take, paginación, offset
**Para recordar** Define el orden y calcula el desplazamiento con un índice de página de origen cero.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Tomar la segunda página de tareas

**Clave** `obtener-pagina`
**Objetivo** Tomar la segunda página de tareas.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"3,4\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

User[] usuarios = { new(1, "Ana"), new(2, "Luis"), new(3, "Eva") };
TodoItem[] tareas =
{
    new(1, 1, "Leer", Priority.High, false, Utc(14), 2.0m),
    new(2, 1, "Probar", Priority.Medium, true, Utc(15), 1.5m),
    new(3, 1, "Revisar", Priority.High, false, Utc(16), 3.0m),
    new(4, 2, "Leer", Priority.Low, false, null, 0.5m),
    new(5, 2, "Publicar", Priority.Medium, true, Utc(17), 2.0m),
    new(6, 2, "Diseñar", Priority.High, false, Utc(16), 4.0m)
};

const int tamaño = 2;
const int indice = 1;
var pagina = tareas.OrderBy(tarea => tarea.Id).Skip(indice * tamaño).Take(tamaño);
Console.WriteLine(string.Join(",", pagina.Select(tarea => tarea.Id)));

static DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);

sealed record User(int Id, string Name);
sealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);
enum Priority { Low, Medium, High }
```

```bash
dotnet run --project Ejemplo.csproj
```

### ToList, ToArray y ToDictionary

**Clave** `materializacion`
**Definición** Estos operadores ejecutan una consulta y guardan sus resultados en una lista, array o diccionario.
**Búsqueda** ToList, ToArray, ToDictionary, materialización
**Para recordar** `ToDictionary` necesita una clave única. Materializar una secuencia de referencias conserva las referencias.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/linq/

#### Guardar copias de las filas y buscar por clave

**Clave** `materializar-tres-estructuras`
**Objetivo** Guardar copias de las filas y buscar por clave.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Lista: 2\nArray: 2\nClave 2: Luis\nDuplicado rechazado\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;
using System.Collections.Generic;

var origen = new List<(int Id, string Nombre)> { (1, "Ana"), (2, "Luis") };
var lista = origen.ToList();
var array = origen.ToArray();
var diccionario = origen.ToDictionary(fila => fila.Id, fila => fila.Nombre);
origen.Add((2, "Eva"));
Console.WriteLine($"Lista: {lista.Count}");
Console.WriteLine($"Array: {array.Length}");
Console.WriteLine($"Clave 2: {diccionario[2]}");
try { _ = origen.ToDictionary(fila => fila.Id); }
catch (ArgumentException) { Console.WriteLine("Duplicado rechazado"); }
```

```bash
dotnet run --project Ejemplo.csproj
```

### Ejecución diferida

**Clave** `ejecucion-diferida`
**Definición** Una consulta diferida conserva las operaciones y lee la fuente al enumerarla. Una enumeración posterior puede observar cambios en la fuente.
**Búsqueda** ejecución diferida, deferred execution, IEnumerable, snapshot
**Para recordar** Materializa con `ToArray` o `ToList` para conservar el resultado de un recorrido.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/linq/deferred-execution-lazy-evaluation

#### Comparar dos recorridos y una copia

**Clave** `repetir-consulta`
**Objetivo** Comparar dos recorridos y una copia.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Primera: 2\nSegunda: 2,4\nCopia: 2\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;
using System.Collections.Generic;

var datos = new List<int> { 1, 2, 3 };
var pares = datos.Where(n => n % 2 == 0);
int[] copia = pares.ToArray();
Console.WriteLine("Primera: " + string.Join(",", copia));
datos.Add(4);
Console.WriteLine("Segunda: " + string.Join(",", pares));
Console.WriteLine("Copia: " + string.Join(",", copia));
```

```bash
dotnet run --project Ejemplo.csproj
```

### IEnumerable e IQueryable

**Clave** `queryable`
**Definición** `IEnumerable<T>` permite recorrer elementos. `IQueryable<T>` expone una expresión y un proveedor que puede interpretarla.
**Búsqueda** IEnumerable, IQueryable, expression tree, proveedor LINQ
**Para recordar** `AsQueryable` sobre un array sigue usando datos en memoria. Una traducción a SQL depende del proveedor.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.linq.iqueryable-1

#### Examinar una consulta en memoria

**Clave** `observar-expresion-queryable`
**Objetivo** Examinar una consulta en memoria.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Where\n2,3\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;
using System.Linq.Expressions;

IQueryable<int> consulta = new[] { 1, 2, 3 }.AsQueryable().Where(n => n > 1);
if (consulta.Expression is MethodCallExpression llamada)
    Console.WriteLine(llamada.Method.Name);
Console.WriteLine(string.Join(",", consulta));
```

```bash
dotnet run --project Ejemplo.csproj
```


## Excepciones y recursos

**Clave** `excepciones-y-recursos`

### Definición

**Clave** `definicion`
**Definición** Una excepción interrumpe el flujo habitual y se propaga hasta un controlador compatible.
**Búsqueda** excepciones, propagación, error de ejecución
**Para recordar** Captura donde puedas recuperar la operación o informar del fallo con contexto.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/exception-handling-statements

#### Capturar un fallo en el llamador

**Clave** `propagar-hasta-el-controlador`
**Objetivo** Capturar un fallo en el llamador.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Operación inválida\nContinúa\n","stderr":"","status":0}

```csharp
using System;

try { Procesar(); }
catch (InvalidOperationException) { Console.WriteLine("Operación inválida"); }
Console.WriteLine("Continúa");

static void Procesar() => throw new InvalidOperationException("Sin elementos");
```

```bash
dotnet run --project Ejemplo.csproj
```

### try y catch

**Clave** `try-catch`
**Definición** `try` delimita instrucciones que pueden fallar. `catch` maneja una excepción compatible con su tipo.
**Búsqueda** try catch, FormatException, parse
**Para recordar** Mantén pequeño el bloque protegido y define la respuesta al tipo de error que capturas.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/exception-handling-statements

#### Manejar un formato inválido

**Clave** `capturar-formato`
**Objetivo** Manejar un formato inválido.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\nFormato inválido\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

foreach (string texto in new[] { "4", "?" })
{
    try { Console.WriteLine(int.Parse(texto, CultureInfo.InvariantCulture)); }
    catch (FormatException) { Console.WriteLine("Formato inválido"); }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Catch múltiple y filtros

**Clave** `catch-filtros`
**Definición** Puedes encadenar controladores y usar `when` para evaluar una condición adicional.
**Búsqueda** catch múltiple, when, exception filters
**Para recordar** Cuando el filtro falla, se prueba el siguiente controlador compatible.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/exception-handling-statements

#### Elegir un controlador por el parámetro afectado

**Clave** `distinguir-argumentos`
**Objetivo** Elegir un controlador por el parámetro afectado.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Título ausente\nOtro argumento\n","stderr":"","status":0}

```csharp
using System;

foreach (string nombre in new[] { "titulo", "id" })
{
    try { throw new ArgumentException("Valor requerido", nombre); }
    catch (ArgumentException error) when (error.ParamName == "titulo") { Console.WriteLine("Título ausente"); }
    catch (ArgumentException) { Console.WriteLine("Otro argumento"); }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### finally

**Clave** `finally`
**Definición** `finally` ejecuta instrucciones de limpieza al salir del bloque por retorno, flujo normal o propagación de una excepción.
**Búsqueda** finally, limpieza, return, try finally
**Para recordar** Usa el bloque para limpiar el estado adquirido por la operación.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/exception-handling-statements

#### Limpiar al retornar de un método

**Clave** `limpiar-antes-de-retornar`
**Objetivo** Limpiar al retornar de un método.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Trabajo\nLimpieza\n7\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Procesar());

static int Procesar()
{
    try
    {
        Console.WriteLine("Trabajo");
        return 7;
    }
    finally { Console.WriteLine("Limpieza"); }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### throw y relanzamiento

**Clave** `throw`
**Definición** `throw` inicia una excepción. Dentro de su `catch`, `throw;` la vuelve a propagar conservando el punto original de la traza.
**Búsqueda** throw, relanzamiento, stack trace
**Para recordar** Relanza cuando el controlador pueda registrar contexto y el llamador deba resolver el fallo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/exception-handling-statements

#### Registrar y relanzar la excepción

**Clave** `relanzar-al-llamador`
**Objetivo** Registrar y relanzar la excepción.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Registrada\nMisma excepción: True\n","stderr":"","status":0}

```csharp
using System;

var original = new InvalidOperationException("Sin datos");
try
{
    try { throw original; }
    catch (InvalidOperationException)
    {
        Console.WriteLine("Registrada");
        throw;
    }
}
catch (InvalidOperationException recibida)
{
    Console.WriteLine($"Misma excepción: {ReferenceEquals(original, recibida)}");
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Excepciones propias

**Clave** `excepciones-propias`
**Definición** Una excepción propia expresa un fallo que el llamador necesita distinguir por su tipo.
**Búsqueda** custom exception, excepción propia, error de dominio
**Para recordar** Una propiedad puede transportar el ID afectado para que el llamador lo consulte directamente.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/exceptions/how-to-create-user-defined-exceptions

#### Capturar un error con el ID afectado

**Clave** `identificar-tarea-invalida`
**Objetivo** Capturar un error con el ID afectado.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Tarea inválida: 7\n","stderr":"","status":0}

```csharp
using System;

try { Registrar(7, " "); }
catch (TituloInvalidoException error) { Console.WriteLine($"Tarea inválida: {error.TareaId}"); }

static void Registrar(int id, string titulo)
{
    if (string.IsNullOrWhiteSpace(titulo)) throw new TituloInvalidoException(id);
}

sealed class TituloInvalidoException : Exception
{
    public int TareaId { get; }
    public TituloInvalidoException(int id) : base("El título es obligatorio") => TareaId = id;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### IDisposable y using

**Clave** `using-dispose`
**Definición** `using` llama a `Dispose` al salir del ámbito del recurso, incluso si la operación falla.
**Búsqueda** IDisposable, using, liberar recursos, Dispose
**Para recordar** Reduce el ámbito del recurso para liberarlo al terminar de usarlo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/using

#### Comprobar el cierre durante una excepción

**Clave** `liberar-ante-un-fallo`
**Objetivo** Comprobar el cierre durante una excepción.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"En uso\nLiberado\nCapturada\n","stderr":"","status":0}

```csharp
using System;

try
{
    using var recurso = new Recurso();
    Console.WriteLine("En uso");
    throw new InvalidOperationException();
}
catch (InvalidOperationException) { Console.WriteLine("Capturada"); }

sealed class Recurso : IDisposable
{
    public void Dispose() => Console.WriteLine("Liberado");
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### IAsyncDisposable y await using

**Clave** `await-using`
**Definición** `await using` espera a que se complete `DisposeAsync` al salir del ámbito.
**Búsqueda** IAsyncDisposable, DisposeAsync, await using
**Para recordar** Es adecuado para recursos cuya limpieza hace trabajo asíncrono.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/garbage-collection/implementing-disposeasync
**Ver también** `excepciones-y-recursos/using-dispose`

#### Esperar la liberación del recurso

**Clave** `liberar-recurso-asincrono`
**Objetivo** Esperar la liberación del recurso.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"En uso\nLiberado\nFuera\n","stderr":"","status":0}

```csharp
using System;
using System.Threading.Tasks;

await using (var recurso = new Recurso())
{
    Console.WriteLine("En uso");
}
Console.WriteLine("Fuera");

sealed class Recurso : IAsyncDisposable
{
    public async ValueTask DisposeAsync()
    {
        await Task.Yield();
        Console.WriteLine("Liberado");
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Errores esperables y validación

**Clave** `validacion`
**Definición** Un método `Try` permite informar que un dato esperado no pudo convertirse o no cumple un criterio.
**Búsqueda** validación, TryParse, error esperado, dato inválido
**Para recordar** Comprueba el indicador booleano antes de usar el valor de salida. Aplica por separado las restricciones de negocio.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.int32.tryparse
**Ver también** `asincronia-y-concurrencia/cancelacion`

#### Distinguir un dato inválido de una cantidad positiva

**Clave** `validar-cantidad-positiva`
**Objetivo** Distinguir un dato inválido de una cantidad positiva.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Inválida\nInválida\nCantidad: 4\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

foreach (string texto in new[] { "", "-1", "4" })
{
    if (int.TryParse(texto, NumberStyles.Integer, CultureInfo.InvariantCulture, out int cantidad) && cantidad > 0)
        Console.WriteLine($"Cantidad: {cantidad}");
    else
        Console.WriteLine("Inválida");
}
```

```bash
dotnet run --project Ejemplo.csproj
```


## Biblioteca estándar

**Clave** `biblioteca-estandar`

### Definición

**Clave** `definicion`
**Definición** La biblioteca estándar de .NET ofrece tipos y operaciones para trabajar con fechas, colecciones, formatos y entrada o salida.
**Búsqueda** BCL, biblioteca estándar, APIs .NET
**Para recordar** Consulta los requisitos de cada API. Algunas necesitan funciones del sistema operativo o de la red.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/class-library-overview

#### Combinar TimeSpan y Uri

**Clave** `usar-tipos-de-biblioteca`
**Objetivo** Combinar TimeSpan y Uri.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"45\nhttps\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(TimeSpan.FromMinutes(45).TotalMinutes);
Console.WriteLine(new Uri("https://ejemplo.test/tareas").Scheme);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Math y redondeo

**Clave** `math`
**Definición** `Math` reúne operaciones numéricas. `Math.Round` admite distintas reglas para redondear un empate.
**Búsqueda** Math.Round, MidpointRounding, decimal, redondeo
**Para recordar** Expresa la regla de redondeo que necesita tu dominio y usa `decimal` cuando corresponda.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.math.round

#### Comparar dos reglas en un empate

**Clave** `comparar-reglas-de-redondeo`
**Objetivo** Comparar dos reglas en un empate.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Par: 2\nLejos de cero: 3\nAbsoluto: 4\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine($"Par: {Math.Round(2.5m, MidpointRounding.ToEven)}");
Console.WriteLine($"Lejos de cero: {Math.Round(2.5m, MidpointRounding.AwayFromZero)}");
Console.WriteLine($"Absoluto: {Math.Abs(-4)}");
```

```bash
dotnet run --project Ejemplo.csproj
```

### DateTime y DateTimeOffset

**Clave** `fecha-hora`
**Definición** `DateTime` representa una fecha y hora con un `Kind`. `DateTimeOffset` conserva también el desplazamiento respecto a UTC.
**Búsqueda** DateTime, DateTimeOffset, UTC, desplazamiento
**Para recordar** Necesitas una zona horaria para aplicar las reglas locales de una región.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/datetime/choosing-between-datetime

#### Comparar dos representaciones del mismo instante

**Clave** `comparar-instantes`
**Objetivo** Comparar dos representaciones del mismo instante.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Utc\n12:00\nTrue\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

var utc = new DateTime(2026, 1, 15, 12, 0, 0, DateTimeKind.Utc);
var local = new DateTimeOffset(2026, 1, 15, 6, 0, 0, TimeSpan.FromHours(-6));
Console.WriteLine(utc.Kind);
Console.WriteLine(local.ToUniversalTime().ToString("HH:mm", CultureInfo.InvariantCulture));
Console.WriteLine(new DateTimeOffset(utc) == local);
```

```bash
dotnet run --project Ejemplo.csproj
```

### DateOnly, TimeOnly y TimeSpan

**Clave** `tiempo`
**Definición** `DateOnly` guarda una fecha de calendario, `TimeOnly` una hora del día y `TimeSpan` una duración.
**Búsqueda** DateOnly, TimeOnly, TimeSpan, duración
**Para recordar** Si la zona se determina en otro lugar, modela la fecha y la hora de una cita por separado.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/datetime/how-to-use-dateonly-timeonly

#### Desplazar la fecha y la hora

**Clave** `mover-una-cita`
**Objetivo** Desplazar la fecha y la hora.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2026-01-16\n09:15\n45\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

var fecha = new DateOnly(2026, 1, 15);
var hora = new TimeOnly(8, 30);
var bloque = TimeSpan.FromMinutes(45);
Console.WriteLine(fecha.AddDays(1).ToString("yyyy-MM-dd", CultureInfo.InvariantCulture));
Console.WriteLine(hora.Add(bloque).ToString("HH:mm", CultureInfo.InvariantCulture));
Console.WriteLine(bloque.TotalMinutes);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Guid

**Clave** `guid`
**Definición** Un `Guid` es un identificador de 128 bits con varias representaciones textuales.
**Búsqueda** Guid, UUID, TryParse, identidad
**Para recordar** Usa `TryParse` para entradas externas. `Guid.Empty` contiene todos los bits en cero.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.guid

#### Leer un identificador válido y rechazar uno incompleto

**Clave** `validar-identificador-guid`
**Objetivo** Leer un identificador válido y rechazar uno incompleto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\n00112233445566778899aabbccddeeff\nFalse\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Guid.TryParse("00112233-4455-6677-8899-aabbccddeeff", out Guid id));
Console.WriteLine(id.ToString("N"));
Console.WriteLine(Guid.TryParse("00112233", out _));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Random y semilla

**Clave** `random`
**Definición** `Random` produce números pseudoaleatorios. Una semilla fija permite repetir la secuencia bajo la misma implementación y llamadas.
**Búsqueda** Random, semilla, pseudoaleatorio, reproducibilidad
**Para recordar** Usa una semilla en pruebas y un generador criptográfico para decisiones de seguridad.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.random

#### Comprobar igualdad y límites de rango

**Clave** `repetir-una-secuencia`
**Objetivo** Comprobar igualdad y límites de rango.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Iguales: True\nEn rango: True\n","stderr":"","status":0}

```csharp
using System;
using System.Linq;

var primero = new Random(24);
var segundo = new Random(24);
int[] a = Enumerable.Range(0, 4).Select(_ => primero.Next(1, 7)).ToArray();
int[] b = Enumerable.Range(0, 4).Select(_ => segundo.Next(1, 7)).ToArray();
Console.WriteLine($"Iguales: {a.SequenceEqual(b)}");
Console.WriteLine($"En rango: {a.All(n => n is >= 1 and < 7)}");
```

```bash
dotnet run --project Ejemplo.csproj
```

### CultureInfo

**Clave** `cultura`
**Definición** `CultureInfo` representa convenciones regionales, como los separadores numéricos y los formatos de fecha.
**Búsqueda** CultureInfo, InvariantCulture, separador decimal
**Para recordar** Elige la cultura de entrada y un formato acordado para intercambiar el valor.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.globalization.cultureinfo

#### Leer una coma decimal y producir un formato estable

**Clave** `convertir-entre-culturas`
**Objetivo** Leer una coma decimal y producir un formato estable.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y datos de globalización para es-ES.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Válido: True\nInvariante: 1.5\n","stderr":"","status":0}

```csharp
using System;
using System.Globalization;

var cultura = CultureInfo.GetCultureInfo("es-ES");
bool ok = decimal.TryParse("1,5", NumberStyles.AllowDecimalPoint, cultura, out decimal numero);
Console.WriteLine($"Válido: {ok}");
Console.WriteLine("Invariante: " + numero.ToString(CultureInfo.InvariantCulture));
```

```bash
dotnet run --project Ejemplo.csproj
```

### JSON con System.Text.Json

**Clave** `json`
**Definición** `JsonSerializer` convierte objetos de .NET en JSON y reconstruye objetos de un tipo conocido. Las opciones controlan detalles como el nombre de las propiedades.
**Búsqueda** System.Text.Json, JsonSerializer, JSON, serialización
**Para recordar** Tras deserializar, aplica las restricciones de tu aplicación al objeto obtenido.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/serialization/system-text-json/overview

#### Recuperar un dato tipado y detectar JSON incompleto

**Clave** `serializar-y-leer-una-tarea`
**Objetivo** Recuperar un dato tipado y detectar JSON incompleto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Nombre en JSON: titulo\nRecuperada: Leer\nJSON inválido\n","stderr":"","status":0}

```csharp
using System;
using System.Text.Json;

var opciones = new JsonSerializerOptions(JsonSerializerDefaults.Web);
string json = JsonSerializer.Serialize(new Tarea("Leer"), opciones);
using var documento = JsonDocument.Parse(json);
Console.WriteLine("Nombre en JSON: " + (documento.RootElement.TryGetProperty("titulo", out _) ? "titulo" : "ausente"));
Console.WriteLine($"Recuperada: {JsonSerializer.Deserialize<Tarea>(json, opciones)?.Titulo}");
try { _ = JsonSerializer.Deserialize<Tarea>("{", opciones); }
catch (JsonException) { Console.WriteLine("JSON inválido"); }

sealed record Tarea(string Titulo);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Expresiones regulares

**Clave** `regex`
**Definición** Una expresión regular describe un patrón de texto que puedes buscar o usar para validar una entrada.
**Búsqueda** Regex, expresión regular, ancla, timeout
**Para recordar** Ancla el patrón para validar el texto completo y fija un límite de tiempo al recibir texto externo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/base-types/best-practices-regex

#### Validar un código completo

**Clave** `validar-codigo-de-tarea`
**Objetivo** Validar un código completo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"True\nFalse\nFalse\n","stderr":"","status":0}

```csharp
using System;
using System.Text.RegularExpressions;

var patron = new Regex(@"\A[A-Z]{3}[0-9]{2}\z", RegexOptions.CultureInvariant, TimeSpan.FromSeconds(1));
foreach (string codigo in new[] { "DOC24", "doc24", "DOC24a" })
    Console.WriteLine(patron.IsMatch(codigo));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Path, File y Directory

**Clave** `archivos`
**Definición** `Path` compone rutas, `Directory` organiza directorios y `File` lee o escribe archivos.
**Búsqueda** Path.Combine, File, Directory, archivo temporal
**Para recordar** Trabaja en un directorio temporal propio y limpia lo creado al finalizar.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/io/

#### Escribir y leer un archivo temporal

**Clave** `escribir-en-directorio-temporal`
**Objetivo** Escribir y leer un archivo temporal.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y acceso de escritura al directorio temporal.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"tarea.txt\nLeer\nLimpiado: True\n","stderr":"","status":0}

```csharp
using System;
using System.IO;

DirectoryInfo carpeta = Directory.CreateTempSubdirectory("alldoc-");
string archivo = Path.Combine(carpeta.FullName, "tarea.txt");
try
{
    File.WriteAllText(archivo, "Leer");
    Console.WriteLine(Path.GetFileName(archivo));
    Console.WriteLine(File.ReadAllText(archivo));
}
finally { carpeta.Delete(recursive: true); }
Console.WriteLine($"Limpiado: {!File.Exists(archivo)}");
```

```bash
dotnet run --project Ejemplo.csproj
```

### Stream y MemoryStream

**Clave** `streams`
**Definición** Un `Stream` transporta bytes. `MemoryStream` los guarda en memoria y permite reposicionar el cursor.
**Búsqueda** Stream, MemoryStream, Position, UTF-8
**Para recordar** Después de escribir, vuelve al inicio para leer los bytes con la codificación elegida.
**Referencia** https://learn.microsoft.com/es-es/dotnet/api/system.io.memorystream

#### Escribir bytes y volver al inicio

**Clave** `leer-bytes-desde-memoria`
**Objetivo** Escribir bytes y volver al inicio.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Bytes: 3\nsí\n","stderr":"","status":0}

```csharp
using System;
using System.IO;
using System.Text;

using var memoria = new MemoryStream();
byte[] datos = Encoding.UTF8.GetBytes("sí");
memoria.Write(datos);
Console.WriteLine($"Bytes: {memoria.Length}");
memoria.Position = 0;
using var lector = new StreamReader(memoria, Encoding.UTF8);
Console.WriteLine(lector.ReadToEnd());
```

```bash
dotnet run --project Ejemplo.csproj
```

### HttpClient

**Clave** `http-client`
**Definición** `HttpClient` envía peticiones HTTP y recibe respuestas. Quien llama decide cómo interpretar el estado y el contenido.
**Búsqueda** HttpClient, HttpMessageHandler, HTTP, código de estado
**Para recordar** El ejercicio usa un manejador en memoria sin un servicio externo. En aplicaciones, administra la vida del cliente para reutilizar conexiones.
**Referencia** https://learn.microsoft.com/es-es/dotnet/fundamentals/networking/http/httpclient-guidelines

#### Interpretar una respuesta HTTP controlada

**Clave** `leer-respuesta-controlada`
**Objetivo** Interpretar una respuesta HTTP controlada.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"GET\n200\nLeer\n","stderr":"","status":0}

```csharp
using System;
using System.Net;
using System.Net.Http;
using System.Threading;
using System.Threading.Tasks;

using var cliente = new HttpClient(new RespuestaEnMemoria());
using var respuesta = await cliente.GetAsync("https://ejemplo.test/tareas/1");
Console.WriteLine((int)respuesta.StatusCode);
Console.WriteLine(await respuesta.Content.ReadAsStringAsync());

sealed class RespuestaEnMemoria : HttpMessageHandler
{
    protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage solicitud, CancellationToken token)
    {
        token.ThrowIfCancellationRequested();
        Console.WriteLine(solicitud.Method);
        return Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK)
        {
            Content = new StringContent("Leer")
        });
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```


## Asincronía y concurrencia

**Clave** `asincronia-y-concurrencia`

### Definición

**Clave** `definicion`
**Definición** La asincronía permite esperar una operación sin detener el flujo en una espera síncrona. Varias operaciones concurrentes pueden estar en curso.
**Búsqueda** async, asincronía, concurrencia
**Para recordar** Una continuación asíncrona puede ejecutarse en el mismo hilo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/

#### Observar una pausa asíncrona

**Clave** `observar-continuacion`
**Objetivo** Observar una pausa asíncrona.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Inicio\nContinuación\nFin\n","stderr":"","status":0}

```csharp
using System;
using System.Threading.Tasks;

Console.WriteLine("Inicio");
await ContinuarAsync();
Console.WriteLine("Fin");

static async Task ContinuarAsync()
{
    await Task.Yield();
    Console.WriteLine("Continuación");
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Task y Task<T>

**Clave** `task`
**Definición** `Task` representa la finalización de una operación. `Task<T>` representa además un valor devuelto.
**Búsqueda** Task, Task<T>, Task.FromResult
**Para recordar** Usa `await` para obtener ese valor y observar errores o cancelación.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/

#### Obtener el valor de una tarea completada

**Clave** `leer-resultado-de-tarea`
**Objetivo** Obtener el valor de una tarea completada.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Completada: True\nResultado: 7\n","stderr":"","status":0}

```csharp
using System;
using System.Threading.Tasks;

Task<int> pendiente = Task.FromResult(7);
Console.WriteLine($"Completada: {pendiente.IsCompletedSuccessfully}");
Console.WriteLine($"Resultado: {await pendiente}");
```

```bash
dotnet run --project Ejemplo.csproj
```

### async y await

**Clave** `async-await`
**Definición** Un método `async` puede usar `await` para continuar cuando la operación esperada termina.
**Búsqueda** async await, Task.Yield, obtener resultado
**Para recordar** Devuelve `Task` o `Task<T>` para que el llamador pueda esperar tu trabajo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/

#### Esperar y transformar un resultado

**Clave** `encadenar-esperas`
**Objetivo** Esperar y transformar un resultado.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Total: 9\n","stderr":"","status":0}

```csharp
using System;
using System.Threading.Tasks;

Console.WriteLine($"Total: {await CalcularAsync()}");

static async Task<int> CalcularAsync()
{
    int baseCalculo = await LeerAsync();
    return baseCalculo + 2;
}

static async Task<int> LeerAsync()
{
    await Task.Yield();
    return 7;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Task.WhenAll y WhenAny

**Clave** `when-all-any`
**Definición** `WhenAll` termina cuando concluyen todas las tareas suministradas. `WhenAny` devuelve la tarea que acaba primero.
**Búsqueda** Task.WhenAll, Task.WhenAny, tareas simultáneas
**Para recordar** El resultado de `WhenAll` conserva el orden de las tareas de entrada.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/

#### Comparar orden de finalización y orden de entrada

**Clave** `observar-primera-y-todas`
**Objetivo** Comparar orden de finalización y orden de entrada.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Primera: rápida\nTodas: tarde,rápida\n","stderr":"","status":0}

```csharp
using System;
using System.Threading.Tasks;

var demora = new TaskCompletionSource<string>(TaskCreationOptions.RunContinuationsAsynchronously);
Task<string> rapida = Task.FromResult("rápida");
Task<string> primera = await Task.WhenAny(demora.Task, rapida);
Console.WriteLine($"Primera: {await primera}");
demora.SetResult("tarde");
Console.WriteLine("Todas: " + string.Join(",", await Task.WhenAll(demora.Task, rapida)));
```

```bash
dotnet run --project Ejemplo.csproj
```

### CancellationToken

**Clave** `cancelacion`
**Definición** Un `CancellationToken` comunica una petición de cancelación. La operación coopera al consultar el token o pasarlo a una API que lo admite.
**Búsqueda** CancellationToken, CancellationTokenSource, informe cancelable de tareas, cancelación cooperativa
**Para recordar** Comprueba que la operación cancelada deja de producir resultados y que el código libera los recursos que administra.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/threading/cancellation-in-managed-threads
**Ver también** `linq/where`, `linq/ejecucion-diferida`

#### Cancelar una espera pendiente

**Clave** `cancelar-espera`
**Objetivo** Cancelar una espera pendiente.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Preparada\nCancelada\n","stderr":"","status":0}

```csharp
using System;
using System.Threading;
using System.Threading.Tasks;

using var control = new CancellationTokenSource();
Task espera = Task.Delay(Timeout.Infinite, control.Token);
Console.WriteLine("Preparada");
control.Cancel();
try { await espera; }
catch (OperationCanceledException error) when (error.CancellationToken == control.Token)
{
    Console.WriteLine("Cancelada");
}
```

```bash
dotnet run --project Ejemplo.csproj
```

#### Generar el informe cancelable de tareas

**Clave** `informe-cancelable-de-tareas`
**Objetivo** Filtra por propietario, ordena por fecha, agrupa por prioridad y serializa los IDs. Comprueba los cuatro rechazos y cancela la última consulta mientras espera.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Usuarios: 3\nTareas: 6\nPendientes: 1,3,4,6\nAna: 2 pendientes\nEva: 0 pendientes\nVencidas: 1\nHoras pendientes: 9.5\nPrioridad High: 3\nPor vencimiento: 1,3,6,4\nPendientes en JSON: [1,3,4,6]\nSin tareas: 0\nTítulo vacío: rechazado\nPropietario inexistente: rechazado\nID repetido: rechazado\nCambio ajeno: rechazado\nTareas tras los rechazos: 6\nInforme cancelado\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;

User[] usuarios = { new(1, "Ana"), new(2, "Luis"), new(3, "Eva") };
TodoItem[] tareas =
{
    new(1, 1, "Leer", Priority.High, false, Utc(14), 2.0m),
    new(2, 1, "Probar", Priority.Medium, true, Utc(15), 1.5m),
    new(3, 1, "Revisar", Priority.High, false, Utc(16), 3.0m),
    new(4, 2, "Leer", Priority.Low, false, null, 0.5m),
    new(5, 2, "Publicar", Priority.Medium, true, Utc(17), 2.0m),
    new(6, 2, "Diseñar", Priority.High, false, Utc(16), 4.0m)
};

var tablero = new Tablero(usuarios, tareas);
DateTimeOffset reloj = Utc(15);
Resumen informe = await ConsultarAsync(tablero.Tareas, reloj, null, CederAsync, CancellationToken.None);
Resumen ana = await ConsultarAsync(tablero.Tareas, reloj, 1, CederAsync, CancellationToken.None);
Resumen eva = await ConsultarAsync(tablero.Tareas, reloj, 3, CederAsync, CancellationToken.None);
Resumen vacio = await ConsultarAsync(Array.Empty<TodoItem>(), reloj, null, CederAsync, CancellationToken.None);

Console.WriteLine($"Usuarios: {usuarios.Length}");
Console.WriteLine($"Tareas: {tablero.Tareas.Count}");
Console.WriteLine("Pendientes: " + string.Join(",", informe.Ids));
Console.WriteLine($"Ana: {ana.Ids.Length} pendientes");
Console.WriteLine($"Eva: {eva.Ids.Length} pendientes");
Console.WriteLine($"Vencidas: {informe.Vencidas}");
Console.WriteLine("Horas pendientes: " + informe.Horas.ToString("0.0", CultureInfo.InvariantCulture));
Console.WriteLine($"Prioridad High: {informe.Prioridades[Priority.High]}");
Console.WriteLine("Por vencimiento: " + string.Join(",", informe.PorVencimiento));
string json = JsonSerializer.Serialize(informe.Ids);
Console.WriteLine("Pendientes en JSON: " + json);
Console.WriteLine($"Sin tareas: {vacio.Ids.Length}");

Console.WriteLine("Título vacío: " + Estado(tablero.Registrar(tareas[0] with { Id = 7, Title = " " })));
Console.WriteLine("Propietario inexistente: " + Estado(tablero.Registrar(tareas[0] with { Id = 7, UserId = 99 })));
Console.WriteLine("ID repetido: " + Estado(tablero.Registrar(tareas[0])));
Console.WriteLine("Cambio ajeno: " + Estado(tablero.Completar(1, 2)));
Console.WriteLine($"Tareas tras los rechazos: {tablero.Tareas.Count}");

using var control = new CancellationTokenSource();
Task<Resumen> enCurso = ConsultarAsync(tablero.Tareas, reloj, null,
    token => Task.Delay(Timeout.Infinite, token), control.Token);
control.Cancel();
try
{
    _ = await enCurso;
    throw new InvalidOperationException("Se publicó un informe después de cancelar.");
}
catch (OperationCanceledException error) when (error.CancellationToken == control.Token)
{
    Console.WriteLine("Informe cancelado");
}

static async Task CederAsync(CancellationToken token)
{
    await Task.Yield();
    token.ThrowIfCancellationRequested();
}

static async Task<Resumen> ConsultarAsync(IEnumerable<TodoItem> tareas, DateTimeOffset reloj,
    int? propietario, Func<CancellationToken, Task> esperar, CancellationToken token)
{
    token.ThrowIfCancellationRequested();
    await esperar(token);
    token.ThrowIfCancellationRequested();

    TodoItem[] pendientes = tareas.Where(tarea => !tarea.IsDone && (propietario is null || tarea.UserId == propietario))
        .OrderBy(tarea => tarea.Id).ToArray();
    var porVencimiento = pendientes.OrderBy(tarea => tarea.DueAt is null)
        .ThenBy(tarea => tarea.DueAt).ThenBy(tarea => tarea.Id).Select(tarea => tarea.Id).ToArray();
    var prioridades = pendientes.GroupBy(tarea => tarea.Priority).ToDictionary(grupo => grupo.Key, grupo => grupo.Count());
    return new Resumen(pendientes.Select(tarea => tarea.Id).ToArray(),
        pendientes.Count(tarea => tarea.DueAt is { } vence && vence < reloj),
        pendientes.Sum(tarea => tarea.EstimatedHours), porVencimiento, prioridades);
}

static string Estado(bool correcto) => correcto ? "aceptado" : "rechazado";
static DateTimeOffset Utc(int dia) => new(2026, 1, dia, 12, 0, 0, TimeSpan.Zero);

sealed record User(int Id, string Name);
sealed record TodoItem(int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);
enum Priority { Low, Medium, High }
sealed record Resumen(int[] Ids, int Vencidas, decimal Horas, int[] PorVencimiento, IReadOnlyDictionary<Priority, int> Prioridades);

sealed class Tablero
{
    private readonly HashSet<int> propietarios;
    private readonly Dictionary<int, TodoItem> tareas;

    public Tablero(IEnumerable<User> usuarios, IEnumerable<TodoItem> semilla)
    {
        propietarios = usuarios.Select(user => user.Id).ToHashSet();
        tareas = semilla.ToDictionary(tarea => tarea.Id);
    }

    public IReadOnlyCollection<TodoItem> Tareas => tareas.Values;

    public bool Registrar(TodoItem tarea) =>
        !string.IsNullOrWhiteSpace(tarea.Title) && propietarios.Contains(tarea.UserId) && tareas.TryAdd(tarea.Id, tarea);

    public bool Completar(int id, int propietario)
    {
        if (!tareas.TryGetValue(id, out TodoItem? tarea) || tarea.UserId != propietario) return false;
        tareas[id] = tarea with { IsDone = true };
        return true;
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Excepciones asíncronas

**Clave** `errores-async`
**Definición** Un método asíncrono que devuelve `Task` comunica el fallo por esa tarea. Al esperarla, el llamador puede capturarlo.
**Búsqueda** exception async, Task.IsFaulted, await try catch
**Para recordar** Pon el `await` dentro del `try` que maneja la excepción.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/

#### Capturar una excepción al esperar

**Clave** `capturar-fallo-de-tarea`
**Objetivo** Capturar una excepción al esperar.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Sin tareas\nCon fallo: True\n","stderr":"","status":0}

```csharp
using System;
using System.Threading.Tasks;

Task consulta = FallarAsync();
try { await consulta; }
catch (InvalidOperationException error) { Console.WriteLine(error.Message); }
Console.WriteLine($"Con fallo: {consulta.IsFaulted}");

static async Task FallarAsync()
{
    await Task.Yield();
    throw new InvalidOperationException("Sin tareas");
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### IAsyncEnumerable y await foreach

**Clave** `async-streams`
**Definición** `IAsyncEnumerable<T>` permite producir elementos conforme están disponibles. El consumidor avanza con `await foreach`.
**Búsqueda** IAsyncEnumerable, await foreach, async streams, EnumeratorCancellation
**Para recordar** Propaga el token de cancelación cuando el consumidor pueda abandonar el recorrido.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/generate-consume-asynchronous-stream

#### Recorrer dos elementos asíncronos

**Clave** `leer-elementos-asincronos`
**Objetivo** Recorrer dos elementos asíncronos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Tarea 1\nTarea 3\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;
using System.Runtime.CompilerServices;
using System.Threading;
using System.Threading.Tasks;

using var control = new CancellationTokenSource();
await foreach (int id in LeerAsync().WithCancellation(control.Token))
    Console.WriteLine($"Tarea {id}");

static async IAsyncEnumerable<int> LeerAsync([EnumeratorCancellation] CancellationToken token = default)
{
    foreach (int id in new[] { 1, 3 })
    {
        await Task.Yield();
        token.ThrowIfCancellationRequested();
        yield return id;
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### ValueTask

**Clave** `value-task`
**Definición** `ValueTask<T>` puede contener un valor inmediato o una operación pendiente. Su utilidad depende de cuántas operaciones terminan de inmediato.
**Búsqueda** ValueTask, ruta inmediata, resultado en caché
**Para recordar** Consume un `ValueTask` de origen desconocido una sola vez. Usa `Task` como contrato habitual.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/

#### Esperar un valor inmediato y otro asíncrono

**Clave** `usar-ruta-inmediata`
**Objetivo** Esperar un valor inmediato y otro asíncrono.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y biblioteca estándar.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Caché: 4\nLectura: 7\n","stderr":"","status":0}

```csharp
using System;
using System.Threading.Tasks;

Console.WriteLine($"Caché: {await LeerAsync(true)}");
Console.WriteLine($"Lectura: {await LeerAsync(false)}");

static ValueTask<int> LeerAsync(bool enCache) => enCache ? new(4) : new(CargarAsync());

static async Task<int> CargarAsync()
{
    await Task.Yield();
    return 7;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Task.Run y CPU

**Clave** `task-run`
**Definición** `Task.Run` encola trabajo en el grupo de hilos. Sirve para apartar un cálculo cuando el llamador debe mantenerse receptivo.
**Búsqueda** Task.Run, thread pool, CPU bound
**Para recordar** Para operaciones de entrada o salida que ya son asíncronas, espera la operación directamente.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/

#### Esperar un cálculo en el grupo de hilos

**Clave** `calcular-en-el-pool`
**Objetivo** Esperar un cálculo en el grupo de hilos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y grupo de hilos del entorno local.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"14\n","stderr":"","status":0}

```csharp
using System;
using System.Threading.Tasks;

int resultado = await Task.Run(() =>
{
    int suma = 0;
    for (int n = 1; n <= 3; n++) suma += n * n;
    return suma;
});
Console.WriteLine(resultado);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Thread y sincronización

**Clave** `thread`
**Definición** `Thread` representa un hilo administrado. `Start` lo inicia y `Join` espera su finalización de forma bloqueante.
**Búsqueda** Thread, Start, Join, sincronización de hilos
**Para recordar** Lee el resultado compartido después de sincronizarte con el hilo de trabajo.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/asynchronous-programming/

#### Esperar a que termine un hilo

**Clave** `esperar-fin-de-hilo`
**Objetivo** Esperar a que termine un hilo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y soporte de hilos del sistema operativo.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Resultado: 9\n","stderr":"","status":0}

```csharp
using System;
using System.Threading;

int resultado = 0;
var hilo = new Thread(() => resultado = 3 * 3);
hilo.Start();
hilo.Join();
Console.WriteLine($"Resultado: {resultado}");
```

```bash
dotnet run --project Ejemplo.csproj
```

### lock e Interlocked

**Clave** `sincronizacion`
**Definición** `lock` protege una sección crítica cuando todos los participantes usan el mismo bloqueo. `Interlocked` ofrece operaciones atómicas sobre una ubicación.
**Búsqueda** lock, Interlocked.Increment, atomicidad
**Para recordar** Usa `lock` cuando debas mantener una relación entre varios valores. Usa `Interlocked` para un contador independiente.
**Referencia** https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/statements/lock

#### Proteger un total y contar operaciones

**Clave** `actualizar-estado-compartido`
**Objetivo** Proteger un total y contar operaciones.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y soporte de hilos del entorno local.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Total: 9\nOperaciones: 2\n","stderr":"","status":0}

```csharp
using System;
using System.Threading;
using System.Threading.Tasks;

object puerta = new();
int total = 0;
int operaciones = 0;
await Task.WhenAll(Task.Run(() => Agregar(4)), Task.Run(() => Agregar(5)));
Console.WriteLine($"Total: {total}");
Console.WriteLine($"Operaciones: {operaciones}");

void Agregar(int cantidad)
{
    lock (puerta) { total += cantidad; }
    Interlocked.Increment(ref operaciones);
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Colecciones concurrentes

**Clave** `concurrentes`
**Definición** Las colecciones concurrentes ofrecen operaciones diseñadas para usarse desde varios hilos.
**Búsqueda** ConcurrentQueue, TryDequeue, colecciones concurrentes
**Para recordar** Comprueba el contenido después de esperar a los productores. El orden relativo de sus escrituras puede variar.
**Referencia** https://learn.microsoft.com/es-es/dotnet/standard/collections/thread-safe/

#### Consumir valores de dos productores

**Clave** `reunir-productores`
**Objetivo** Consumir valores de dos productores.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json y soporte de hilos del entorno local.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"1,2\nVacía: True\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Threading.Tasks;

var cola = new ConcurrentQueue<int>();
await Task.WhenAll(Task.Run(() => cola.Enqueue(2)), Task.Run(() => cola.Enqueue(1)));
var recibidos = new List<int>();
while (cola.TryDequeue(out int valor)) recibidos.Add(valor);
recibidos.Sort();
Console.WriteLine(string.Join(",", recibidos));
Console.WriteLine($"Vacía: {cola.IsEmpty}");
```

```bash
dotnet run --project Ejemplo.csproj
```


## Proyectos y paquetes

**Clave** `proyectos-y-paquetes`

### Definición

**Clave** `definicion`
**Definición** Un proyecto de .NET reúne los archivos que se compilan juntos. Una solución agrupa proyectos para restaurarlos, compilarlos y probarlos como conjunto.
**Búsqueda** todo-console, solución de tareas, proyectos .NET, biblioteca y consola
**Para recordar** En `todo-console`, `Todo.Core` contiene el dominio, `Todo.Console` muestra el informe y `Todo.Tests` comprueba sus reglas.
**Nota** Para empezar un proyecto aparte, `dotnet new console -n Ejemplo -o plantilla -f net10.0` crea los archivos de una consola en la carpeta nueva `plantilla`.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-sln
**Ver también** `pruebas/definicion`, `proyectos-y-paquetes/soluciones`

#### Ejecutar la solución todo-console

**Clave** `definicion-todo-console`
**Objetivo** Restaura las dependencias fijadas, compila los tres proyectos y ejecuta la consola desde la raíz del ZIP.
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** `Pendientes: 1,3,4,6`. Hay una tarea vencida y 9.5 horas pendientes. El orden por vencimiento es `1,3,6,4`.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet build Todo.slnx --no-restore
dotnet run --project Todo.Console/Todo.Console.csproj --no-build
```

### Namespaces y using

**Clave** `namespaces`
**Definición** Un `namespace` agrupa tipos por nombre. `using` permite usar sus nombres cortos en el archivo que los importa.
**Búsqueda** namespace, using, namespace de archivo, nombre cualificado
**Para recordar** `Todo.Core.Models.TodoItem` es el nombre cualificado. Una referencia al proyecto permite acceder a sus tipos públicos.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/namespaces

#### Leer el modelo TodoItem

**Clave** `namespaces-todo-console`
**Objetivo** Identifica `Todo.Core.Models` en el archivo y localiza su importación en `Todo.Console/GlobalUsings.cs`.
**Archivo** `Todo.Core/Models/TodoItem.cs`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** `Todo.Core` y `Todo.Console` compilan. La declaración de `TodoItem` queda en `Todo.Core.Models`.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet build Todo.slnx --no-restore
```

### global using y aliases

**Clave** `global-using`
**Definición** Una directiva `global using` aplica a todo el proyecto. Un alias asigna un nombre corto a un tipo o espacio de nombres.
**Búsqueda** global using, alias, alias de tipo, implicit usings
**Para recordar** El alias `TaskItem` identifica a `TodoItem` en la consola y deja disponible el nombre `Task` para asincronía.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/using-directive

#### Importar modelos en todos los archivos de consola

**Clave** `global-using-todo-console`
**Objetivo** Localiza `TaskItem[]` en `Todo.Console/Program.cs` y sigue el alias hasta el modelo de `Todo.Core`.
**Archivo** `Todo.Console/GlobalUsings.cs`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** `Todo.Console` compila y el tipo de los elementos de `pending` es `Todo.Core.Models.TodoItem`.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet build Todo.slnx --no-restore
```

### csproj y TFM

**Clave** `csproj`
**Definición** El `.csproj` declara el SDK, el tipo de salida y las referencias. El TFM `net10.0` selecciona las API objetivo de .NET 10.
**Búsqueda** csproj, TFM, TargetFramework, net10.0, Directory.Build.props
**Para recordar** `TargetFramework` fija las API de destino. `LangVersion` controla la sintaxis y aquí se comparte en `Directory.Build.props`.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/project-sdk/msbuild-props

#### Compilar el ejecutable net10.0

**Clave** `csproj-todo-console`
**Objetivo** Revisa `OutputType`, `TargetFramework` y la referencia a `Todo.Core`.
**Archivo** `Todo.Console/Todo.Console.csproj`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** Se crea `Todo.Console/bin/Debug/net10.0/Todo.Console.dll`.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet build Todo.slnx --no-restore
```

### SDK y global.json

**Clave** `sdk`
**Definición** `global.json` controla qué SDK selecciona la CLI al ejecutar comandos desde el proyecto.
**Búsqueda** global.json, dotnet --version, SDK 10.0.405, rollForward
**Para recordar** Con `rollForward` en `disable` necesitas instalar la versión indicada. Ejecuta `dotnet --version` en la carpeta descomprimida.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/tools/global-json

#### Comprobar el SDK de la solución

**Clave** `sdk-todo-console`
**Objetivo** Ejecuta la consulta desde la carpeta `todo-console` para que se aplique su `global.json`.
**Archivo** `global.json`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** La CLI imprime `10.0.405`.

```bash
dotnet --version
```

### Soluciones y referencias

**Clave** `soluciones`
**Definición** La solución `.slnx` enumera los proyectos que se trabajan en conjunto. Cada `ProjectReference` declara una dependencia directa entre proyectos.
**Búsqueda** slnx, ProjectReference, dotnet sln list, referencias entre proyectos
**Para recordar** En `todo-console`, tanto la consola como las pruebas referencian a `Todo.Core` en sus `.csproj`.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-sln

#### Listar los proyectos de la solución

**Clave** `soluciones-todo-console`
**Objetivo** Compara `Todo.slnx` con las referencias de `Todo.Console.csproj` y `Todo.Tests.csproj`.
**Archivo** `Todo.slnx`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** La lista incluye `Todo.Core`, `Todo.Console` y `Todo.Tests`.

```bash
dotnet sln Todo.slnx list
```

### dotnet restore, build y run

**Clave** `cli`
**Definición** `restore` resuelve dependencias, `build` compila y `run` ejecuta un proyecto de aplicación.
**Búsqueda** dotnet restore build run, no-restore, no-build, argumentos
**Para recordar** Después de compilar, `--no-build` ejecuta ese resultado. `--` separa las opciones de la CLI de los argumentos de la aplicación.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-run

#### Mostrar las tareas pendientes de Ana

**Clave** `cli-todo-console`
**Objetivo** Pasa el ID `1` como argumento de la consola tras restaurar y compilar.
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** `Pendientes: 1,3`, `Ana: 2 pendientes` y `Horas pendientes: 5.0`.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet build Todo.slnx --no-restore
dotnet run --project Todo.Console/Todo.Console.csproj --no-build -- 1
```

### NuGet y PackageReference

**Clave** `nuget`
**Definición** `PackageReference` declara una dependencia NuGet en el `.csproj`. Al restaurar, NuGet incluye las dependencias transitivas de los paquetes.
**Búsqueda** NuGet, PackageReference, lista de paquetes, dependencias transitivas
**Para recordar** El lector de pruebas de Visual Studio se declara con `PrivateAssets` en `all` para que siga siendo una dependencia privada de `Todo.Tests`.
**Referencia** https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files

#### Inspeccionar los paquetes del proyecto de pruebas

**Clave** `nuget-todo-console`
**Objetivo** Identifica el paquete xUnit, el SDK de pruebas y el adaptador. Lista también las dependencias transitivas.
**Archivo** `Todo.Tests/Todo.Tests.csproj`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** Entre los paquetes directos aparecen `xunit` 2.9.3, `Microsoft.NET.Test.Sdk` 17.14.1 y `xunit.runner.visualstudio` 3.1.4.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet list Todo.Tests/Todo.Tests.csproj package --include-transitive --no-restore
```

### Versionado y lockfile

**Clave** `versionado`
**Definición** `packages.lock.json` registra el grafo resuelto, incluidas las versiones transitivas. `--locked-mode` comprueba que puede restaurarse ese mismo grafo.
**Búsqueda** packages.lock.json, RestorePackagesWithLockFile, NuGet lockfile, dotnet restore --locked-mode
**Para recordar** Los corchetes de `[2.9.3]` fijan una versión exacta. Al actualizarla, revisa también el cambio del lockfile.
**Referencia** https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files

#### Restaurar sin modificar las versiones fijadas

**Clave** `versionado-todo-console`
**Objetivo** Restaura la solución. Compara `Todo.Tests/packages.lock.json` con `Todo.Tests.csproj` para distinguir versiones solicitadas y resueltas.
**Archivo** `Directory.Build.props`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** La restauración termina correctamente y los archivos `packages.lock.json` conservan su contenido.

```bash
dotnet restore Todo.slnx --locked-mode
```

### File-based apps

**Clave** `file-based-apps`
**Definición** El SDK de .NET 10 permite ejecutar un archivo `.cs` directamente desde la CLI. Sirve para programas cortos con una entrada bien definida.
**Búsqueda** file-based apps, dotnet run --file, archivo cs sin csproj
**Para recordar** El script de ejemplo recibe títulos por argumentos. Usa la solución completa para practicar referencias y pruebas de dominio.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-run

#### Ejecutar una aplicación de archivo único

**Clave** `file-based-apps-todo-console`
**Objetivo** Pasa dos títulos al archivo `ContarTareas.cs`.
**Archivo** `tools/ContarTareas.cs`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** `Tareas indicadas: 2`.

```bash
dotnet run --file tools/ContarTareas.cs -- Leer Revisar
```

### dotnet publish

**Clave** `publish`
**Definición** `dotnet publish` prepara una carpeta con la aplicación, sus dependencias y la configuración de ejecución.
**Búsqueda** dotnet publish, Release, framework-dependent, publicar consola
**Para recordar** Esta publicación depende del runtime .NET 10 en el destino. Puedes ejecutar la DLL desde la carpeta publicada.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-publish

#### Publicar y ejecutar la versión Release

**Clave** `publish-todo-console`
**Objetivo** Genera la carpeta `publicado` y consulta con qué configuración quedó compilada la aplicación.
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** Aparece `publicado/Todo.Console.dll` y la última orden imprime `Release`.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet publish Todo.Console/Todo.Console.csproj -c Release --no-restore -o publicado
dotnet publicado/Todo.Console.dll --configuracion
```

### Depuración

**Clave** `depuracion`
**Definición** Un punto de interrupción detiene temporalmente el programa para inspeccionar variables y recorrer la ejecución.
**Búsqueda** depuración C#, Debug, breakpoint, punto de interrupción
**Para recordar** Con el argumento `1`, un punto de interrupción en `GetPendingReport` permite inspeccionar las tareas de Ana y el reloj fijo.
**Referencia** https://learn.microsoft.com/en-us/visualstudio/debugger/getting-started-with-the-debugger

#### Preparar la configuración Debug

**Clave** `depuracion-todo-console`
**Objetivo** Verifica la configuración. Abre `Todo.slnx` en un IDE con depurador de .NET y arranca `Todo.Console` con el argumento `1`.
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** La orden imprime `Debug`. Al detenerte en `GetPendingReport`, `ownerId` vale `1`.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet build Todo.slnx -c Debug --no-restore
dotnet run --project Todo.Console/Todo.Console.csproj --no-build -- --configuracion
```

## Metaprogramación

**Clave** `metaprogramacion`

### Definición

**Clave** `definicion`
**Definición** La metaprogramación usa información sobre el código y sus tipos para inspeccionarlos, interpretarlos o generar código.
**Búsqueda** metaprogramación, metadatos, typeof, inspeccionar tipos
**Para recordar** `typeof(T)` obtiene el tipo a partir de su declaración. `GetType()` obtiene el tipo de una instancia.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/reflection-and-attributes/

#### Consultar el tipo de un valor

**Clave** `obtener-tipo`
**Objetivo** Compara el nombre del tipo conocido con el de la instancia.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Tipo declarado: Int32\nTipo de la instancia: Int32\n","stderr":"","status":0}

```csharp
using System;

int total = 3;
Console.WriteLine($"Tipo declarado: {typeof(int).Name}");
Console.WriteLine($"Tipo de la instancia: {total.GetType().Name}");
```

```bash
dotnet run --project Ejemplo.csproj
```

### Atributos

**Clave** `atributos`
**Definición** Un atributo añade metadatos a una declaración. Un consumidor puede leer esos metadatos y decidir qué hacer con ellos.
**Búsqueda** atributos C#, AttributeUsage, GetCustomAttribute, metadatos
**Para recordar** Declara los destinos con `AttributeUsage`. Define el comportamiento en quien lee el atributo.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/reflection-and-attributes/

#### Leer la categoría de una clase

**Clave** `leer-atributo`
**Objetivo** Aplica un atributo propio a Tarea y recupera su valor con reflexión.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `12.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Categoría: planificación\n","stderr":"","status":0}

```csharp
using System;
using System.Reflection;

var categoria = typeof(Tarea).GetCustomAttribute<CategoriaAttribute>();
Console.WriteLine($"Categoría: {categoria?.Nombre}");

[Categoria("planificación")]
sealed class Tarea { }

[AttributeUsage(AttributeTargets.Class)]
sealed class CategoriaAttribute(string nombre) : Attribute
{
    public string Nombre { get; } = nombre;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Reflexión

**Clave** `reflexion`
**Definición** La reflexión inspecciona tipos y miembros en ejecución. También puede crear instancias y consultar propiedades cuya identidad se conoce al ejecutar.
**Búsqueda** reflexión C#, reflection, Activator.CreateInstance, GetProperty
**Para recordar** Comprueba si el miembro existe antes de usarlo. Al publicar con trimming, revisa qué metadatos necesita la aplicación.
**Referencia** https://learn.microsoft.com/en-us/dotnet/fundamentals/reflection/reflection
**Ver también** `metaprogramacion/atributos`, `memoria-e-interoperabilidad/trimming-aot`

#### Inspeccionar y crear una tarea

**Clave** `inspeccionar-y-crear`
**Objetivo** Crea una instancia del tipo Tarea y lee el valor de su propiedad pública Titulo.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Tipo: Tarea\nPropiedad: Titulo\nValor: Revisar\n","stderr":"","status":0}

```csharp
using System;

Type tipo = typeof(Tarea);
object tarea = Activator.CreateInstance(tipo) ?? throw new InvalidOperationException();
var propiedad = tipo.GetProperty(nameof(Tarea.Titulo)) ?? throw new InvalidOperationException();
Console.WriteLine($"Tipo: {tipo.Name}");
Console.WriteLine($"Propiedad: {propiedad.Name}");
Console.WriteLine($"Valor: {propiedad.GetValue(tarea)}");

public sealed class Tarea
{
    public string Titulo { get; } = "Revisar";
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### Árboles de expresión

**Clave** `expression-trees`
**Definición** Un árbol de expresión representa una lambda como nodos que describen sus operaciones. El código puede recorrerlos o convertir el árbol en un delegado.
**Búsqueda** expression trees, Expression<Func>, Compile, NodeType
**Para recordar** `Expression<Func<…>>` permite inspeccionar la estructura. Los proveedores LINQ solo traducen las expresiones que soportan.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/expression-trees/
**Ver también** `linq/where`, `metaprogramacion/reflexion`

#### Examinar y aplicar un filtro

**Clave** `examinar-predicado`
**Objetivo** Observa el nodo del operador y compila el árbol como un predicado local.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"GreaterThanOrEqual\nTrue\nFalse\n","stderr":"","status":0}

```csharp
using System;
using System.Linq.Expressions;

Expression<Func<int, bool>> filtro = puntos => puntos >= 3;
Console.WriteLine(filtro.Body.NodeType);

Func<int, bool> cumple = filtro.Compile();
Console.WriteLine(cumple(4));
Console.WriteLine(cumple(1));
```

```bash
dotnet run --project Ejemplo.csproj
```

### Directivas de preprocesador

**Clave** `preprocesador`
**Definición** `#if` incluye un bloque durante la compilación cuando se cumple su condición sobre símbolos como `DEBUG`.
**Búsqueda** directivas C#, preprocesador, #if DEBUG, #define
**Para recordar** Cada compilación incorpora la rama que corresponde a sus símbolos. Puedes comparar las configuraciones Debug y Release.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/preprocessor-directives

#### Identificar la compilación Debug

**Clave** `distinguir-configuraciones`
**Objetivo** Ejecuta el proyecto en Debug. Con la configuración Release, la salida cambia a Release.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Debug\n","stderr":"","status":0}

```csharp
using System;

#if DEBUG
Console.WriteLine("Debug");
#else
Console.WriteLine("Release");
#endif
```

```bash
dotnet run --project Ejemplo.csproj
```

### Comentarios XML

**Clave** `xml-doc`
**Definición** Los comentarios con `///` documentan tipos y miembros. El compilador puede recoger sus etiquetas en un archivo XML que consumen los editores y generadores de documentación.
**Búsqueda** comentarios XML, summary, param, returns, GenerateDocumentationFile
**Para recordar** Usa `summary` para el propósito del miembro y `param` para explicar cada argumento.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/xmldoc/

#### Documentar una operación de suma

**Clave** `documentar-un-metodo`
**Objetivo** Ejecuta el proyecto y revisa el miembro de Sumar en el archivo Ejemplo.xml que produce la compilación.
**Archivo** `Program.cs`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Mediciones.Sumar(2, 3));

internal static class Mediciones
{
    /// <summary>Suma dos mediciones.</summary>
    /// <param name="primera">Primera medición.</param>
    /// <param name="segunda">Segunda medición.</param>
    /// <returns>La suma de ambas mediciones.</returns>
    internal static int Sumar(int primera, int segunda) => primera + segunda;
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
    <GenerateDocumentationFile>true</GenerateDocumentationFile>
  </PropertyGroup>
</Project>
```

```bash
dotnet run --project Ejemplo.csproj
```

### Roslyn y análisis estático

**Clave** `roslyn`
**Definición** Roslyn expone los árboles sintácticos, símbolos y diagnósticos del compilador. El análisis estático inspecciona el código sin ejecutar el programa analizado.
**Búsqueda** CSharpSyntaxTree, análisis estático C#, compilador Roslyn, CS1002
**Para recordar** El árbol sintáctico identifica declaraciones. Para resolver símbolos y tipos, consulta el modelo semántico de una compilación.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/roslyn-sdk/get-started/syntax-analysis
**Ver también** `metaprogramacion/generadores`

#### Analizar dos fragmentos de C#

**Clave** `analizar-codigo`
**Objetivo** El proyecto analiza dos cadenas de código. La segunda tiene un punto y coma ausente.
**Archivo** `Program.cs`
**Proyecto** `roslyn-lab`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** El SDK indicado en `global.json` aporta las bibliotecas de Roslyn.
**Tipo de resultado** `proyecto`
**Resultado esperado** `Métodos: Contar`, `Diagnóstico: CS1002` y `Etiqueta generada: tareas`.

```bash
dotnet run --project RoslynLab.csproj
```

### Source generators y analizadores

**Clave** `generadores`
**Definición** Un generador de código fuente aporta archivos a la compilación. Un analizador examina el código y emite diagnósticos sobre reglas concretas.
**Búsqueda** source generators, IIncrementalGenerator, DiagnosticAnalyzer, ALLDOC001
**Para recordar** Un generador incremental declara de dónde sale su código. Un analizador puede advertir sobre un símbolo y señalar la ubicación que lo originó.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/roslyn-sdk/source-generators-overview
**Ver también** `metaprogramacion/roslyn`

#### Generar un tipo y comprobar un diagnóstico

**Clave** `generar-etiqueta-y-analizar`
**Objetivo** Ejecuta la consola. Luego añade `class Prueba { public void Temporal() {} }` al final de Program.cs y vuelve a compilar. El analizador está en Generador/AnalizadorNombres.cs.
**Archivo** `Generador/GeneradorEtiqueta.cs`
**Proyecto** `roslyn-lab`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** El SDK indicado en `global.json` actúa como host del generador y del analizador.
**Tipo de resultado** `proyecto`
**Resultado esperado** La consola imprime `Etiqueta generada: tareas`. Con el método `Temporal`, la compilación emite `ALLDOC001` y la advertencia desaparece al renombrarlo.

```bash
dotnet run --project RoslynLab.csproj
dotnet build RoslynLab.csproj
```

## Memoria e interoperabilidad

**Clave** `memoria-e-interoperabilidad`

### Definición

**Clave** `definicion`
**Definición** Una vista de memoria permite trabajar con una porción de datos existente. La interoperabilidad conecta un programa administrado con bibliotecas de otra plataforma o lenguaje.
**Búsqueda** memoria administrada, interoperabilidad, vistas de memoria
**Para recordar** Elige una vista para trabajar con una región de un búfer. Para llamar a una biblioteca nativa, comprueba su firma y su plataforma.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/write-safe-efficient-code

#### Obtener una vista de parte de una cadena

**Clave** `obtener-una-vista`
**Objetivo** Toma el tramo desde el índice cuatro y escribe sus caracteres.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"C#\n","stderr":"","status":0}

```csharp
using System;

ReadOnlySpan<char> etiqueta = "SQL C#".AsSpan(4);
Console.WriteLine(etiqueta.ToString());
```

```bash
dotnet run --project Ejemplo.csproj
```

### GC y vida útil

**Clave** `gc`
**Definición** El recolector de basura recupera memoria administrada de objetos que ya no son alcanzables. La vida útil de recursos como archivos se gestiona además con sus contratos de liberación.
**Búsqueda** recolector de basura, garbage collection, GC.KeepAlive, WeakReference
**Para recordar** `GC.KeepAlive` mantiene un objeto alcanzable hasta ese punto. Para liberar un recurso de forma determinista, usa `Dispose` o `using`.
**Referencia** https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals

#### Mantener alcanzable un objeto

**Clave** `mantener-una-referencia`
**Objetivo** Lee la referencia débil mientras `GC.KeepAlive` conserva el objeto alcanzable durante la comprobación.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Activa: True\n","stderr":"","status":0}

```csharp
using System;

object original = new();
var referencia = new WeakReference<object>(original);
Console.WriteLine($"Activa: {referencia.TryGetTarget(out _)}");
GC.KeepAlive(original);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Span<T> y ReadOnlySpan<T>

**Clave** `span`
**Definición** `Span<T>` ofrece una vista mutable de memoria contigua. `ReadOnlySpan<T>` ofrece una vista de solo lectura de la misma región.
**Búsqueda** Span<T>, ReadOnlySpan<T>, Slice, AsSpan, porción de memoria
**Para recordar** Una porción hereda la vida útil del búfer. Cambiar una posición a través de `Span<T>` modifica el búfer original.
**Referencia** https://learn.microsoft.com/en-us/dotnet/standard/memory-and-spans/
**Ver también** `memoria-e-interoperabilidad/memory`

#### Actualizar el arreglo a través de una porción

**Clave** `editar-una-porcion`
**Objetivo** Selecciona los elementos desde el índice uno, cambia el primero de la porción y lee el resultado.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"10,25,30\nPorción: 25,30\n","stderr":"","status":0}

```csharp
using System;

int[] datos = { 10, 20, 30 };
Span<int> tramo = datos.AsSpan(1);
tramo[0] = 25;

ReadOnlySpan<int> lectura = tramo;
Console.WriteLine(string.Join(",", datos));
Console.WriteLine($"Porción: {lectura[0]},{lectura[1]}");
```

```bash
dotnet run --project Ejemplo.csproj
```

### Memory<T>

**Clave** `memory`
**Definición** `Memory<T>` representa una región que se puede guardar en un campo o conservar durante una operación asíncrona. Su propiedad `Span` abre una vista acotada para acceder a los datos.
**Búsqueda** Memory<T>, ReadOnlyMemory<T>, AsMemory, búfer asíncrono
**Para recordar** Conserva `Memory<T>` al cruzar un `await`. Pide el `Span<T>` cuando vayas a usarlo y mantén vigente el propietario del búfer.
**Referencia** https://learn.microsoft.com/en-us/dotnet/standard/memory-and-spans/memory-t-usage-guidelines

#### Leer una porción después de esperar

**Clave** `conservar-una-porcion-al-esperar`
**Objetivo** Conserva los dos últimos elementos de un arreglo durante una espera asíncrona y súmalos al reanudar.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Total: 50\n","stderr":"","status":0}

```csharp
using System;
using System.Threading.Tasks;

int[] datos = { 10, 20, 30 };
Console.WriteLine($"Total: {await SumarAsync(datos.AsMemory(1))}");

static async Task<int> SumarAsync(ReadOnlyMemory<int> datos)
{
    await Task.Yield();
    return datos.Span[0] + datos.Span[1];
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### ref struct y scoped

**Clave** `ref-struct`
**Definición** Un `ref struct` puede contener referencias cuya vida útil debe acotar el compilador. `scoped` indica que una referencia queda limitada al ámbito de la declaración o llamada.
**Búsqueda** ref struct, scoped Span, CS8352, seguridad de referencias
**Para recordar** Devuelve un valor calculado para sacar el resultado de un método. El compilador impide que una referencia `scoped` salga por el retorno.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/ref-struct

#### Leer un búfer con un parámetro scoped

**Clave** `consumir-un-buffer`
**Objetivo** Pasa una vista sobre memoria de pila y devuelve el primer elemento como un valor entero.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `12.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"4\n","stderr":"","status":0}

```csharp
using System;

Span<int> pila = stackalloc int[] { 4, 6 };
Console.WriteLine(Primero(new Buffer(pila)));

static int Primero(scoped Buffer buffer) => buffer.Datos[0];

readonly ref struct Buffer(ReadOnlySpan<int> datos)
{
    public ReadOnlySpan<int> Datos { get; } = datos;
}
```

```bash
dotnet run --project Ejemplo.csproj
```

#### Rechazar un retorno que escape de scoped

**Clave** `rechazar-escape-scoped`
**Objetivo** Intenta devolver la vista que el método recibió como scoped. Observa el diagnóstico del compilador en la expresión de retorno.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `11.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"id":"CS8352","severity":"error","line":3}

```csharp
using System;

static Span<int> Escapar(scoped Span<int> datos) => datos;
int[] valores = { 4, 6 };
Console.WriteLine(Escapar(valores)[0]);
```

```bash
dotnet build Ejemplo.csproj
```

### stackalloc

**Clave** `stackalloc`
**Definición** `stackalloc` reserva un bloque de duración acotada en la pila. Con `Span<T>` puedes usarlo desde código seguro.
**Búsqueda** stackalloc, memoria de pila, Span, búfer temporal
**Para recordar** Usa un tamaño pequeño y acotado. Inicializa los elementos que vas a leer y evita crear el bloque repetidamente dentro de un bucle.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/stackalloc

#### Sumar tres valores en un búfer de pila

**Clave** `sumar-un-buffer-pequeno`
**Objetivo** Inicializa el bloque con tres valores y suma sus elementos.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"9\n","stderr":"","status":0}

```csharp
using System;

Span<int> bloque = stackalloc int[] { 2, 3, 4 };
int total = 0;
foreach (int valor in bloque) total += valor;
Console.WriteLine(total);
```

```bash
dotnet run --project Ejemplo.csproj
```

### unsafe y punteros

**Clave** `unsafe`
**Definición** Un contexto `unsafe` habilita operaciones como tomar una dirección y desreferenciar un puntero. El proyecto que las compila debe permitir código unsafe.
**Búsqueda** unsafe C#, punteros, AllowUnsafeBlocks, desreferenciar
**Para recordar** Conserva la validez de la dirección durante todo el acceso. Usa `Span<T>` si te basta una vista con longitud.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/unsafe-code
**Ver también** `memoria-e-interoperabilidad/span`, `memoria-e-interoperabilidad/p-invoke`

#### Modificar un entero a través de su dirección

**Clave** `modificar-un-entero-local`
**Objetivo** Toma la dirección de una variable local y suma tres mientras la variable está en alcance. El proyecto habilita AllowUnsafeBlocks para este ejemplo local.
**Archivo** `Program.cs`
**Perfil** `csharp`
**Modo** `local`
**C# mínimo** `9.0`
**Requisitos** SDK .NET indicado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"5\n","stderr":"","status":0}

```csharp
using System;

unsafe
{
    int valor = 2;
    int* direccion = &valor;
    *direccion += 3;
    Console.WriteLine(valor);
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
    <AllowUnsafeBlocks>true</AllowUnsafeBlocks>
    <TreatWarningsAsErrors>false</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>
```

```bash
dotnet run --project Ejemplo.csproj
```

### P/Invoke

**Clave** `p-invoke`
**Definición** P/Invoke permite que C# llame a una función exportada por una biblioteca nativa. La declaración debe coincidir con su ABI, incluidos los tipos de la firma y la convención de llamada.
**Búsqueda** P/Invoke, DllImport, biblioteca nativa C, interoperabilidad C#
**Para recordar** Compila la biblioteca para la arquitectura del proceso .NET y usa el mismo nombre de símbolo que exporta el código C.
**Referencia** https://learn.microsoft.com/en-us/dotnet/standard/native-interop/pinvoke
**Ver también** `memoria-e-interoperabilidad/trimming-aot`

#### Sumar desde C con DllImport

**Clave** `sumar-con-biblioteca-c`
**Objetivo** Ejecuta el proyecto. La compilación crea la biblioteca de C y la consola llama a la función alldoc_sum.
**Archivo** `Program.cs`
**Proyecto** `native-interop`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK fijado y compilador de C. En Windows, abre la terminal de desarrollo de Visual Studio con `cl`. El README indica los requisitos por sistema.
**Tipo de resultado** `proyecto`
**Resultado esperado** `2 + 3 = 5`.

```bash
dotnet run --project NativeInterop.csproj
```

### Trimming y AOT

**Clave** `trimming-aot`
**Definición** El trimming elimina código que el publicador considera inalcanzable. Native AOT compila a código nativo al publicar para una plataforma concreta.
**Búsqueda** trimming, Native AOT, PublishAot, código dinámico, recorte .NET
**Para recordar** Revisa las advertencias cuando una biblioteca dependa de reflexión o de generación dinámica de código. Ejecuta el artefacto publicado en su plataforma objetivo.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/deploying/native-aot/

#### Publicar y ejecutar un programa Native AOT

**Clave** `publicar-un-binario-nativo`
**Objetivo** Publica con la configuración del proyecto. Ejecuta publicado/NativeAot en macOS o Linux y publicado/NativeAot.exe en Windows.
**Archivo** `NativeAot.csproj`
**Proyecto** `native-aot`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK fijado, herramientas nativas y paquetes de publicación del sistema. Consulta el README del proyecto.
**Tipo de resultado** `proyecto`
**Resultado esperado** El binario imprime `Suma: 5` y `Código dinámico: False`.

```bash
dotnet publish NativeAot.csproj -c Release -o publicado
```

## Pruebas

**Clave** `pruebas`

### Definición

**Clave** `definicion`
**Definición** Una prueba automatizada prepara un caso, ejecuta el código y comprueba su comportamiento con aserciones.
**Búsqueda** pruebas de dominio, pruebas C#, todo-console tests, xUnit
**Para recordar** En `todo-console` cada prueba crea su propio servicio con la misma semilla. Así los casos pueden ejecutarse en cualquier orden.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices
**Ver también** `proyectos-y-paquetes/definicion`, `pruebas/dotnet-test`

#### Verificar las reglas del gestor de tareas

**Clave** `definicion-todo-console`
**Objetivo** Restaura, compila y ejecuta las pruebas de `Todo.Tests` desde la raíz del ZIP.
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** Pasan los 10 casos de xUnit. Incluyen propietario ajeno, ID repetido, títulos en blanco y cancelación.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet build Todo.slnx --no-restore
dotnet test Todo.slnx --no-build --no-restore
```

### Pruebas unitarias y AAA

**Clave** `unitarias`
**Definición** AAA organiza una prueba en preparar (`Arrange`), actuar (`Act`) y comprobar (`Assert`).
**Búsqueda** AAA, Arrange Act Assert, pruebas unitarias
**Para recordar** Fija el reloj y la fecha de vencimiento en la preparación. Al comprobar el informe, una tarea que vence en ese instante todavía cuenta como pendiente dentro de plazo.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices

#### Probar el límite del vencimiento

**Clave** `unitarias-todo-console`
**Objetivo** Ejecuta el caso que coloca una tarea exactamente en el instante de referencia.
**Archivo** `Todo.Tests/TodoServiceTests.cs`
**Método** `DueAtTheReferenceTimeDoesNotCountAsOverdue`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** Pasa una prueba. El informe tiene cero tareas vencidas.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet test Todo.Tests/Todo.Tests.csproj --no-restore --filter FullyQualifiedName~DueAtTheReferenceTimeDoesNotCountAsOverdue
```

### xUnit Fact y Theory

**Clave** `xunit`
**Definición** `[Fact]` define un caso individual. `[Theory]` ejecuta el mismo comportamiento para cada conjunto de datos, como los de `[InlineData]`.
**Búsqueda** xUnit Fact Theory, InlineData, pruebas parametrizadas
**Para recordar** Una teoría ayuda cuando varias entradas comparten la misma regla. Usa un `Fact` para un caso que necesita su propia preparación.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit

#### Rechazar un título vacío o compuesto de espacios

**Clave** `xunit-todo-console`
**Objetivo** Filtra la teoría por nombre y comprueba los dos valores suministrados por `InlineData`.
**Archivo** `Todo.Tests/TodoServiceTests.cs`
**Método** `RejectsBlankTitlesWithoutChangingTasks`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** Pasan dos casos. En ambos se rechaza el alta y el propietario conserva tres tareas.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet test Todo.Tests/Todo.Tests.csproj --no-restore --filter FullyQualifiedName~RejectsBlankTitlesWithoutChangingTasks
```

### Dobles y dependencias

**Clave** `dobles`
**Definición** Un doble controlado sustituye una dependencia externa durante la prueba. Inyectar `TimeProvider` permite elegir el reloj del informe.
**Búsqueda** dobles de prueba, fake, TimeProvider, reloj fijo, dependencias
**Para recordar** Controlar el reloj evita que el resultado dependa de cuándo se ejecuta el test.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices

#### Comprobar un tablero vacío con un reloj controlado

**Clave** `dobles-todo-console`
**Objetivo** Observa cómo `FixedClock` entrega la fecha de referencia de la semilla al servicio.
**Archivo** `Todo.Tests/TodoServiceTests.cs`
**Método** `AnEmptyBoardHasNoPendingTasks`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** Pasa una prueba. El listado y el informe están vacíos y `OverdueCount` vale `0`.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet test Todo.Tests/Todo.Tests.csproj --no-restore --filter FullyQualifiedName~AnEmptyBoardHasNoPendingTasks
```

### Pruebas de integración

**Clave** `integracion`
**Definición** Una prueba de integración verifica el comportamiento de componentes conectados a través de sus interfaces reales.
**Búsqueda** prueba de integración, proceso consola, salida y código de salida
**Para recordar** Al comprobar la consola, verifica su salida y su código de retorno. Eso cubre los argumentos, el modelo y el formato del informe.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/testing/
**Ver también** `proyectos-y-paquetes/cli`

#### Verificar la consola con el usuario sin tareas

**Clave** `integracion-todo-console`
**Objetivo** Ejecuta el proyecto armado y pasa el ID de Eva, `3`. La comprobación automatizada del ZIP verifica la misma salida.
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** `Eva: 0 pendientes`, `Vencidas: 0`, `Horas pendientes: 0.0` y código de salida `0`.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet build Todo.slnx --no-restore
dotnet run --project Todo.Console/Todo.Console.csproj --no-build -- 3
```

### dotnet test

**Clave** `dotnet-test`
**Definición** `dotnet test` descubre y ejecuta las pruebas del proyecto o de la solución. `--filter` selecciona casos por una expresión.
**Búsqueda** dotnet test, VSTest, filtro FullyQualifiedName, runner
**Para recordar** Tras compilar, `--no-build --no-restore` usa los archivos ya preparados. Un filtro ayuda a repetir un fallo sin ejecutar toda la suite.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-test

#### Ejecutar las pruebas de Todo.Tests

**Clave** `dotnet-test-todo-console`
**Objetivo** Ejecuta todos los casos de la solución con el SDK de pruebas y el adaptador de xUnit fijados.
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** El resumen de VSTest registra 10 casos aprobados y ningún fallo.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet build Todo.slnx --no-restore
dotnet test Todo.slnx --no-build --no-restore
```

### TDD y regresiones

**Clave** `tdd`
**Definición** En TDD, escribes una prueba que falla por la regla que falta, implementas la regla y luego reorganizas el código manteniendo la prueba en verde.
**Búsqueda** TDD, rojo verde refactor, regresión, cancelación de informe
**Para recordar** Para comprobar una cancelación en curso, el reloj del test cancela el token durante la consulta. Así el caso reproduce el momento sin usar esperas arbitrarias.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices

#### Proteger el informe cancelable contra regresiones

**Clave** `tdd-todo-console`
**Objetivo** Comprueba que cancelar la consulta devuelve una excepción con su token, conserva las tareas y permite consultar de nuevo.
**Archivo** `Todo.Tests/TodoServiceTests.cs`
**Método** `CancellationDuringAReportLeavesTasksUnchangedAndAllowsRetry`
**Proyecto** `todo-console`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. Para restaurar los paquetes de pruebas se requiere acceso a NuGet o una caché con esos paquetes.
**Tipo de resultado** `proyecto`
**Resultado esperado** Pasa una prueba. Tras cancelar, la consulta de Ana puede repetirse y sigue encontrando dos pendientes.

```bash
dotnet restore Todo.slnx --locked-mode
dotnet test Todo.Tests/Todo.Tests.csproj --no-restore --filter FullyQualifiedName~CancellationDuringAReportLeavesTasksUnchangedAndAllowsRetry
```

## ASP.NET Core

**Clave** `aspnet-core`

### Definición

**Clave** `definicion`
**Definición** ASP.NET Core permite crear aplicaciones HTTP con .NET. Una misma aplicación puede ofrecer páginas HTML y una API JSON.
**Búsqueda** ASP.NET Core, todo-web, aplicación HTTP, MVC y API
**Para recordar** En `todo-web`, MVC y la API consultan el mismo servicio de tareas respaldado por SQLite.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/fundamentals/?view=aspnetcore-10.0
**Ver también** `proyectos-y-paquetes/definicion`, `aspnet-core/hosting`

#### Abrir el proyecto todo-web

**Clave** `definicion-todo-web`
**Objetivo** Restaura y compila. Inicializa la contraseña de práctica según el README del ZIP e inicia la aplicación. Entra como Ana desde `/cuenta/entrar` y abre `/todo` y `/api/todo`.
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** `/todo` muestra las tareas de Ana. `/api/todo` devuelve `200` con las tareas `1`, `2` y `3` de la misma semilla.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### Hosting y Program.cs

**Clave** `hosting`
**Definición** `WebApplication.CreateBuilder` prepara el host, la configuración y los servicios. `Build` crea la aplicación y `Run` la pone a escuchar con Kestrel.
**Búsqueda** Kestrel, Program.cs, WebApplication.CreateBuilder, hosting ASP.NET Core
**Para recordar** Registra servicios antes de `Build` y mapea las rutas antes de `Run`. La dirección del ejemplo se fija en `appsettings.json`.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/fundamentals/servers/kestrel?view=aspnetcore-10.0
**Ver también** `aspnet-core/configuracion`

#### Iniciar el host y consultar su salud

**Clave** `hosting-todo-web`
**Objetivo** Ejecuta `todo-web` y verifica la dirección que anuncia Kestrel antes de llamar a `/health`.
**Archivo** `Todo.Web/Program.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** Kestrel escucha en `http://127.0.0.1:5050`. `GET /health` devuelve `200` y `ok`.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
# En otra terminal
curl -i http://127.0.0.1:5050/health
```

### Middleware

**Clave** `middleware`
**Definición** El middleware compone la canalización HTTP. Puede actuar antes o después del siguiente componente y también terminar la petición.
**Búsqueda** middleware ASP.NET Core, canalización HTTP, UseExceptionHandler, UseStatusCodePages
**Para recordar** Coloca el manejo de excepciones y de estados antes de los endpoints que generan esas respuestas.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/?view=aspnetcore-10.0
**Ver también** `aspnet-core/routing`

#### Obtener detalles para un recurso ausente

**Clave** `middleware-todo-web`
**Objetivo** Observa `UseStatusCodePages` después de `Build`. Con la sesión de Ana abierta, consulta `/api/todo/99` en el navegador e inspecciona la respuesta HTTP.
**Archivo** `Todo.Web/Program.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** Recibes `404` con `application/problem+json`. El cuerpo contiene `status` con valor `404`.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### Routing

**Clave** `routing`
**Definición** El enrutamiento selecciona un endpoint por método HTTP y patrón de URL. La restricción `{id:int}` exige que el segmento se pueda interpretar como entero.
**Búsqueda** routing ASP.NET Core, id:int, rutas HTTP, restricciones de ruta
**Para recordar** Una ruta puede coincidir y aun así devolver `404` si la búsqueda del recurso termina sin resultado.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/fundamentals/routing?view=aspnetcore-10.0

#### Comparar una ruta válida y dos rutas sin resultado

**Clave** `routing-todo-web`
**Objetivo** Con la sesión de Ana abierta, consulta `/api/todo/1`, `/api/todo/99` y `/api/todo/texto` en el navegador.
**Archivo** `Todo.Web/Program.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** `/api/todo/1` devuelve `200`. `/api/todo/99` devuelve `404` al buscar la tarea. `/api/todo/texto` devuelve `404` porque el segmento incumple la restricción.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### Minimal APIs

**Clave** `minimal-apis`
**Definición** Una Minimal API asocia un método HTTP y una ruta con una función. `MapGroup` permite que varios endpoints compartan un prefijo.
**Búsqueda** MapGroup, Minimal APIs, MapGet MapPost, TypedResults.Created, API JSON
**Para recordar** Al crear un recurso, `Created` devuelve `201` y permite indicar dónde consultarlo con `Location`.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis?view=aspnetcore-10.0
**Ver también** `aspnet-core/model-binding`

#### Crear una tarea y consultar la ubicación devuelta

**Clave** `minimal-apis-todo-web`
**Objetivo** Ejecuta la prueba HTTP del alta. Lee el título que envía el cliente autenticado y sigue la cabecera `Location`.
**Archivo** `Todo.Web/Program.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** El `POST` devuelve `201` con `Location: /api/todo/7`. La consulta de esa URL devuelve `200` y el título `Preparar informe`.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
dotnet test Todo.Web.slnx --no-build --no-restore --filter FullyQualifiedName~JsonCreationReturnsLocationAndUpdatesTheMvcView
```

### MVC

**Clave** `mvc`
**Definición** MVC organiza la vista HTML, el modelo que recibe y la acción que procesa la petición.
**Búsqueda** MVC ASP.NET Core, Model View Controller, formularios MVC
**Para recordar** El controlador prepara el modelo. La vista lo representa y las reglas de tareas permanecen en el servicio.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/mvc/overview?view=aspnetcore-10.0
**Ver también** `aspnet-core/controladores`, `aspnet-core/razor`

#### Crear una tarea desde el formulario MVC

**Clave** `mvc-todo-web`
**Objetivo** Entra como Ana, abre `/todo`, escribe `Revisar formulario` y pulsa Agregar tarea. Abre `/api/todo` en la misma sesión.
**Archivo** `Todo.Web/Controllers/TodoController.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** El formulario redirige al listado. La tarea aparece en la vista y en la API del mismo proceso.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### Controladores y acciones

**Clave** `controladores`
**Definición** Un controlador agrupa acciones HTTP. Los atributos de ruta y verbo indican qué peticiones llegan a cada acción.
**Búsqueda** TodoController, acciones MVC, HttpGet, HttpPost, RedirectToAction
**Para recordar** Una acción puede devolver una vista para mostrar la página o redirigir después de un formulario válido.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/mvc/controllers/actions?view=aspnetcore-10.0

#### Seguir el GET y el POST del controlador de tareas

**Clave** `controladores-todo-web`
**Objetivo** Entra como Ana, abre `/todo`, revisa el método y el destino del formulario y envía un título. Consulta el estado en la pestaña Red del navegador.
**Archivo** `Todo.Web/Controllers/TodoController.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** `Index` devuelve HTML con `200`. `Create` acepta un `POST` válido en `/todo/crear` y responde `302` hacia `/todo`.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### Razor, vistas y modelos

**Clave** `razor`
**Definición** Razor combina HTML y C# para renderizar una vista. `@model` declara el tipo de datos que la vista espera.
**Búsqueda** Razor cshtml, @model, vistas parciales MVC, _AddItem
**Para recordar** Pasa un modelo preparado a la vista. Usa una vista parcial para dar al formulario su propio modelo de entrada.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/mvc/views/overview?view=aspnetcore-10.0

#### Renderizar el listado y su formulario

**Clave** `razor-todo-web`
**Objetivo** Entra como Ana, abre `/todo` y sigue el uso de `Model.Tasks` y la vista parcial `_AddItem`.
**Archivo** `Todo.Web/Views/Todo/Index.cshtml`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** La página muestra `Leer`, `Probar` y `Revisar`, y el formulario muestra una etiqueta asociada al campo `Título`.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### Model binding y validación

**Clave** `model-binding`
**Definición** El enlazado de modelos toma datos de una petición y los convierte en parámetros o propiedades. La validación comprueba el contrato de esos valores.
**Búsqueda** CreateTodoDto, model binding, DataAnnotations, ModelState, validación ASP.NET Core
**Para recordar** El DTO de alta acepta `title` con contenido y hasta 120 caracteres. La API devuelve errores JSON y MVC muestra los errores junto al formulario.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/mvc/models/validation?view=aspnetcore-10.0

#### Rechazar un título en blanco

**Clave** `model-binding-todo-web`
**Objetivo** Ejecuta las pruebas HTTP que envían cuerpos JSON inválidos y un título en blanco desde el formulario MVC.
**Archivo** `Todo.Web/Models/CreateTodoDto.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** La API responde `400` con un error de `Title`. En MVC reaparece el formulario con el mensaje `Escribe un título.`

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
dotnet test Todo.Web.slnx --no-build --no-restore --filter 'FullyQualifiedName~InvalidJsonDoesNotCreateATask|FullyQualifiedName~MvcRedisplaysValidationAndAcceptsAValidFormWithTheSameModel'
```

### DI y ciclos de vida

**Clave** `di`
**Definición** La inyección de dependencias entrega los servicios a sus consumidores. `Transient` crea una instancia por resolución, `Scoped` una por alcance y `Singleton` una por aplicación.
**Búsqueda** inyección de dependencias, DI ASP.NET Core, AddSingleton, AddScoped, AddTransient
**Para recordar** `TodoService` y su contexto se crean por petición. Tanto la API como MVC leen y escriben el mismo archivo SQLite.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection?view=aspnetcore-10.0
**Ver también** `aspnet-core/configuracion`

#### Compartir servicio entre peticiones y entre las dos interfaces

**Clave** `di-todo-web`
**Objetivo** Sigue los registros de `TodoService` y `TodoDbContext` en Program.cs. Con la sesión de Ana, agrega una tarea desde `/todo` y consulta `/api/todo` en el mismo navegador.
**Archivo** `Todo.Web/Services/TodoService.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** La tarea creada desde MVC aparece en la respuesta JSON con el mismo ID y se conserva al reiniciar.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### Configuración y logging

**Clave** `configuracion`
**Definición** ASP.NET Core combina fuentes de configuración y permite enlazar una sección a un tipo de opciones. `ILogger<T>` registra eventos con una categoría y propiedades estructuradas.
**Búsqueda** appsettings.json, IOptions, BindConfiguration, logging estructurado, ILogger
**Para recordar** `Todo:Heading` controla el encabezado de la vista. `Logging:LogLevel` decide los mensajes que se muestran.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/?view=aspnetcore-10.0

#### Cambiar el encabezado y observar el log de alta

**Clave** `configuracion-todo-web`
**Objetivo** Cambia `Todo:Heading` a `Tareas de Luis`. Inicializa la cuenta de Luis según el README, inicia sesión y agrega una tarea.
**Archivo** `Todo.Web/appsettings.json`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** Aparecen las tareas `4`, `5` y `6` de Luis. El alta registra el ID asignado bajo la categoría de `TodoService`.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### Autenticación e Identity

**Clave** `identity`
**Definición** La autenticación identifica a la persona que hace la petición. ASP.NET Core Identity administra cuentas, contraseñas y sesiones.
**Búsqueda** ASP.NET Core Identity, SignInManager, PasswordSignInAsync, cookies de sesión, iniciar sesión
**Para recordar** `SignInManager` comprueba la contraseña y emite una cookie de sesión. Identity guarda el hash en SQLite y el ID de la cuenta enlaza con el propietario de las tareas.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/security/authentication/customize-identity-model?view=aspnetcore-10.0
**Ver también** `aspnet-core/autorizacion`, `aspnet-core/seguridad`

#### Iniciar sesión con una cuenta del ejercicio

**Clave** `identity-todo-web`
**Objetivo** Inicializa a Ana según el README del ZIP. Abre `/cuenta/entrar`, inicia sesión, consulta la API y cierra la sesión desde el listado.
**Archivo** `Todo.Web/Controllers/AccountController.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`, paquetes de la solución y una contraseña de práctica introducida al iniciar el servidor.
**Tipo de resultado** `proyecto`
**Resultado esperado** Un inicio válido redirige a `/todo` y muestra las tareas de Ana. Después de cerrar la sesión, la API devuelve `401`.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# En Bash o Zsh, escribe la contraseña de práctica cuando read espere.
read -rs Todo__Passwords__Ana
export Todo__Passwords__Ana
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### Autorización, roles y propiedad de recursos

**Clave** `autorizacion`
**Definición** La autorización decide qué acción puede realizar una cuenta autenticada. Una política puede exigir un rol y una consulta puede restringir el acceso a las filas que pertenecen a esa cuenta.
**Búsqueda** autorización ASP.NET Core, propiedad de recursos, roles Identity, política EditarTareas, 403, 404
**Para recordar** `Editor` permite escribir. La consulta compara el propietario con el ID de la sesión, incluso cuando dos personas tienen el mismo rol.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/security/authorization/roles?view=aspnetcore-10.0
**Ver también** `aspnet-core/identity`, `acceso-a-datos/consultas`

#### Comprobar un rol de lectura y una tarea de otra cuenta

**Clave** `autorizacion-todo-web`
**Objetivo** Ejecuta las pruebas de Eva y de los dos editores. Observa qué se comprueba antes de buscar la tarea y cómo se filtra la fila en SQLite.
**Archivo** `Todo.Web/Services/TodoService.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución.
**Tipo de resultado** `proyecto`
**Resultado esperado** La API devuelve `403` cuando Eva intenta escribir. Cuando Ana intenta acceder a la tarea de Luis, recibe `404` y la tarea de Luis conserva su estado.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet test Todo.Web.slnx --no-restore --filter 'FullyQualifiedName~ReadersCanList|FullyQualifiedName~AnEditorCannotRead'
```

### Seguridad HTTP y antiforgery

**Clave** `seguridad`
**Definición** Antiforgery comprueba que una petición con credenciales automáticas, como una cookie, presenta también un token asociado a la sesión. Ayuda a prevenir la falsificación de peticiones entre sitios (CSRF).
**Búsqueda** antiforgery, CSRF, X-Todo-Antiforgery, ValidateAntiForgeryToken, seguridad HTTP ASP.NET Core
**Para recordar** Los formularios MVC envían un campo oculto. El cliente JSON obtiene un token en `/api/todo/antiforgery` y lo envía en `X-Todo-Antiforgery` al escribir. La sesión y el token cumplen funciones distintas.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/security/anti-request-forgery?view=aspnetcore-10.0
**Ver también** `aspnet-core/autorizacion`, `aspnet-core/model-binding`

#### Rechazar una escritura sin token válido

**Clave** `seguridad-todo-web`
**Objetivo** Comprueba las escrituras de un editor con el token ausente y con un valor alterado. Al final, el cliente lee las tareas originales.
**Archivo** `Todo.Web/Services/TodoAntiforgeryFilter.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución.
**Tipo de resultado** `proyecto`
**Resultado esperado** MVC y la API devuelven `400` en ambos casos. SQLite conserva las mismas tareas.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet test Todo.Web.slnx --no-restore --filter FullyQualifiedName~WritesWithoutAValidAntiforgeryToken
```

### Pruebas HTTP

**Clave** `pruebas-http`
**Definición** Una prueba de integración HTTP arranca la aplicación con un host de pruebas y verifica sus rutas con `HttpClient`.
**Búsqueda** WebApplicationFactory, TestServer, pruebas HTTP, ASP.NET Core pruebas de integración
**Para recordar** Comprueba el estado, el contenido y los efectos de la petición. Así se prueban juntos el enrutamiento, la validación y la inyección.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0
**Ver también** `pruebas/integracion`

#### Ejecutar las pruebas HTTP de todo-web

**Clave** `pruebas-http-todo-web`
**Objetivo** Ejecuta la solución descomprimida. El host de pruebas de ASP.NET Core usa claves de configuración y una semilla independientes por caso.
**Archivo** `Todo.Web.Tests/TodoRoutesTests.cs`
**Método** `BothSurfacesListTheSameSeededTasks`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json`. La primera restauración usa NuGet o una caché con las dependencias.
**Tipo de resultado** `proyecto`
**Resultado esperado** Pasan 24 casos. Incluyen sesión, roles, propiedad, antiforgery, entradas inválidas, CRUD y persistencia en SQLite.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
dotnet test Todo.Web.slnx --no-build --no-restore
```

## Acceso a datos

**Clave** `acceso-a-datos`

### Definición

**Clave** `definicion`
**Definición** La capa de acceso a datos consulta y guarda el estado en un motor externo a los objetos del programa. En `todo-web`, EF Core usa un archivo SQLite.
**Búsqueda** acceso a datos C#, persistencia SQLite, EF Core, todo-web base de datos
**Para recordar** Un archivo SQLite conserva las tareas entre reinicios. Las migraciones preparan el esquema y los datos iniciales.
**Referencia** https://learn.microsoft.com/en-us/ef/core/providers/sqlite/
**Ver también** `aspnet-core/definicion`, `acceso-a-datos/migraciones`

#### Preparar todo-web con SQLite

**Clave** `definicion-todo-web`
**Objetivo** Crea el archivo de práctica con las migraciones, inicia la aplicación y entra como Ana.
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución.
**Tipo de resultado** `proyecto`
**Resultado esperado** Aparece `todo.db` en `Todo.Web`. `/api/todo` devuelve las tareas `1`, `2` y `3` de Ana.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
cd Todo.Web
dotnet tool restore
dotnet ef database update --no-build
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --no-build --no-launch-profile
```

### ADO.NET y conexiones

**Clave** `ado-net`
**Definición** ADO.NET permite abrir una conexión con un proveedor, enviar comandos y leer los resultados directamente. `SqlConnection` es la conexión del proveedor de SQL Server.
**Búsqueda** ADO.NET, SqlConnection, OpenAsync, Microsoft.Data.SqlClient
**Para recordar** Abre la conexión cuando vayas a usarla y libérala cuando termines. La cadena de conexión describe el servidor, la base y las credenciales.
**Referencia** https://learn.microsoft.com/en-us/sql/connect/ado-net/introduction-microsoft-data-sqlclient-namespace
**Ver también** `acceso-a-datos/parametros-sql`

#### Abrir la conexión de SQL Server

**Clave** `ado-net-ado-sqlserver`
**Objetivo** Configura `ALLDOC_TODO_SQLSERVER_CONNECTION_STRING` con una base de práctica y ejecuta el proyecto.
**Archivo** `Program.cs`
**Proyecto** `ado-sqlserver`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado y una base de SQL Server de práctica configurada según el README.
**Tipo de resultado** `proyecto`
**Resultado esperado** La consola indica `Conexión: SQL Server` y lista los IDs `1,2,3` de Ana.

```bash
dotnet restore AdoSqlServer.csproj --locked-mode
dotnet build AdoSqlServer.csproj --no-restore
dotnet run --project AdoSqlServer.csproj --no-build
```

### Comandos parametrizados

**Clave** `parametros-sql`
**Definición** Un comando parametrizado declara los marcadores en el SQL y enlaza los valores por separado. Cada parámetro puede especificar el tipo y la longitud.
**Búsqueda** SqlParameter, parámetros SQL, SqlDbType.NVarChar, comando parametrizado, INPUT SQL
**Para recordar** Usa parámetros para valores como títulos e IDs. Define nombres de tablas y columnas en el SQL del programa.
**Referencia** https://learn.microsoft.com/en-us/sql/connect/ado-net/configure-parameters
**Ver también** `acceso-a-datos/crud`, `acceso-a-datos/transacciones`

#### Enviar un título como parámetro

**Clave** `parametros-sql-ado-sqlserver`
**Objetivo** Localiza `@title` en el `INSERT` y el tipo `NVarChar` de su parámetro. Ejecuta la demostración con el motor de prueba.
**Archivo** `TodoCommands.cs`
**Método** `CreateAsync`
**Proyecto** `ado-sqlserver`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado y una base de SQL Server de práctica configurada según el README.
**Tipo de resultado** `proyecto`
**Resultado esperado** SQL Server devuelve un nuevo ID y conserva entero el título `Preparar reunión de O'Brien`.

```bash
dotnet restore AdoSqlServer.csproj --locked-mode
dotnet build AdoSqlServer.csproj --no-restore
dotnet run --project AdoSqlServer.csproj --no-build
```

### Lectura y CRUD

**Clave** `crud`
**Definición** CRUD reúne las operaciones de alta, lectura, actualización y borrado. La API de tareas las expone con `POST`, `GET`, `PUT` y `DELETE`.
**Búsqueda** CRUD SQLite, lectura actualización borrado, PUT DELETE, API EF Core
**Para recordar** Lee `Location` tras el alta para consultar la tarea recién creada. Actualiza y borra esa misma tarea con su ID.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/tutorials/first-web-api?view=aspnetcore-10.0
**Ver también** `acceso-a-datos/guardar`

#### Crear, consultar, actualizar y borrar una tarea

**Clave** `crud-todo-web`
**Objetivo** Inicia con una base SQLite nueva y entra como Ana. Ejecuta el bloque de API del README desde la consola del navegador. Sigue `Location` para reutilizar el ID asignado.
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución.
**Tipo de resultado** `proyecto`
**Resultado esperado** Las peticiones devuelven `201`, `200`, `204`, `204` y `404`, en ese orden.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### Transacciones

**Clave** `transacciones`
**Definición** Una transacción agrupa operaciones que se confirman juntas. Si se revierte, los cambios de esa unidad de trabajo se descartan.
**Búsqueda** SqlTransaction, BeginTransactionAsync, CommitAsync, RollbackAsync
**Para recordar** Asocia los comandos a su transacción. Lee el estado después de confirmar o revertir para comprobar el efecto real.
**Referencia** https://learn.microsoft.com/en-us/sql/connect/ado-net/local-transactions

#### Insertar una tarea temporal y revertirla

**Clave** `transacciones-ado-sqlserver`
**Objetivo** Sigue la segunda transacción de `Program.cs`. Prueba cómo cambia el contador al leer antes y después del `RollbackAsync`.
**Archivo** `Program.cs`
**Proyecto** `ado-sqlserver`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado y una base de SQL Server de práctica configurada según el README.
**Tipo de resultado** `proyecto`
**Resultado esperado** El listado temporal de Ana tiene cuatro tareas. Después de revertir, vuelve a tener tres.

```bash
dotnet restore AdoSqlServer.csproj --locked-mode
dotnet build AdoSqlServer.csproj --no-restore
dotnet run --project AdoSqlServer.csproj --no-build
```

### EF Core y DbContext

**Clave** `ef-core`
**Definición** EF Core representa las tablas y relaciones como un modelo de entidades. `DbContext` mantiene la conexión y la unidad de trabajo que usa la aplicación.
**Búsqueda** DbContext, AddDbContext, Entity Framework Core, UseSqlite
**Para recordar** Registra el contexto con el proveedor de la aplicación. En ASP.NET Core cada petición obtiene su propia instancia del contexto.
**Referencia** https://learn.microsoft.com/en-us/ef/core/dbcontext-configuration/

#### Conectar el contexto con SQLite

**Clave** `ef-core-todo-web`
**Objetivo** Busca `AddDbContext` y `UseSqlite` en `Program.cs`. Inicia la aplicación, entra como Ana y abre `/api/todo` en el mismo navegador.
**Archivo** `Todo.Web/Program.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución.
**Tipo de resultado** `proyecto`
**Resultado esperado** El contexto abre el archivo configurado y la API devuelve `200` con las tareas de Ana.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
# Inicializa la cuenta desde el README del ZIP antes de arrancar.
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

### DbSet y relaciones

**Clave** `db-set`
**Definición** Cada `DbSet<T>` permite consultar y escribir entidades de un tipo. Una clave externa vincula cada tarea con su usuario.
**Búsqueda** DbSet, HasForeignKey, HasOne, relación uno a muchos, SQLite
**Para recordar** En `todo-web`, `UserId` referencia `Users.Id`. La base permite usuarios sin tareas y rechaza una tarea con un propietario inexistente.
**Referencia** https://learn.microsoft.com/en-us/ef/core/modeling/relationships

#### Comprobar la semilla y la clave externa de SQLite

**Clave** `db-set-todo-web`
**Objetivo** Ejecuta la prueba que consulta la semilla y luego intenta añadir una tarea con un propietario que no existe.
**Archivo** `Todo.Web/Data/TodoDbContext.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución.
**Tipo de resultado** `proyecto`
**Resultado esperado** La prueba encuentra tres usuarios y seis tareas. Eva tiene cero tareas y SQLite rechaza la clave externa inexistente.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
dotnet test Todo.Web.slnx --no-build --no-restore --filter FullyQualifiedName~AppliesTheMigrationAndPreservesTheSeedAndForeignKey
```

### Migraciones

**Clave** `migraciones`
**Definición** Una migración describe una transición del esquema a partir del modelo. EF Core lleva un registro de las migraciones aplicadas a cada base.
**Búsqueda** dotnet ef database update, migración EF Core, InitialCreate, snapshot
**Para recordar** Restaura la herramienta fijada en el manifiesto y aplica la migración publicada a la base de práctica.
**Referencia** https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/
**Ver también** `acceso-a-datos/db-set`, `acceso-a-datos/pruebas-datos`

#### Aplicar las migraciones desde la CLI

**Clave** `migraciones-todo-web`
**Objetivo** Ejecuta la migración sobre una base nueva y lista las migraciones desde el proyecto web.
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución.
**Tipo de resultado** `proyecto`
**Resultado esperado** SQLite registra `InitialCreate`, que crea `Users` y `TodoItems`, y `AddIdentity`, que crea las tablas de cuentas y roles.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
cd Todo.Web
dotnet tool restore
dotnet ef database update --no-build
dotnet ef migrations list --no-build
```

### Consultas traducidas y tracking

**Clave** `consultas`
**Definición** El proveedor traduce las expresiones LINQ compatibles a SQL. `AsNoTracking` evita conservar estado de seguimiento de las entidades cuando solo se leen.
**Búsqueda** AsNoTracking, LINQ traducido a SQL, ChangeTracker, tracking EF
**Para recordar** Mantén el filtro y el orden en el `IQueryable` antes de materializarlo. Comprueba qué SQL ejecuta el proveedor real.
**Referencia** https://learn.microsoft.com/en-us/ef/core/querying/tracking

#### Comprobar el filtro que se ejecuta en SQLite

**Clave** `consultas-todo-web`
**Objetivo** Ejecuta el caso que captura el comando de lectura del servicio. Comprueba el filtro y el orden sin depender de un proveedor en memoria.
**Archivo** `Todo.Web.Tests/TodoDataTests.cs`
**Método** `FiltersAndOrdersInSqliteWithoutTrackingReadResults`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución.
**Tipo de resultado** `proyecto`
**Resultado esperado** El comando ejecutado contiene `WHERE` y `ORDER BY`. Devuelve los IDs `1,2,3` y el registro de seguimiento queda vacío.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
dotnet test Todo.Web.slnx --no-build --no-restore --filter FullyQualifiedName~FiltersAndOrdersInSqliteWithoutTrackingReadResults
```

### SaveChangesAsync

**Clave** `guardar`
**Definición** `Add` registra una entidad nueva en el contexto. `SaveChangesAsync` envía esos cambios al proveedor y recoge valores generados, como el ID.
**Búsqueda** SaveChangesAsync, cambios rastreados, insertar EF Core, ID SQLite
**Para recordar** Responde tras esperar la escritura. `ExecuteUpdateAsync` y `ExecuteDeleteAsync` ejecutan su propia instrucción SQL y devuelven el número de filas que modificaron.
**Referencia** https://learn.microsoft.com/en-us/ef/core/saving/
**Ver también** `acceso-a-datos/crud`

#### Guardar un alta y recuperar el ID generado

**Clave** `guardar-todo-web`
**Objetivo** Ejecuta la prueba que crea una tarea, sigue `Location` y reinicia el host con el mismo archivo SQLite. Después del reinicio, inicia sesión nuevamente y consulta la tarea.
**Archivo** `Todo.Web/Services/TodoService.cs`
**Método** `CreateAsync`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución.
**Tipo de resultado** `proyecto`
**Resultado esperado** La creación devuelve `201`. En una base nueva, la tarea tiene ID `7` y puede consultarse tras reiniciar.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
dotnet test Todo.Web.slnx --no-build --no-restore --filter FullyQualifiedName~CreationAndMvcCompletionSurviveAHostRestart
```

### SQLite y SQL Server

**Clave** `proveedores`
**Definición** SQLite almacena datos en un archivo que la aplicación abre directamente. SQL Server usa un servicio de base de datos al que se conecta el cliente.
**Búsqueda** SQLite y SQL Server, proveedores .NET, Microsoft.Data.SqlClient, Microsoft.EntityFrameworkCore.Sqlite
**Para recordar** El proveedor y la cadena de conexión determinan el motor. `todo-web` usa SQLite con EF Core y el laboratorio ADO.NET usa SQL Server.
**Referencia** https://learn.microsoft.com/en-us/ef/core/providers/
**Ver también** `acceso-a-datos/ef-core`, `acceso-a-datos/ado-net`

#### Ejecutar el ejercicio con el proveedor de SQL Server

**Clave** `proveedores-ado-sqlserver`
**Objetivo** Usa una base vacía de SQL Server y configura la cadena de conexión del laboratorio ADO.NET. Para el ejercicio con archivo, abre la ficha de EF Core.
**Archivo** `AdoSqlServer.csproj`
**Proyecto** `ado-sqlserver`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado y una base de SQL Server de práctica configurada según el README.
**Tipo de resultado** `proyecto`
**Resultado esperado** El programa se conecta a SQL Server, prepara la semilla y ejecuta el CRUD y el rollback del ejemplo.

```bash
dotnet restore AdoSqlServer.csproj --locked-mode
dotnet build AdoSqlServer.csproj --no-restore
dotnet run --project AdoSqlServer.csproj --no-build
```

### Pruebas con SQLite

**Clave** `pruebas-datos`
**Definición** Una prueba de datos comprueba el esquema, las consultas y las escrituras contra el proveedor que usa la aplicación. Un archivo temporal permite reutilizar la base entre dos hosts de prueba.
**Búsqueda** pruebas SQLite real, SQLite temporal, migración, persistencia al reiniciar
**Para recordar** Crea un archivo por caso. Para comprobar persistencia, abre otra instancia del host sobre el mismo archivo.
**Referencia** https://learn.microsoft.com/en-us/ef/core/testing/testing-with-the-database

#### Verificar SQLite con las pruebas del proyecto

**Clave** `pruebas-datos-todo-web`
**Objetivo** Ejecuta la solución descomprimida. Revisa el caso que cierra y vuelve a abrir el host después de completar una tarea.
**Archivo** `Todo.Web.Tests/TodoRoutesTests.cs`
**Método** `CreationAndMvcCompletionSurviveAHostRestart`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución.
**Tipo de resultado** `proyecto`
**Resultado esperado** Pasan 24 casos. Incluyen migraciones, semilla, claves externas, SQL traducido, CRUD y persistencia al reiniciar.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
dotnet test Todo.Web.slnx --no-build --no-restore
```

## Windows Forms

**Clave** `windows-forms`

### Definición

**Clave** `definicion`
**Definición** Windows Forms es un framework de escritorio para Windows. Una ventana contiene controles y procesa sus eventos en el hilo de interfaz.
**Búsqueda** WinForms Windows Desktop formulario controles
**Para recordar** El ejercicio usa una ventana de escritorio y actualiza su estado al recibir un clic.
**Referencia** https://learn.microsoft.com/en-us/dotnet/desktop/winforms/overview/
**Ver también** `windows-forms/proyecto`

#### Abrir el formulario de tareas

**Clave** `definicion-proyecto`
**Objetivo** Ejecuta el proyecto del ZIP y abre la ventana Tarea de práctica.
**Archivo** `WinForms/Program.cs`
**Proyecto** `windows-forms`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.
**Tipo de resultado** `proyecto`
**Resultado esperado** La ventana muestra un campo de título, categoría, prioridad, estado y el botón Mostrar tarea.

```bash
dotnet run --project WinForms/WinForms.csproj
```

### Proyecto Windows

**Clave** `proyecto`
**Definición** Un proyecto SDK de WinForms indica el destino Windows y habilita las referencias del framework de escritorio.
**Búsqueda** UseWindowsForms net10.0-windows TargetFramework SDK escritorio
**Para recordar** `TargetFramework` elige Windows, `UseWindowsForms` agrega el soporte de escritorio y `WinExe` genera la aplicación de ventana.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/project-sdk/msbuild-props-desktop
**Ver también** `proyectos-y-paquetes/csproj`, `windows-forms/definicion`

#### Compilar el proyecto de escritorio

**Clave** `proyecto-proyecto`
**Objetivo** Revisa `Directory.Build.props` y compila el proyecto. Cambia temporalmente solo `UseWindowsForms` a `false` para observar dónde se pierden las referencias a los controles.
**Archivo** `Directory.Build.props`
**Proyecto** `windows-forms`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.
**Tipo de resultado** `proyecto`
**Resultado esperado** La configuración original compila para `net10.0-windows` y produce `WinForms.dll`.

```bash
dotnet build WinForms/WinForms.csproj
```

### Form y eventos

**Clave** `form-eventos`
**Definición** `Form` representa la ventana. Los controladores suscritos reciben notificaciones cuando el usuario actúa sobre los controles.
**Búsqueda** Form Application.Run STAThread evento Click EventArgs
**Para recordar** `Application.Run` mantiene el bucle de mensajes. El método del evento lee el estado actual de la ventana.
**Referencia** https://learn.microsoft.com/en-us/dotnet/desktop/winforms/overview/
**Ver también** `delegados-y-eventos/event`, `windows-forms/label-button`

#### Seguir el evento Click

**Clave** `form-eventos-proyecto`
**Objetivo** Busca la suscripción a `show.Click` en el archivo del diseñador. Ejecuta la comprobación y sigue la llamada a `ShowTask`.
**Archivo** `WinForms/MainForm.cs`
**Proyecto** `windows-forms`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.
**Tipo de resultado** `proyecto`
**Resultado esperado** El controlador responde a cada clic con la validación o con un resumen actualizado.

```bash
dotnet run --project WinForms.Checks/WinForms.Checks.csproj
```

### Label y Button

**Clave** `label-button`
**Definición** `Label` muestra texto informativo. `Button` dispara `Click` y permite modificar la etiqueta desde el controlador.
**Búsqueda** Label Button PerformClick actualizar etiqueta AcceptButton
**Para recordar** Asigna `Label.Text` al resolver el clic. `AcceptButton` vincula Enter con la acción principal del formulario.
**Referencia** https://learn.microsoft.com/en-us/dotnet/api/system.windows.forms.button.performclick?view=windowsdesktop-10.0
**Ver también** `windows-forms/form-eventos`, `windows-forms/textbox`

#### Actualizar la etiqueta desde un botón

**Clave** `label-button-proyecto`
**Objetivo** Escribe Revisar, selecciona Personal y Urgente, marca Completada y pulsa Mostrar tarea. La comprobación automatizada activa el clic real con `PerformClick`.
**Archivo** `WinForms/MainForm.cs`
**Proyecto** `windows-forms`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.
**Tipo de resultado** `proyecto`
**Resultado esperado** Aparece `Tarea: Revisar · Personal · Urgente · Completada`.

```bash
dotnet run --project WinForms.Checks/WinForms.Checks.csproj
```

### TextBox

**Clave** `textbox`
**Definición** `TextBox` captura texto editable. Su propiedad `Text` contiene la entrada que el formulario recibe.
**Búsqueda** TextBox Text MaxLength Trim validar entrada Windows Forms
**Para recordar** Aplica la validación en el controlador. En el ejercicio se recortan espacios y se devuelve el foco al campo vacío.
**Referencia** https://learn.microsoft.com/en-us/dotnet/desktop/winforms/controls/overview
**Ver también** `cadenas/trim`, `windows-forms/label-button`

#### Validar el título

**Clave** `textbox-proyecto`
**Objetivo** Deja el título vacío o escribe solo espacios y pulsa Mostrar tarea. Luego prueba con espacios alrededor de Revisar.
**Archivo** `WinForms/MainForm.cs`
**Proyecto** `windows-forms`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.
**Tipo de resultado** `proyecto`
**Resultado esperado** La primera acción muestra `Escribe un título.` y la segunda muestra el título `Revisar` en la etiqueta.

```bash
dotnet run --project WinForms.Checks/WinForms.Checks.csproj
```

### CheckBox y RadioButton

**Clave** `checkbox-radio`
**Definición** `CheckBox` guarda una selección independiente. Los `RadioButton` del mismo contenedor permiten elegir una opción del grupo.
**Búsqueda** CheckBox RadioButton Checked opciones excluyentes radio WinForms
**Para recordar** Agrupa los radios de prioridad en el mismo contenedor. El estado Completada sigue siendo una elección independiente.
**Referencia** https://learn.microsoft.com/en-us/dotnet/desktop/winforms/controls/overview
**Ver también** `windows-forms/label-button`

#### Elegir prioridad y estado

**Clave** `checkbox-radio-proyecto`
**Objetivo** Marca Urgente, elige Normal y vuelve a marcar Urgente. Activa Completada y comprueba que la prioridad conserva su valor.
**Archivo** `WinForms/MainForm.Designer.cs`
**Proyecto** `windows-forms`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.
**Tipo de resultado** `proyecto`
**Resultado esperado** Solo queda un radio de prioridad marcado. La verificación ejercita también el estado Pendiente.

```bash
dotnet run --project WinForms.Checks/WinForms.Checks.csproj
```

### ComboBox

**Clave** `combobox`
**Definición** `ComboBox` reúne varias opciones en una lista desplegable. `SelectedItem` indica la elección activa.
**Búsqueda** ComboBox SelectedItem SelectedIndex DropDownList categoría
**Para recordar** Usa `DropDownList` para escoger entre Trabajo y Personal. `SelectedIndex` define el valor inicial.
**Referencia** https://learn.microsoft.com/en-us/dotnet/desktop/winforms/controls/overview
**Ver también** `windows-forms/checkbox-radio`

#### Cambiar la categoría de la tarea

**Clave** `combobox-proyecto`
**Objetivo** Selecciona Personal y pulsa Mostrar tarea. Luego elige Trabajo y repite la operación con el mismo título.
**Archivo** `WinForms/MainForm.Designer.cs`
**Proyecto** `windows-forms`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.
**Tipo de resultado** `proyecto`
**Resultado esperado** El resumen usa la categoría seleccionada en cada clic.

```bash
dotnet run --project WinForms.Checks/WinForms.Checks.csproj
```

### Diseñador y propiedades

**Clave** `disenador`
**Definición** El diseñador visual edita las propiedades y la disposición de los controles. La inicialización pertenece a la clase parcial del formulario.
**Búsqueda** MainForm.Designer.cs InitializeComponent diseñador visual TabIndex Dock
**Para recordar** Configura aspecto, nombres y orden de teclado en el diseñador. Mantén la validación y las acciones en `MainForm.cs`.
**Referencia** https://learn.microsoft.com/en-us/dotnet/desktop/winforms/overview/
**Ver también** `clases-y-objetos/partial`, `windows-forms/form-eventos`

#### Abrir la vista Diseño en Visual Studio

**Clave** `disenador-proyecto`
**Objetivo** Abre WinForms.csproj en Visual Studio y elige Ver diseñador en MainForm.cs. Revisa el TabIndex de los campos y vuelve a ejecutar el ejercicio.
**Proyecto** `windows-forms`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.
**Tipo de resultado** `proyecto`
**Resultado esperado** Tab recorre título, categoría, prioridad, estado y botón en el orden de la ventana.

```bash
dotnet run --project WinForms/WinForms.csproj
```

## Arquitectura y despliegue

**Clave** `arquitectura-y-despliegue`

### Definición

**Clave** `definicion`
**Definición** La arquitectura organiza responsabilidades y dependencias. El despliegue dispone el ejecutable, su configuración y sus datos para que el servicio pueda recibir peticiones.
**Búsqueda** arquitectura aplicación .NET despliegue ASP.NET Core todo-web
**Para recordar** Sigue la petición desde MVC o la API hasta SQLite. El laboratorio de Compose empaqueta la misma aplicación.
**Referencia** https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures
**Ver también** `aspnet-core/definicion`, `acceso-a-datos/definicion`

#### Identificar el servicio y su base de datos

**Clave** `definicion-proyecto`
**Objetivo** Descomprime todo-deploy e inicia el servicio según el README. Ubica el proceso Kestrel, la ruta de salud y el directorio de datos.
**Archivo** `compose.yaml`
**Proyecto** `todo-deploy`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.
**Tipo de resultado** `proyecto`
**Resultado esperado** `GET /health` devuelve `200` y `ok` cuando el servicio termina de iniciar.

```bash
# Inicializa TODO_ANA_PASSWORD como indica el README.
docker compose up --build -d
curl -fsS http://127.0.0.1:5050/health
```

### Capas y dependencias

**Clave** `capas`
**Definición** Una capa agrupa una responsabilidad. En todo-web, los endpoints procesan HTTP, el servicio coordina las tareas y EF Core hace las consultas.
**Búsqueda** capas Todo.Core arquitectura n capas dependencias servicios EF Core
**Para recordar** El proyecto de dominio `Todo.Core` define tareas y reglas compartidas por la consola y el proyecto web.
**Referencia** https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures
**Ver también** `aspnet-core/di`, `acceso-a-datos/ef-core`

#### Seguir una tarea a través de las capas

**Clave** `capas-proyecto`
**Objetivo** Sigue la llamada desde el controlador al servicio de tareas. Ejecuta el caso que compara la vista y el JSON para el mismo usuario.
**Archivo** `Todo.Web/Services/TodoService.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución `todo-web`.
**Tipo de resultado** `proyecto`
**Resultado esperado** MVC y la API muestran las mismas tres tareas de Ana.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet test Todo.Web.slnx --no-restore --filter FullyQualifiedName~BothSurfacesListTheSameSeededTasks
```

### DTO, dominio y servicios

**Clave** `dominio`
**Definición** Un DTO expresa el contrato de entrada o salida. El dominio representa el estado y las reglas que la aplicación aplica alrededor de esos datos.
**Búsqueda** DTO CreateTodoDto entidad dominio servicio model binding
**Para recordar** El cliente aporta el título. El servidor obtiene el propietario de la sesión y lo aplica al guardar la entidad.
**Referencia** https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures
**Ver también** `aspnet-core/model-binding`, `aspnet-core/autorizacion`

#### Seguir un DTO desde HTTP hasta SQLite

**Clave** `dominio-proyecto`
**Objetivo** Compara CreateTodoDto con TodoItem y revisa el alta JSON con el cuerpo válido y con la propiedad adicional userId.
**Archivo** `Todo.Web/Models/CreateTodoDto.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución `todo-web`.
**Tipo de resultado** `proyecto`
**Resultado esperado** `POST` devuelve `201` para el DTO válido y `400` cuando aparece una propiedad no admitida.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet test Todo.Web.slnx --no-restore --filter 'FullyQualifiedName~JsonCreationReturnsLocation|FullyQualifiedName~InvalidJsonDoesNotCreateATask'
```

### Repositorios y límites

**Clave** `repositorios`
**Definición** Un repositorio define operaciones de acceso a los datos alrededor de una necesidad del dominio. Un filtro de propiedad reduce las filas que pueden usarse en esa operación.
**Búsqueda** repositorio repository acceso a datos límites OwnedTasks propiedad
**Para recordar** En todo-web, el servicio consulta directamente el contexto. `OwnedTasks` aplica la misma condición a cada operación.
**Referencia** https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures
**Ver también** `acceso-a-datos/consultas`, `aspnet-core/autorizacion`

#### Verificar el límite de propiedad

**Clave** `repositorios-proyecto`
**Objetivo** Sigue la consulta por ID de tarea y de propietario. Ejecuta la prueba que intenta operar sobre una tarea ajena.
**Archivo** `Todo.Web/Services/TodoService.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución `todo-web`.
**Tipo de resultado** `proyecto`
**Resultado esperado** La cuenta fuera del límite recibe `404` y la tarea permanece con sus datos originales.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet test Todo.Web.slnx --no-restore --filter FullyQualifiedName~AnEditorCannotRead
```

### DDD y bounded contexts

**Clave** `ddd`
**Definición** El diseño dirigido por el dominio organiza el software a partir del lenguaje y las reglas de una actividad. Un bounded context delimita dónde mantiene su significado un modelo.
**Búsqueda** DDD bounded context contexto delimitado lenguaje ubicuo modelo de dominio
**Para recordar** En el ejercicio, Identity administra credenciales y roles. El dominio de tareas administra títulos, prioridad y estado. El ID de la cuenta enlaza ambos modelos.
**Referencia** https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/identify-microservice-domain-model-boundaries
**Ver también** `aspnet-core/identity`, `arquitectura-y-despliegue/dominio`

#### Distinguir cuenta y propietario en el modelo

**Clave** `ddd-proyecto`
**Objetivo** Ubica User de Todo.Core y las tablas de Identity en el contexto EF. Traza la relación por ID y ejecuta la prueba de actualización de una base anterior.
**Archivo** `Todo.Web/Data/TodoDbContext.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución `todo-web`.
**Tipo de resultado** `proyecto`
**Resultado esperado** La cuenta de Luis conserva acceso a la tarea creada antes de incorporar Identity.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet test Todo.Web.slnx --no-restore --filter FullyQualifiedName~ExistingDatabaseUpgrades
```

### Monolito modular y microservicios

**Clave** `microservicios`
**Definición** Un monolito modular organiza componentes dentro de una unidad de despliegue. Los microservicios definen servicios que pueden desplegarse por separado.
**Búsqueda** microservicios monolito modular unidad de despliegue límites servicio
**Para recordar** todo-web tiene MVC y API en un proceso. Una separación por servicio añadiría contratos de red, coordinación y control de fallos.
**Referencia** https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures
**Ver también** `arquitectura-y-despliegue/ddd`, `arquitectura-y-despliegue/comunicacion`

#### Reconocer la unidad de despliegue del ejemplo

**Clave** `microservicios-proyecto`
**Objetivo** Inicia el laboratorio y revisa el servicio definido en Compose. Compara las rutas MVC y API dentro del mismo proceso.
**Archivo** `compose.yaml`
**Proyecto** `todo-deploy`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.
**Tipo de resultado** `proyecto`
**Resultado esperado** `docker compose ps` muestra el servicio `todo`. Ese proceso responde por ambas superficies HTTP.

```bash
# Inicializa TODO_ANA_PASSWORD como indica el README.
docker compose up --build -d
curl -fsS http://127.0.0.1:5050/health
docker compose ps
```

### Comunicación HTTP y mensajes

**Clave** `comunicacion`
**Definición** Una llamada HTTP devuelve una respuesta al solicitante. Con mensajería asíncrona, el emisor entrega un mensaje y el consumidor lo procesa con su propio ritmo.
**Búsqueda** HTTP mensajería asíncrona request response idempotencia consumidores
**Para recordar** El laboratorio usa HTTP. Con un consumidor de mensajes, el diseño debe contemplar reintentos y mensajes repetidos.
**Referencia** https://learn.microsoft.com/en-us/dotnet/architecture/microservices/architect-microservice-container-applications/communication-in-microservice-architecture
**Ver también** `aspnet-core/minimal-apis`, `arquitectura-y-despliegue/microservicios`

#### Inspeccionar una respuesta HTTP del servicio

**Clave** `comunicacion-proyecto`
**Objetivo** Entra como Ana y ejecuta el alta del README. Inspecciona estado, Location y cuerpo en la pestaña Red del navegador.
**Archivo** `Todo.Web/Program.cs`
**Proyecto** `todo-web`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET fijado en `global.json` y paquetes de la solución `todo-web`.
**Tipo de resultado** `proyecto`
**Resultado esperado** El alta devuelve `201`, la ruta del recurso en `Location` y el DTO de salida.

```bash
dotnet restore Todo.Web.slnx --locked-mode
dotnet test Todo.Web.slnx --no-restore --filter FullyQualifiedName~JsonCreationReturnsLocation
```

### Docker y publicación

**Clave** `docker`
**Definición** Una imagen reúne el binario publicado y su entorno de ejecución. Un build por etapas separa el SDK usado para compilar del runtime que inicia el servicio.
**Búsqueda** Dockerfile ASP.NET Core dotnet publish imagen multi stage APP_UID
**Para recordar** El SDK restaura y publica. La imagen final inicia la DLL con una cuenta sin privilegios de root.
**Referencia** https://learn.microsoft.com/en-us/dotnet/core/containers/publish-configuration
**Ver también** `arquitectura-y-despliegue/compose`, `aspnet-core/hosting`

#### Construir la imagen de todo-web

**Clave** `docker-proyecto`
**Objetivo** Desde el ZIP de todo-deploy, construye el servicio. Sigue COPY, dotnet restore y dotnet publish en el Dockerfile.
**Archivo** `Dockerfile`
**Proyecto** `todo-deploy`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.
**Tipo de resultado** `proyecto`
**Resultado esperado** Compose genera una imagen de la aplicación con el runtime ASP.NET Core.

```bash
docker compose build
```

### Compose y configuración

**Clave** `compose`
**Definición** Compose define el servicio, su entorno, los puertos y el volumen. Un volumen con nombre conserva archivos independientemente del contenedor que lo usa.
**Búsqueda** docker compose volumen SQLite todo-data force-recreate variables entorno
**Para recordar** Conserva la base y las claves de sesión en el volumen. Tras recrear el contenedor, el servicio vuelve a abrir los mismos archivos.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/security/data-protection/configuration/overview?view=aspnetcore-10.0
**Ver también** `arquitectura-y-despliegue/docker`, `acceso-a-datos/migraciones`

#### Recrear el contenedor y conservar SQLite

**Clave** `compose-proyecto`
**Objetivo** Inicia con la contraseña indicada en el README. Entra como Ana y crea una tarea. Quita la variable de la contraseña inicial y recrea el servicio.
**Archivo** `compose.yaml`
**Proyecto** `todo-deploy`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.
**Tipo de resultado** `proyecto`
**Resultado esperado** `GET /health` vuelve a devolver `200`. La sesión del navegador y la tarea se conservan tras recrear el contenedor.

```bash
unset TODO_ANA_PASSWORD
docker compose up -d --force-recreate
curl -i http://127.0.0.1:5050/health
```

### Kestrel y proxy inverso

**Clave** `proxy`
**Definición** Kestrel recibe las peticiones HTTP de la aplicación. Un proxy inverso puede actuar como punto de entrada y reenviar el tráfico después de terminar TLS.
**Búsqueda** Kestrel proxy inverso Forwarded Headers TLS KnownProxies
**Para recordar** El puerto de Compose está ligado a loopback. En un despliegue con proxy, acepta cabeceras de reenvío únicamente de intermediarios configurados.
**Referencia** https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/proxy-load-balancer?view=aspnetcore-10.0
**Ver también** `aspnet-core/hosting`, `arquitectura-y-despliegue/hosting`

#### Identificar el puerto expuesto en el ejercicio

**Clave** `proxy-proyecto`
**Objetivo** Con el servicio en ejecución, consulta el puerto publicado y el estado de salud. En la configuración ubica el puerto de Kestrel dentro del contenedor.
**Archivo** `compose.yaml`
**Proyecto** `todo-deploy`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.
**Tipo de resultado** `proyecto`
**Resultado esperado** El puerto `8080` de Kestrel se publica como `127.0.0.1:5050` por defecto.

```bash
docker compose port todo 8080
curl -i http://127.0.0.1:5050/health
```

### Azure y otros destinos

**Clave** `hosting`
**Definición** Un servicio de hosting administra el entorno donde corre ASP.NET Core. El destino determina cómo se suministran la configuración, el almacenamiento, las claves y el tráfico HTTPS.
**Búsqueda** Azure App Service hosting ASP.NET Core servicio administrado publicación
**Para recordar** Identifica qué datos requieren almacenamiento duradero antes de elegir el destino. El ejercicio verificable se ejecuta en Compose local.
**Referencia** https://learn.microsoft.com/en-us/azure/app-service/quickstart-dotnetcore
**Ver también** `arquitectura-y-despliegue/compose`, `arquitectura-y-despliegue/proxy`

#### Preparar el ejercicio antes de elegir un destino

**Clave** `hosting-proyecto`
**Objetivo** Arranca la imagen localmente. Para App Service, sigue la referencia de publicación con tu propia suscripción y adapta persistencia, TLS y credenciales.
**Proyecto** `todo-deploy`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** Docker Engine, Compose v2 y acceso a las imágenes base y a NuGet para la primera compilación.
**Tipo de resultado** `proyecto`
**Resultado esperado** En local responde `200`. Azure queda como receta externa sin verificación en una suscripción.

```bash
# Inicializa TODO_ANA_PASSWORD como indica el README.
docker compose up --build -d
curl -fsS http://127.0.0.1:5050/health
```

## Versiones del lenguaje

**Clave** `versiones`

### Definición

**Clave** `definicion`
**Definición** La versión de C# determina qué sintaxis acepta el compilador. El SDK incluye las herramientas de compilación y el TFM indica las bibliotecas y el runtime de destino.
**Búsqueda** C# 14 C# 15 .NET 10 .NET 11 net10.0 net11.0 LangVersion SDK TFM
**Para recordar** La base de los ejercicios usa C# 14 y .NET 10 LTS. Los ejemplos marcados como C# 15 usan el SDK .NET 11.0.101 y proyectos independientes.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-versioning
**Ver también** `proyectos-y-paquetes/sdk`, `versiones/compatibilidad`

#### Leer el destino del proyecto base

**Clave** `leer-destino-base`
**Objetivo** Compara el TFM de Ejemplo.csproj con el nombre que devuelve el runtime para el ensamblado.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**C# mínimo** `9.0`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET 10.0.405 fijado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":".NETCoreApp,Version=v10.0\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(AppContext.TargetFrameworkName);
```

```bash
dotnet run --project Ejemplo.csproj
```

### Compatibilidad y migración

**Clave** `compatibilidad`
**Definición** Comprobar compatibilidad implica distinguir la versión del SDK, el conjunto de características permitido por LangVersion y el destino de ejecución del proyecto.
**Búsqueda** compatibilidad migración #error version CS8304 global.json LangVersion
**Para recordar** Fija el SDK en global.json y comprueba las API del TFM. `#error version` imprime qué versión de C# ha seleccionado realmente el compilador.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/configure-language-version
**Ver también** `versiones/definicion`, `proyectos-y-paquetes/versionado`

#### Consultar la versión que seleccionó el compilador

**Clave** `consultar-version-compilador`
**Objetivo** Compila el proyecto y revisa el diagnóstico intencional `CS8304`. El mensaje incluye la versión del compilador y el modo C# 14.0.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**C# mínimo** `9.0`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET 10.0.405 fijado en global.json.
**Tipo de resultado** `diagnostico`
**Resultado esperado** {"id":"CS8304","severity":"error","line":1}

```csharp
#error version
System.Console.WriteLine("Versión comprobada");
```

```bash
dotnet --version
dotnet build Ejemplo.csproj
```

### C# 15 — collection expression arguments

**Clave** `collection-arguments`
**Definición** Una expresión de colección puede empezar con `with(...)` para pasar argumentos al mecanismo que crea la colección.
**Búsqueda** collection expression arguments with HashSet comparador capacidad C# 15
**Para recordar** Los argumentos de `with` configuran la colección y los elementos siguientes aportan sus valores. En C# 14 puedes pasar el comparador al constructor de HashSet y usar un inicializador.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/proposals/csharp-15.0/collection-expression-arguments
**Ver también** `colecciones/hashset`, `versiones/compatibilidad`

#### Crear un conjunto con un comparador explícito

**Clave** `crear-conjunto-con-comparador`
**Objetivo** Usa un comparador ordinal que ignore mayúsculas. Comprueba cuántos códigos distintos quedan y consulta un código escrito en otra combinación.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**C# mínimo** `15.0`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET 11.0.101 fijado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"2\nTrue\n","stderr":"","status":0}

```csharp
using System;
using System.Collections.Generic;

HashSet<string> codigos = [with(StringComparer.OrdinalIgnoreCase), "QRO", "qro", "MEX"];
Console.WriteLine(codigos.Count);
Console.WriteLine(codigos.Contains("mex"));
```

```bash
dotnet run --project Ejemplo.csproj
```

### C# 15 — union types

**Clave** `union-types`
**Definición** Una unión permite representar un valor que pertenece a uno de varios tipos de caso. La declaración `union` crea las conversiones desde esos tipos.
**Búsqueda** union types tipos unión switch exhaustivo conversión IUnion C# 15
**Para recordar** Un `switch` puede reconocer el tipo contenido en la unión. Si el contenido puede ser nulo, incluye ese caso. C# 14 rechaza la declaración `union` y permite modelar la alternativa con records y una jerarquía convencional.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/union
**Ver también** `versiones/closed-hierarchies`, `tipos-definidos/record-struct`

#### Representar una lectura o un error

**Clave** `representar-lectura`
**Objetivo** Convierte cada resultado a la misma unión. Usa patrones para extraer el valor de una medición o el motivo del error.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**C# mínimo** `15.0`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET 11.0.101 fijado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Lectura 24\nError Sin señal\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Mostrar(new Medicion(24)));
Console.WriteLine(Mostrar(new ErrorLectura("Sin señal")));

static string Mostrar(Resultado resultado) => resultado switch
{
    Medicion(var valor) => $"Lectura {valor}",
    ErrorLectura(var motivo) => $"Error {motivo}"
};

public readonly record struct Medicion(int Valor);
public sealed record class ErrorLectura(string Motivo);
public union Resultado(Medicion, ErrorLectura);
```

```bash
dotnet run --project Ejemplo.csproj
```

### C# 15 — closed hierarchies

**Clave** `closed-hierarchies`
**Definición** Una clase marcada con `closed` es abstracta y sus descendientes directos se declaran en su mismo ensamblado.
**Búsqueda** closed hierarchies clase cerrada switch exhaustividad descendientes C# 15
**Para recordar** Un switch que cubre todos los descendientes directos puede ser exhaustivo. La restricción es directa. Si un descendiente queda abierto, puede admitir otras subclases.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/patterns#closed-hierarchy-patterns
**Ver también** `versiones/union-types`, `herencia-e-interfaces/herencia`

#### Cubrir los estados de una clase cerrada

**Clave** `describir-estados-cerrados`
**Objetivo** Ejecuta las dos ramas. Agrega otro descendiente directo y recompila para comprobar qué ocurre si el switch queda incompleto.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**C# mínimo** `15.0`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET 11.0.101 fijado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Pendiente 7\nEnviado 7\n","stderr":"","status":0}

```csharp
using System;

Console.WriteLine(Mostrar(new Pendiente(7)));
Console.WriteLine(Mostrar(new Enviado(7)));

static string Mostrar(Pedido pedido) => pedido switch
{
    Pendiente(var id) => $"Pendiente {id}",
    Enviado(var id) => $"Enviado {id}"
};

public closed record class Pedido;
public sealed record class Pendiente(int Id) : Pedido;
public sealed record class Enviado(int Id) : Pedido;
```

```bash
dotnet run --project Ejemplo.csproj
```

### C# 15 — extension indexers

**Clave** `extension-indexers`
**Definición** Un bloque `extension` puede declarar un indexador de instancia para otro tipo. El receptor debe tener nombre para usarse en el cuerpo del indexador.
**Búsqueda** extension indexers indexador extensión receiver this C# 15
**Para recordar** Se llama al indexador con `receptor[indice]`. Un método de extensión o un indexador en el tipo original son opciones en C# 14.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/proposals/csharp-15.0/extension-indexers
**Ver también** `clases-y-objetos/indexadores`, `delegados-y-eventos/extension-blocks`

#### Indexar una agenda desde un bloque de extensión

**Clave** `indexar-agenda`
**Objetivo** Accede al índice 1 por medio de la extensión. El bloque delega la lectura al arreglo de entradas de la agenda.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**C# mínimo** `15.0`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET 11.0.101 fijado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"Probar\n","stderr":"","status":0}

```csharp
using System;

var agenda = new Agenda(["Leer", "Probar", "Anotar"]);
Console.WriteLine(agenda[1]);

public sealed record Agenda(string[] Entradas);

public static class ExtensionesAgenda
{
    extension(Agenda agenda)
    {
        public string this[int indice] => agenda.Entradas[indice];
    }
}
```

```bash
dotnet run --project Ejemplo.csproj
```

### C# 15 — labeled break y continue

**Clave** `labeled-control`
**Definición** `break etiqueta` sale de un bucle o switch exterior identificado por un nombre. `continue etiqueta` avanza a la siguiente iteración del bucle exterior nombrado.
**Búsqueda** labeled break labeled continue etiqueta bucles anidados C# 15
**Para recordar** Coloca la etiqueta directamente en la estructura de control. En C# 14, un método auxiliar con retorno anticipado permite trasladar parte de este control fuera del bucle.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/proposals/csharp-15.0/labeled-break-continue
**Ver también** `control-de-flujo/break-continue`, `versiones/compatibilidad`

#### Saltar o terminar un lote desde el bucle interior

**Clave** `saltar-lotes`
**Objetivo** Salta al lote siguiente al encontrar un negativo y termina el recorrido completo al leer cero. Suma los valores que ya se procesaron.
**Archivo** `Program.cs`
**Proyecto** `Ejemplo.csproj`
**C# mínimo** `15.0`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET 11.0.101 fijado en global.json.
**Tipo de resultado** `salida`
**Resultado esperado** {"stdout":"14\n","stderr":"","status":0}

```csharp
using System;

int[][] lotes = [[2, -1, 9], [3, 4], [5, 0, 7], [11]];
int total = 0;

recorrido: foreach (int[] lote in lotes)
{
    foreach (int valor in lote)
    {
        if (valor < 0) continue recorrido;
        if (valor == 0) break recorrido;
        total += valor;
    }
}

Console.WriteLine(total);
```

```bash
dotnet run --project Ejemplo.csproj
```

### C# 15 — static interface members

**Clave** `static-interface-members`
**Definición** C# 15 permite declarar y llamar miembros estáticos no virtuales de una interfaz aunque el destino carezca de soporte para implementaciones predeterminadas de interfaz.
**Búsqueda** static interface members static no virtual netstandard2.0 CS9327 CS8652 C# 15
**Para recordar** El ejemplo coloca un método estático concreto en una biblioteca netstandard2.0 y lo invoca desde .NET 11. Los miembros static abstract y static virtual siguen sujetos a sus propios requisitos de runtime.
**Referencia** https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/interface#static-interface-members-and-runtime-support
**Ver también** `herencia-e-interfaces/interface`, `versiones/compatibilidad`

#### Consumir un método estático de una biblioteca netstandard2.0

**Clave** `consumir-metodo-estatico-compatibilidad`
**Objetivo** Compila y ejecuta App. Después compila solo Medidas con C# 14 y conserva netstandard2.0 para aislar el cambio de compatibilidad.
**Archivo** `Medidas/IMedicion.cs`
**Proyecto** `interfaces-estaticas`
**C# mínimo** `15.0`
**Perfil** `csharp`
**Modo** `local`
**Requisitos** SDK .NET 11.0.101 fijado en global.json. La primera restauración descarga las referencias fijadas de .NET Standard 2.0.
**Tipo de resultado** `proyecto`
**Resultado esperado** App imprime `240`. Al compilar con C# 14 y destino netstandard2.0, el SDK 11.0.101 emite `CS9327` y el 10.0.405 emite `CS8652`.

```bash
dotnet restore App/App.csproj
dotnet run --project App/App.csproj --no-restore
dotnet build Medidas/Medidas.csproj --no-restore -t:Rebuild -p:LangVersion=14.0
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
- [Proyectos y soluciones de .NET](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-sln)
- [Referencias de NuGet y archivo de bloqueo](https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files)
- [Pruebas con .NET y xUnit](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-csharp-with-xunit)
- [Reflexión en .NET](https://learn.microsoft.com/en-us/dotnet/fundamentals/reflection/overview)
- [Análisis sintáctico con Roslyn](https://learn.microsoft.com/en-us/dotnet/csharp/roslyn-sdk/get-started/syntax-analysis)
- [Uso de Span y Memory](https://learn.microsoft.com/en-us/dotnet/standard/memory-and-spans/)
- [Carga de bibliotecas nativas](https://learn.microsoft.com/en-us/dotnet/standard/native-interop/cross-platform)
- [Publicación con Native AOT](https://learn.microsoft.com/en-us/dotnet/core/deploying/native-aot/)
- [Introducción a ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/?view=aspnetcore-10.0)
- [Validación en ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/validation?view=aspnetcore-10.0)
- [Pruebas de integración en ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0)
- [Proveedor SQLite de EF Core](https://learn.microsoft.com/en-us/ef/core/providers/sqlite/)
- [Aplicar migraciones de EF Core](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/applying)
- [Parámetros de Microsoft.Data.SqlClient](https://learn.microsoft.com/en-us/sql/connect/ado-net/configure-parameters)
