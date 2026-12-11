# P/Invoke con una biblioteca C

Usa el SDK .NET 10.0.405 y el compilador C del equipo. En macOS, instala las herramientas de línea de comandos de Xcode. En Linux, instala un compilador que exponga `cc`. En Windows, usa la terminal de desarrollo de Visual Studio con C++ y `cl` para la misma arquitectura que .NET.

```sh
dotnet run --project NativeInterop.csproj
```

El proyecto compila `native/sum.c` y deja la biblioteca junto a `NativeInterop.dll`. En macOS se genera `liballdoc_sum.dylib`, en Linux `liballdoc_sum.so` y en Windows `alldoc_sum.dll`. El programa llama a la función exportada y muestra `2 + 3 = 5`.

La firma C usa dos enteros de 32 bits y devuelve un entero del mismo tamaño. En C# corresponden a `int`. La biblioteca y el proceso deben usar la misma arquitectura.
