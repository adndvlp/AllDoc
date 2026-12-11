# Laboratorio de Roslyn

Usa el SDK .NET 10.0.405 indicado en `global.json`. Los proyectos toman Roslyn del SDK fijado mediante `MSBuildBinPath`. Este ejemplo usa el compilador de ese SDK como host del generador y del analizador.

```sh
dotnet run --project RoslynLab.csproj
```

```text
Métodos: Contar
Diagnóstico: CS1002
Etiqueta generada: tareas
```

`Program.cs` analiza dos cadenas como código fuente. La segunda omite un punto y coma a propósito. `GeneradorEtiqueta` agrega el archivo `Etiquetas.g.cs` durante la compilación, por lo que el programa puede usar `Etiquetas.Texto`.

Para observar el analizador, agrega al final de `Program.cs` el tipo `class Prueba { public void Temporal() {} }` y ejecuta `dotnet build RoslynLab.csproj`. Debe aparecer la advertencia `ALLDOC001` en el nombre `Temporal`. Cambiarlo a `Registrar` elimina la advertencia.
