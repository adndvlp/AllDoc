---
titulo: PGresult y ExecStatus
orden: 30
busqueda:
  - PGresult y ExecStatus
  - Inspeccionar una respuesta sin modificarla
  - libpq y API de bajo nivel
plantilla: curso
---

## Explicación

PGresult representa una respuesta PostgreSQL. ExecStatus identifica el tipo de respuesta, y sus metadatos incluyen número de filas y columnas.

## Ejemplo [1] · Inspeccionar una respuesta sin modificarla

```python
from psycopg import pq
cur.execute("SELECT id,nombre FROM clientes WHERE id=1")
r = cur.pgresult
print(r.status == pq.ExecStatus.TUPLES_OK, r.ntuples, r.nfields)
```

La capa DB-API transforma PGresult en filas Python.

### Resultado

`True 1 2`.

## Para recordar

La capa DB-API transforma PGresult en filas Python.
