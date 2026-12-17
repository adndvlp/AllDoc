---
titulo: PGconn y ConnStatus
orden: 20
busqueda:
  - PGconn y ConnStatus
  - Consultar el estado de bajo nivel
  - libpq y API de bajo nivel
plantilla: curso
---

## Explicación

`conn.pgconn` es el objeto PGconn subyacente; ConnStatus describe el estado de la conexión.

## Ejemplo [1] · Consultar el estado de bajo nivel

```python
from psycopg import pq
print(isinstance(conn.pgconn, pq.PGconn))
print(conn.pgconn.status == pq.ConnStatus.OK)
```

No mezclar llamadas que alteren el protocolo de PGconn con una consulta activa de Connection.

### Resultado

`True`, `True` para una conexión operativa.

## Para recordar

No mezclar llamadas que alteren el protocolo de PGconn con una consulta activa de Connection.
