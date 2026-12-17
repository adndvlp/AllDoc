---
titulo: timeout y max_waiting
orden: 60
busqueda:
  - timeout y max_waiting
  - Detectar saturación controlada
  - Connection pools
plantilla: curso
---

## Explicación

`timeout` limita la espera por conexión; `max_waiting` limita solicitudes en cola. Un límite cero en max_waiting permite una cola sin límite explícito.

## Ejemplo [1] · Detectar saturación controlada

```python
from psycopg_pool import ConnectionPool, PoolTimeout
with ConnectionPool(DSN, min_size=1, max_size=1, open=False) as pool:
    with pool.connection():
        try:
            with pool.connection(timeout=0.1):
                pass
        except PoolTimeout:
            print("Pool ocupado")
```

No confundir tiempo de espera del pool con tiempo de ejecución SQL.

### Resultado

`Pool ocupado`.

## Para recordar

No confundir tiempo de espera del pool con tiempo de ejecución SQL.

## Nota

`TooManyRequests` indica cola llena; `PoolClosed`, pool cerrado.
