---
titulo: PoolError
orden: 30
busqueda:
  - PoolError
  - pool agotado
plantilla: curso
---

## Explicación

Si todas las conexiones están prestadas, get_connection puede lanzar PoolError.

## Ejemplo [1] · Detectar un pool agotado

```python
from mysql.connector.pooling import MySQLConnectionPool
from mysql.connector.errors import PoolError
pool = MySQLConnectionPool(pool_size=1, **CONFIG)
with pool.get_connection() as cnx:
    try:
        pool.get_connection()
    except PoolError:
        print("agotado")
```

### Resultado

agotado.

## Para recordar

Devuelve siempre las conexiones, incluso ante fallos.
