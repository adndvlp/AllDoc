---
titulo: NullConnectionPool
orden: 100
busqueda:
  - NullConnectionPool
  - Limitar conexiones sin conservar un pool ocioso
  - Connection pools
plantilla: curso
---

## Explicación

Controla la concurrencia sin mantener conexiones ociosas para reutilizarlas a largo plazo. Es útil cuando existe otro pool externo o se quiere limitar recursos.

## Ejemplo [1] · Limitar conexiones sin conservar un pool ocioso

```python
from psycopg_pool import NullConnectionPool
with NullConnectionPool(DSN, max_size=2, open=False) as pool:
    with pool.connection() as c:
        print(c.execute("SELECT 1").fetchone())
```

No equivale a mantener una conexión abierta permanentemente.

### Resultado

`(1,)`; cuando no hay solicitudes esperando, la conexión se cierra al devolverla.

## Para recordar

No equivale a mantener una conexión abierta permanentemente.

## Nota

Disponible en psycopg_pool 3.1+.
