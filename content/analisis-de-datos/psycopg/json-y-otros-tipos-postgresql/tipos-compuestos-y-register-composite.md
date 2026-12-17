---
titulo: Tipos compuestos y register_composite
orden: 70
busqueda:
  - Tipos compuestos y register_composite
  - Recuperar un par nombre-cantidad
  - JSON y otros tipos PostgreSQL
plantilla: curso
---

## Explicación

Un tipo compuesto combina campos con tipos distintos. Psycopg puede registrar su estructura y convertirla en un objeto Python.

## Ejemplo [1] · Recuperar un par nombre-cantidad

```python
from psycopg.types.composite import CompositeInfo, register_composite
cur.execute("CREATE TYPE par_demo AS (nombre text, cantidad int)")
info = CompositeInfo.fetch(conn, "par_demo")
register_composite(info, conn)
with conn.cursor() as c:
    c.execute("SELECT ROW('Ana',2)::par_demo")
    fila = c.fetchone()[0]
    print(fila.nombre, fila.cantidad)
```

Obtener el CompositeInfo y registrarlo antes de crear el cursor que lo usa.

### Resultado

`Ana 2`.

## Para recordar

Obtener el CompositeInfo y registrarlo antes de crear el cursor que lo usa.

## Nota

Requiere permiso CREATE en el esquema; rollback elimina el tipo.
