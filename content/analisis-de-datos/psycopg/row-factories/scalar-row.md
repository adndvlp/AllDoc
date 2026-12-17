---
titulo: scalar_row
orden: 50
busqueda:
  - scalar_row
  - Obtener una lista de IDs
  - Row factories
plantilla: curso
---

## Explicación

Devuelve únicamente la primera columna de cada fila, en lugar de la tupla completa.

## Ejemplo [1] · Obtener una lista de IDs

```python
from psycopg.rows import scalar_row
with conn.cursor(row_factory=scalar_row) as c:
    print(c.execute("SELECT id FROM clientes ORDER BY id").fetchall())
```

Seleccionar solo la columna que se necesita.

### Resultado

`[1, 2, 3, 4]`.

## Para recordar

Seleccionar solo la columna que se necesita.
