# todo-web

Ejercicio local de ASP.NET Core para el SDK .NET 10.0.405. La vista MVC y la API JSON usan el mismo servicio con el dominio de `todo-console`. Se muestran las tareas de un usuario de ejemplo fijado por la aplicación. Los cambios duran hasta que se reinicia el proceso.

Desde esta carpeta, restaura y compila los proyectos. La primera restauración requiere acceso a NuGet o una caché con las dependencias fijadas.

```sh
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

Abre `http://127.0.0.1:5050/todo` para ver y agregar tareas en la vista MVC. En otra terminal, prueba la API.

```sh
curl -i http://127.0.0.1:5050/health
curl -i http://127.0.0.1:5050/api/todo
curl -i http://127.0.0.1:5050/api/todo/1
curl -i http://127.0.0.1:5050/api/todo/99
curl -i -H 'Content-Type: application/json' --data '{"title":"Preparar informe"}' http://127.0.0.1:5050/api/todo
curl -i -H 'Content-Type: application/json' --data '{"title":" "}' http://127.0.0.1:5050/api/todo
```

Salud y consultas válidas devuelven `200`. La semilla de Ana contiene las tareas `1`, `2` y `3`. Un recurso ausente devuelve `404`. El primer alta devuelve `201`, una cabecera `Location: /api/todo/7` y la tarea creada. Un título inválido devuelve `400` con errores de validación. En MVC el formulario válido redirige al listado y el inválido se vuelve a mostrar con los errores.

El contrato de alta JSON recibe `title` con hasta 120 caracteres. Para cambiar los datos visibles del ejercicio, edita `Todo.Web/appsettings.json` y reinicia. `Todo:DemoUserId` acepta `1` para Ana, `2` para Luis y `3` para Eva. `Todo:Heading` controla el título y `Logging:LogLevel` controla los mensajes registrados.

Ejecuta las pruebas HTTP con la app configurada en el host de pruebas de ASP.NET Core.

```sh
dotnet test Todo.Web.slnx --no-build --no-restore
```

En un checkout de AllDoc, `Todo.Web` referencia el proyecto de dominio de `todo-console`. El ZIP incluye los mismos archivos de `Todo.Core` para poder compilar la aplicación descomprimida.
