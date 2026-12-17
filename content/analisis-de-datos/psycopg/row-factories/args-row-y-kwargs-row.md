---
titulo: args_row y kwargs_row
orden: 70
busqueda:
  - args_row y kwargs_row
  - Formar una etiqueta de cliente
  - Row factories
plantilla: curso
---

## Explicación

`args_row` invoca una función con los campos posicionales; `kwargs_row` los pasa por nombre.

## Ejemplo [1] · Formar una etiqueta de cliente

```python
from psycopg.rows import args_row, kwargs_row
def etiqueta(id, nombre):
    return f"{id}: {nombre}"
for factory in (args_row(etiqueta), kwargs_row(etiqueta)):
    with conn.cursor(row_factory=factory) as c:
        print(c.execute("SELECT id, nombre FROM clientes WHERE id=1").fetchone())
```

Elegir según la firma de la función.

### Resultado

`1: Ana` dos veces.

## Para recordar

Elegir según la firma de la función.
