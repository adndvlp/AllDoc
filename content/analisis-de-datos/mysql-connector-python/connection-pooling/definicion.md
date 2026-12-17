---
titulo: Connection pooling
orden: 10
busqueda:
  - pool
  - connection pooling
plantilla: curso
---

## Explicación

Un pool mantiene conexiones reutilizables y las presta a tareas que las necesitan.

## Ejemplo [1] · Crear un pool y tomar una conexión

```python
from mysql.connector.pooling import MySQLConnectionPool
pool = MySQLConnectionPool(pool_name="lab_pool", pool_size=2, **CONFIG)
with pool.get_connection() as cnx, cnx.cursor() as cur:
    cur.execute("SELECT 1")
    print(cur.fetchall())
```

### Resultado

[(1,)]; la conexión regresa al pool.

## Para recordar

close() devuelve al pool una conexión prestada, no necesariamente cierra el socket.
