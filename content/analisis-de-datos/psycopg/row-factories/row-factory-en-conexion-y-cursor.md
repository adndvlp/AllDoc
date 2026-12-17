---
titulo: row_factory en conexión y cursor
orden: 80
busqueda:
  - row_factory en conexión y cursor
  - Usar diccionarios en toda la sesión salvo un cursor
  - Row factories
plantilla: curso
---

## Explicación

La configuración de conexión es el valor predeterminado de sus cursores; puede sobrescribirse al crear uno.

## Ejemplo [1] · Usar diccionarios en toda la sesión salvo un cursor

```python
from psycopg.rows import dict_row, tuple_row
with psycopg.connect(DSN, row_factory=dict_row) as c:
    print(c.execute("SELECT 1 AS n").fetchone())
    with c.cursor(row_factory=tuple_row) as t:
        print(t.execute("SELECT 1 AS n").fetchone())
```

Cambiar la fábrica antes de recuperar filas de la consulta pertinente.

### Resultado

`{'n': 1}`, luego `(1,)`.

## Para recordar

Cambiar la fábrica antes de recuperar filas de la consulta pertinente.
