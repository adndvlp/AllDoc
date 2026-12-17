---
titulo: Variables de entorno
orden: 40
busqueda:
  - os.getenv
  - .env
  - password
  - secretos
plantilla: curso
---

## Explicación

Lee credenciales de fuera del código para no incrustarlas en repositorios.

## Ejemplo [1] · Verificar la presencia de credenciales

```python
import os
print("MYSQL_USER" in os.environ, "MYSQL_PASSWORD" in os.environ)
```

### Resultado

True True con la preparación indicada.

## Para recordar

No imprimas ni registres contraseñas.

## Nota

Un archivo .env requiere cargarlo explícitamente, por ejemplo con python-dotenv; no es automático.
