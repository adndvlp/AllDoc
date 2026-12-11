# todo-console

Solución de práctica para C# 14 y SDK .NET 10.0.405. `Todo.Core` contiene los modelos, la semilla y el servicio en memoria. `Todo.Console` presenta el informe. `Todo.Tests` comprueba el dominio con xUnit. El primer restore necesita acceso a NuGet o una caché con los paquetes fijados.

Abre una terminal en esta carpeta y ejecuta:

```sh
dotnet --version
dotnet restore Todo.slnx --locked-mode
dotnet build Todo.slnx --no-restore
dotnet run --project Todo.Console/Todo.Console.csproj --no-build
dotnet test Todo.slnx --no-build --no-restore
```

```text
Pendientes: 1,3,4,6
Ana: 2 pendientes
Luis: 2 pendientes
Eva: 0 pendientes
Vencidas: 1
Horas pendientes: 9.5
Prioridad High: 3
Por vencimiento: 1,3,6,4
```

Ejecuta `dotnet run --project Todo.Console/Todo.Console.csproj --no-build -- 1` para el informe de Ana. Los IDs 2 y 3 corresponden a Luis y Eva. El servicio limita las lecturas y los cambios al propietario indicado. La consola recorre los tres usuarios de la semilla para mostrar el informe general. La fecha de referencia es fija, el 15 de enero de 2026 a las 12:00 UTC. Cada proceso empieza con las seis tareas originales.

Las pruebas usan el SDK fijado y los paquetes de la plantilla xUnit de .NET 10 con versiones exactas. Cubren altas, cambios, propietarios, IDs duplicados, fichas ausentes, tablero vacío, vencimientos y cancelación. Para actualizar un paquete deliberadamente, modifica la referencia, ejecuta `dotnet restore Todo.slnx --force-evaluate` y revisa los cambios de los archivos de bloqueo.

Para publicar el ejecutable y sus archivos de soporte:

```sh
dotnet publish Todo.Console/Todo.Console.csproj -c Release --no-restore -o publicado
dotnet publicado/Todo.Console.dll --configuracion
```

La última orden imprime `Release`. Para depurar, ejecuta una compilación Debug, abre `Todo.slnx` y coloca un punto de interrupción en `GetPendingReport`. Con el argumento `1` se recibe `ownerId = 1`.

`dotnet run --file tools/ContarTareas.cs -- Leer Revisar` ejecuta una aplicación de archivo único e imprime `Tareas indicadas: 2`.
