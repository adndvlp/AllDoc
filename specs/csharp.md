# C#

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

## Fuentes

- [Tipos de C# en Microsoft Learn](https://learn.microsoft.com/es-es/dotnet/csharp/fundamentals/types/)
- [Referencias anulables en Microsoft Learn](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/builtin-types/nullable-reference-types)
- [Advertencias de nulabilidad y CS8602](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/compiler-messages/nullable-warnings)
- [Versiones de C# y .NET](https://learn.microsoft.com/es-es/dotnet/csharp/language-reference/language-versioning)
