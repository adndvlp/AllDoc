---
titulo: Escaping
orden: 80
busqueda:
  - Escaping
  - Inspeccionar un identificador escapado
  - libpq y API de bajo nivel
plantilla: curso
---

## Explicación

La clase Escaping de libpq aplica reglas de escape a fragmentos y valores. Las capas `sql.Identifier()` y parámetros son preferibles para construir consultas.

## Ejemplo [1] · Inspeccionar un identificador escapado

```python
from psycopg import pq
escape = pq.Escaping(conn.pgconn)
print(escape.escape_identifier(b'mi tabla'))
```

No usar escape manual como sustituto de parámetros.

### Resultado

`b'"mi tabla"'`.

## Para recordar

No usar escape manual como sustituto de parámetros.
