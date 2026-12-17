---
titulo: get_stats y pop_stats
orden: 90
busqueda:
  - get_stats y pop_stats
  - Consultar solicitudes atendidas
  - Connection pools
plantilla: curso
---

## Explicación

`get_stats()` obtiene métricas acumuladas y estado del pool; `pop_stats()` obtiene las métricas y reinicia los contadores acumulados.

## Ejemplo [1] · Consultar solicitudes atendidas

```python
from psycopg_pool import ConnectionPool
with ConnectionPool(DSN, min_size=1, open=False) as pool:
    with pool.connection() as c:
        c.execute("SELECT 1")
    print(pool.get_stats().get("requests_num", 0))
```

Las métricas dependen del trabajo real; no asumir valores constantes.

### Resultado

Un número de solicitudes de conexión, normalmente `1` en este pool nuevo.

## Para recordar

Las métricas dependen del trabajo real; no asumir valores constantes.
