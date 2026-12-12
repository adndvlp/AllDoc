# todo-deploy

Ejercicio local con Docker Engine y Compose v2. Descomprime el ZIP completo. La carpeta `todo-web/` del ZIP contiene el mismo proyecto y lockfiles que utiliza el laboratorio de ASP.NET Core.

## Iniciar

En Bash o Zsh, elige una contraseña de práctica con al menos 12 caracteres, mayúscula, minúscula, dígito y símbolo. Escríbela cuando el comando espere.

```sh
read -rs TODO_ANA_PASSWORD
export TODO_ANA_PASSWORD
docker compose up --build -d
curl -fsS http://127.0.0.1:5050/health
```

Cuando el host termine de iniciar, `GET /health` devuelve `200` y el cuerpo `ok`. Abre `http://127.0.0.1:5050/cuenta/entrar` e inicia sesión como Ana. Crea una tarea desde el listado.

## Recrear y conservar la tarea

```sh
unset TODO_ANA_PASSWORD
docker compose up -d --force-recreate
curl -fsS http://127.0.0.1:5050/health
```

Vuelve al listado en el mismo navegador. La cuenta y la tarea siguen en el archivo SQLite del volumen `todo-data`. El volumen también conserva las claves de Data Protection para que Kestrel pueda seguir leyendo la cookie de sesión al cambiar de contenedor. El puerto se publica en `127.0.0.1`. Puedes cambiarlo con `TODO_PORT`.

Para detener el ejercicio y conservar el volumen, usa `docker compose down`. La opción `--volumes` también borra las cuentas y tareas del ejercicio.

## Referencias para otros destinos

El proyecto sirve HTTP localmente. Un despliegue externo requiere configurar TLS en el punto de entrada, cabeceras de reenvío de proxies conocidos, persistencia de datos y claves y aprovisionamiento de credenciales en el destino. Azure App Service se documenta como ruta de lectura. La verificación del ejercicio usa Docker Compose local. [Proxy inverso con ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/proxy-load-balancer?view=aspnetcore-10.0) · [Azure App Service](https://learn.microsoft.com/en-us/azure/app-service/quickstart-dotnetcore)
