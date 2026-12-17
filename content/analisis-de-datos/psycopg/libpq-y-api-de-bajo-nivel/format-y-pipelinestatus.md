---
titulo: Format y PipelineStatus
orden: 50
busqueda:
  - Format y PipelineStatus
  - Inspeccionar formato y estado
  - libpq y API de bajo nivel
plantilla: curso
---

## Explicación

Format representa formato texto/binario; PipelineStatus refleja el estado del modo pipeline.

## Ejemplo [1] · Inspeccionar formato y estado

```python
from psycopg import pq
cur.execute("SELECT 1")
print(cur.format == pq.Format.TEXT)
print(conn.pgconn.pipeline_status == pq.PipelineStatus.OFF)
```

Son enumeraciones del protocolo, no tipos SQL.

### Resultado

`True` y `True` en un cursor ordinario sin pipeline.

## Para recordar

Son enumeraciones del protocolo, no tipos SQL.
