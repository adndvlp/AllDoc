---
titulo: pool_reset_session
orden: 40
busqueda:
  - pool_reset_session
  - reset
plantilla: curso
---

## Explicación

Con True se restablece el estado de sesión al devolver conexiones al pool.

## Ejemplo [1] · Verificar el aislamiento entre préstamos

```python
from mysql.connector.pooling import MySQLConnectionPool
pool = MySQLConnectionPool(pool_size=1, pool_reset_session=True, **CONFIG)
with pool.get_connection() as cnx, cnx.cursor() as cur:
    cur.execute("SET @x=7")
with pool.get_connection() as cnx, cnx.cursor() as cur:
    cur.execute("SELECT @x")
    print(cur.fetchall())
```

### Resultado

[(None,)].

## Para recordar

No dependas de variables de sesión de una conexión prestada anteriormente.
