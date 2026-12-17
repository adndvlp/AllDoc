---
titulo: OperationalError y desconexiones
orden: 90
busqueda:
  - OperationalError y desconexiones
  - Tratar un fallo de conexión
  - Errores y recuperación
plantilla: curso
---

## Explicación

Un fallo de red, servidor no disponible o autenticación fallida puede impedir abrir o seguir usando una sesión.

## Ejemplo [1] · Tratar un fallo de conexión

```python
try:
    with psycopg.connect(DSN, connect_timeout=3) as c:
        print(c.execute("SELECT 1").fetchone())
except psycopg.OperationalError:
    print("No se pudo consultar el servidor")
```

Comprobar el estado y abrir una conexión nueva cuando la anterior esté rota.

### Resultado

`(1,)` si el servidor está disponible, o el mensaje de fallo.

## Para recordar

Comprobar el estado y abrir una conexión nueva cuando la anterior esté rota.

## Nota

No asumir que todo OperationalError sea transitorio.
