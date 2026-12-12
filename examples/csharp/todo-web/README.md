# todo-web

Ejercicio local de ASP.NET Core, Identity y EF Core para el SDK .NET 10.0.405. MVC y la API JSON comparten el dominio de `todo-console` y el mismo archivo SQLite.

## Iniciar el ejercicio

Restaura y compila desde la raíz de la solución. La primera restauración requiere acceso a NuGet o una caché con las dependencias fijadas.

```sh
dotnet restore Todo.Web.slnx --locked-mode
dotnet build Todo.Web.slnx --no-restore
```

En Bash o Zsh, escribe una contraseña de práctica con al menos 12 caracteres, mayúscula, minúscula, dígito y símbolo.

```sh
read -rs Todo__Passwords__Ana
export Todo__Passwords__Ana
dotnet run --project Todo.Web/Todo.Web.csproj --no-build --no-launch-profile
```

Abre `http://127.0.0.1:5050/cuenta/entrar` e inicia sesión como **Ana**. El servidor usa `Todo__Passwords__Ana` para crear la cuenta la primera vez. Identity guarda su hash en SQLite. En los siguientes arranques puedes omitir esa variable. Para practicar con las otras cuentas, inicializa `Todo__Passwords__Luis` y `Todo__Passwords__Eva` de la misma forma antes de iniciar.

| Cuenta | Rol | Tareas iniciales | Acceso |
| --- | --- | --- | --- |
| Ana | Editor | 1, 2 y 3 | Leer y modificar sus propias tareas |
| Luis | Editor | 4, 5 y 6 | Leer y modificar sus propias tareas |
| Eva | Lector | Ninguna | Consultar su propio listado |

La aplicación aplica `InitialCreate` y `AddIdentity` en `Todo.Web/todo.db`. Una base de la versión anterior conserva las tareas y sus propietarios. `ConnectionStrings:Todo` indica el archivo SQLite. `Todo:Heading` configura el título y `Logging:LogLevel` controla los mensajes registrados. El proyecto escucha en loopback por defecto y guarda las claves de sesión en `Todo.Web/.keys`.

Para aplicar las migraciones por CLI, usa la herramienta fijada en el proyecto.

```sh
cd Todo.Web
dotnet tool restore
dotnet ef database update
```

## Probar la API

`GET /health` es público. La API responde `401` si falta la sesión y `403` si el rol carece de permiso de escritura. Una tarea ausente o de otra cuenta devuelve `404`. Las escrituras requieren el token antiforgery de la sesión y devuelven `400` si el token o la entrada son inválidos. El DTO acepta `title` de hasta 120 caracteres y `PUT` también acepta `isDone`. El servidor toma el propietario de la sesión.

Con el listado abierto como Ana, ejecuta este ejemplo en la consola del navegador en el mismo origen. Crea, consulta, modifica y borra la tarea recién creada usando `Location`.

```js
const response = await fetch('/api/todo/antiforgery');
const {requestToken} = await response.json();
const headers = {
  'Content-Type': 'application/json',
  'X-Todo-Antiforgery': requestToken,
};
const created = await fetch('/api/todo', {
  method: 'POST', headers, body: JSON.stringify({title: 'Preparar informe'}),
});
const taskUrl = created.headers.get('Location');
const item = await fetch(taskUrl);
const updated = await fetch(taskUrl, {
  method: 'PUT', headers, body: JSON.stringify({title: 'Informe listo', isDone: true}),
});
const deleted = await fetch(taskUrl, {method: 'DELETE', headers});
const absent = await fetch(taskUrl);
console.log([created.status, item.status, updated.status, deleted.status, absent.status]);
// [201, 200, 204, 204, 404]
```

## Ejecutar las pruebas

La solución tiene 24 casos. Cada caso usa su propio archivo SQLite temporal y las pruebas HTTP crean cuentas con contraseñas generadas. El caso de reinicio conserva el archivo entre ambos hosts.

```sh
dotnet test Todo.Web.slnx --no-build --no-restore
```

En un checkout de AllDoc, `Todo.Web` referencia el proyecto de dominio de `todo-console`. El ZIP incluye los mismos archivos de `Todo.Core` para compilar la aplicación descomprimida.
