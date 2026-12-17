---
titulo: Literal
orden: 30
busqueda:
  - Literal
  - Crear un literal de texto
  - Composición SQL dinámica
plantilla: curso
---

## Explicación

`Literal()` incorpora un objeto Python como literal SQL usando las reglas de adaptación.

## Ejemplo [1] · Crear un literal de texto

```python
from psycopg import sql
q = sql.SQL("SELECT {}::text").format(sql.Literal("O'Connor"))
cur.execute(q)
print(cur.fetchone())
```

Para valores normales, preferir parámetros; usar Literal si se requiere una sentencia con valor incorporado.

### Resultado

`("O'Connor",)`.

## Para recordar

Para valores normales, preferir parámetros; usar Literal si se requiere una sentencia con valor incorporado.
