---
titulo: max_lifetime, max_idle y reconexiones
orden: 70
busqueda:
  - max_lifetime, max_idle y reconexiones
  - Configurar rotación de sesiones
  - Connection pools
plantilla: curso
---

## Explicación

El pool puede sustituir conexiones antiguas, reducir conexiones ociosas y reintentar creación de sesiones.

## Ejemplo [1] · Configurar rotación de sesiones

```python
from psycopg_pool import ConnectionPool
with ConnectionPool(DSN, min_size=1, max_size=3, max_lifetime=600, max_idle=120, reconnect_timeout=30, num_workers=2, open=False) as pool:
    with pool.connection() as c:
        print(c.execute("SELECT 1").fetchone())
```

Estos límites no son garantías de duración de una consulta.

### Resultado

`(1,)` si hay disponibilidad.

## Para recordar

Estos límites no son garantías de duración de una consulta.

## Nota

`reconnect_failed` permite registrar fallos tras agotar la política de reconexión; no repite automáticamente una transacción de negocio.
