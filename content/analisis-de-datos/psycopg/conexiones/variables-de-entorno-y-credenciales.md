---
titulo: Variables de entorno y credenciales
orden: 40
busqueda:
  - Variables de entorno y credenciales
  - Comprobar que se configuró una base
  - Conexiones
plantilla: curso
---

## Explicación

libpq puede leer sus parámetros de conexión del entorno, y Python puede recibir una URL de un gestor de secretos.

## Ejemplo [1] · Comprobar que se configuró una base

```python
import os
print(bool(os.getenv("DATABASE_URL") or os.getenv("PGDATABASE")))
```

No escribir contraseñas en repositorios ni imprimir DSN con secretos.

### Resultado

`True` si existe alguna de esas configuraciones.

## Para recordar

No escribir contraseñas en repositorios ni imprimir DSN con secretos.

## Nota

Preferir un gestor de secretos o archivo de contraseñas protegido; `PGPASSWORD` puede quedar expuesta en algunos entornos.
