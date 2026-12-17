---
titulo: tuple_row
orden: 20
busqueda:
  - tuple_row
  - Recuperar un nombre como tupla
  - Row factories
plantilla: curso
---

## Explicación

Es la fábrica de filas predeterminada: devuelve una tupla con los campos en el orden de SELECT.

## Ejemplo [1] · Recuperar un nombre como tupla

```python
from psycopg.rows import tuple_row
with conn.cursor(row_factory=tuple_row) as c:
    print(c.execute("SELECT nombre FROM clientes WHERE id=1").fetchone())
```

Una consulta de una columna sigue devolviendo una tupla de un elemento.

### Resultado

`('Ana',)`.

## Para recordar

Una consulta de una columna sigue devolviendo una tupla de un elemento.
