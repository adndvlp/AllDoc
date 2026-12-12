# todo-web

Ejercicio local de ASP.NET Core y EF Core para el SDK .NET 10.0.405. La vista MVC y la API JSON comparten el dominio de `todo-console`. SQLite conserva los cambios del usuario de ejemplo después de reiniciar el proceso.

Desde esta carpeta, restaura y compila los proyectos. La primera restauración requiere acceso a NuGet o una caché con las dependencias fijadas.

```sh
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

El servidor aplica la migración inicial y crea el archivo `Todo.Web/todo.db`. Para aplicar la migración por CLI, restaura la herramienta y ejecuta el comando desde `Todo.Web`.

```sh
cd Todo.Web
dotnet tool restore
dotnet ef database update
```

Abre `http://127.0.0.1:5050/todo` para ver, agregar y completar tareas en la vista MVC. En otra terminal, prueba la API. Ejecuta los cambios sobre la tarea `7` después del primer alta de una base nueva.

```sh
curl -i http://127.0.0.1:5050/health
curl -i http://127.0.0.1:5050/api/todo
curl -i http://127.0.0.1:5050/api/todo/1
curl -i http://127.0.0.1:5050/api/todo/99
curl -i -H 'Content-Type: application/json' --data '{"title":"Preparar informe"}' http://127.0.0.1:5050/api/todo
curl -i -X PUT -H 'Content-Type: application/json' --data '{"title":"Informe listo","isDone":true}' http://127.0.0.1:5050/api/todo/7
curl -i -X DELETE http://127.0.0.1:5050/api/todo/7
curl -i -H 'Content-Type: application/json' --data '{"title":" "}' http://127.0.0.1:5050/api/todo
```

Salud y consultas válidas devuelven `200`. La semilla de Ana contiene las tareas `1`, `2` y `3`. Un recurso ausente devuelve `404`. El primer alta devuelve `201`, una cabecera `Location: /api/todo/7` y la tarea creada. `PUT` y `DELETE` devuelven `204` cuando actualizan o borran una fila. Un título inválido devuelve `400` con errores de validación. En MVC el formulario válido redirige al listado y el inválido se vuelve a mostrar con los errores.

El contrato de alta JSON recibe `title` con hasta 120 caracteres. `PUT` también recibe `isDone`. Para cambiar la base o los datos visibles, edita `Todo.Web/appsettings.json` y reinicia. `ConnectionStrings:Todo` indica el archivo SQLite. `Todo:DemoUserId` acepta `1` para Ana, `2` para Luis y `3` para Eva. `Todo:Heading` controla el título y `Logging:LogLevel` controla los mensajes registrados.

Ejecuta las pruebas desde la raíz de la solución. Cada caso usa su propio archivo SQLite temporal. El caso de reinicio conserva el mismo archivo entre ambos hosts.

```sh
dotnet test Todo.Web.slnx --no-build --no-restore
```

En un checkout de AllDoc, `Todo.Web` referencia el proyecto de dominio de `todo-console`. El ZIP incluye los mismos archivos de `Todo.Core` para poder compilar la aplicación descomprimida.
