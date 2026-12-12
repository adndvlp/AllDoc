# ADO.NET con SQL Server

Ejemplo de C# 14 para el SDK fijado en `global.json` y `Microsoft.Data.SqlClient` 6.1.8. Usa una base vacía de SQL Server para practicar. El programa instala sus propias tablas y carga una proyección de la semilla de tareas con identificador, propietario, título y estado.

Configura `ALLDOC_TODO_SQLSERVER_CONNECTION_STRING` en tu terminal con la cadena del motor de práctica y el nombre de la base en el campo `Database`. El usuario de esa conexión necesita permisos para crear las tablas del ejercicio y consultar y modificar sus filas. Usa credenciales de prueba ajenas al código. Si el motor local usa un certificado autofirmado, la variante de CI usa `TrustServerCertificate=True` dentro del entorno efímero de pruebas.

```sh
dotnet restore AdoSqlServer.csproj --locked-mode
dotnet build AdoSqlServer.csproj --no-restore
dotnet run --project AdoSqlServer.csproj --no-build
```

```text
Conexión: SQL Server
Ana: 1,2,3
Título guardado: Preparar reunión de O'Brien
Actualización: completada
Eliminación: confirmada
Tareas dentro de la transacción: 4
Tareas después de revertir: 3
```

`TodoCommands.cs` enlaza el título, el propietario y el ID con parámetros tipados. El ejercicio crea, lee, actualiza y borra una fila propia, y confirma la unidad de trabajo. Una segunda transacción inserta una tarea temporal y la revierte. Puedes repetir la ejecución y la semilla conserva sus IDs. SQL Server puede avanzar el contador de identidad incluso cuando se revierte una inserción.
