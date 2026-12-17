---
titulo: getconn y putconn
orden: 30
busqueda:
  - getconn y putconn
  - Devolver explícitamente una conexión
  - Connection pools
plantilla: curso
---

## Explicación

Permiten tomar y devolver conexiones manualmente. No aplican por sí mismos el contexto de confirmación de `connection()`.

## Ejemplo [1] · Devolver explícitamente una conexión

```python
from psycopg_pool import ConnectionPool
with ConnectionPool(DSN, min_size=1, open=False) as pool:
    c = pool.getconn()
    try:
        print(c.execute("SELECT 1").fetchone())
    finally:
        c.rollback()
        pool.putconn(c)
```

Toda conexión prestada debe devolverse con putconn, incluso ante error.

### Resultado

`(1,)`; la sesión se devuelve sin transacción abierta.

## Para recordar

Toda conexión prestada debe devolverse con putconn, incluso ante error.
