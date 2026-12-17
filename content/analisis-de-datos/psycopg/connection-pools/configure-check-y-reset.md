---
titulo: configure, check y reset
orden: 80
busqueda:
  - configure, check y reset
  - Asignar el nombre de aplicación del pool
  - Connection pools
plantilla: curso
---

## Explicación

Los callbacks configuran una sesión nueva, comprueban una conexión antes de prestar y restablecen su estado al devolverla.

## Ejemplo [1] · Asignar el nombre de aplicación del pool

```python
from psycopg_pool import ConnectionPool
def configurar(c):
    c.execute("SET application_name='alldoc_pool'")
    c.commit()
with ConnectionPool(DSN, min_size=1, configure=configurar, check=ConnectionPool.check_connection, open=False) as pool:
    with pool.connection() as c:
        print(c.execute("SHOW application_name").fetchone())
```

configure y reset deben dejar la conexión sin transacción activa.

### Resultado

`('alldoc_pool',)`.

## Para recordar

configure y reset deben dejar la conexión sin transacción activa.

## Nota

Usar `reset=` si hace falta limpiar estado adicional; `pool.check()` comprueba las conexiones disponibles.
