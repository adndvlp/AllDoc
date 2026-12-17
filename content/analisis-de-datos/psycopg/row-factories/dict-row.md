---
titulo: dict_row
orden: 30
busqueda:
  - dict_row
  - Acceder por nombre de columna
  - Row factories
plantilla: curso
---

## Explicación

Devuelve diccionarios cuyas claves son los nombres de columnas del resultado.

## Ejemplo [1] · Acceder por nombre de columna

```python
from psycopg.rows import dict_row
with conn.cursor(row_factory=dict_row) as c:
    fila = c.execute("SELECT id, nombre FROM clientes WHERE id=2").fetchone()
    print(fila["nombre"])
```

Usar alias únicos cuando un JOIN tiene columnas de igual nombre.

### Resultado

`Luis`.

## Para recordar

Usar alias únicos cuando un JOIN tiene columnas de igual nombre.
