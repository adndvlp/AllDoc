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
**Ver también** `control-de-flujo/foreach`, `metodos/firma`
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
