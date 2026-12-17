---
titulo: format, join y Composed
orden: 50
busqueda:
  - format, join y Composed
  - Elegir dos columnas
  - Composición SQL dinámica
plantilla: curso
---

## Explicación

`format()` sustituye fragmentos componibles y `join()` los une con un separador SQL; devuelven un objeto `Composed`.

## Ejemplo [1] · Elegir dos columnas

```python
from psycopg import sql
cols = sql.SQL(", ").join(map(sql.Identifier, ["id", "nombre"]))
q = sql.SQL("SELECT {} FROM clientes ORDER BY id LIMIT 2").format(cols)
print(q.as_string(conn))
print(cur.execute(q).fetchall())
```

Componer identificadores no sustituye los parámetros de valores.

### Resultado

SQL con identificadores entre comillas; `[(1, 'Ana'), (2, 'Luis')]`.

## Para recordar

Componer identificadores no sustituye los parámetros de valores.
