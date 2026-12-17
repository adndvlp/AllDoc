---
titulo: ConnectionPool y connection
orden: 20
busqueda:
  - ConnectionPool y connection
  - Reutilizar una sesión para una consulta
  - Connection pools
plantilla: curso
---

## Explicación

`ConnectionPool` administra conexiones síncronas; `pool.connection()` presta una conexión y la devuelve al salir del bloque.

## Ejemplo [1] · Reutilizar una sesión para una consulta

```python
from psycopg_pool import ConnectionPool
with ConnectionPool(DSN, min_size=1, max_size=2, open=False) as pool:
    pool.wait()
    with pool.connection() as c:
        print(c.execute("SELECT COUNT(*) FROM clientes").fetchone())
```

No cerrar manualmente una conexión prestada si deseas que se reutilice.

### Resultado

`(4,)`. El contexto de préstamo gestiona commit o rollback y devolución; el exterior cierra el pool.

## Para recordar

No cerrar manualmente una conexión prestada si deseas que se reutilice.
