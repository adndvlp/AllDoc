# Métodos estáticos de interfaz en .NET Standard 2.0

Descomprime el ZIP y abre una terminal en esta carpeta con el SDK .NET 11.0.101. `App` ejecuta sobre .NET 11 y llama al método estático de `IMedicion`, declarado en la biblioteca `Medidas` de destino `netstandard2.0`.

```sh
dotnet restore App/App.csproj
dotnet build App/App.csproj --no-restore
dotnet run --project App/App.csproj --no-build
```

El programa imprime `240` al convertir 24 centímetros a milímetros. La restauración inicial de la biblioteca usa las referencias fijadas de .NET Standard 2.0 desde NuGet.

Compara el mismo código y destino al limitar el lenguaje a C# 14. Con el SDK .NET 11.0.101, la biblioteca informa `CS9327` en el miembro estático. Con el SDK .NET 10.0.405, el compilador informa `CS8652` porque esa característica aún está marcada como preliminar en ese compilador.

```sh
dotnet build Medidas/Medidas.csproj --no-restore -t:Rebuild -p:LangVersion=14.0
```

C# 15 permite el método estático concreto en una interfaz incluso cuando el destino carece de soporte para implementaciones predeterminadas de interfaz. El cambio se aplica a miembros estáticos no virtuales. Los miembros de instancia con implementación predeterminada y los miembros `static abstract` o `static virtual` conservan sus requisitos de runtime. [Miembros estáticos de interfaz](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/interface#static-interface-members-and-runtime-support)
