---
titulo: Placeholder
orden: 40
busqueda:
  - Placeholder
  - Construir un filtro parametrizado
  - Composición SQL dinámica
plantilla: curso
---

## Explicación

`Placeholder()` genera un marcador `%s` o uno nombrado para una consulta compuesta.

## Ejemplo [1] · Construir un filtro parametrizado

```python
from psycopg import sql
q = sql.SQL("SELECT nombre FROM clientes WHERE id={}").format(sql.Placeholder())
cur.execute(q, (2,))
print(cur.fetchone())
```

Construye el marcador, no su valor.

### Resultado

`('Luis',)`.

## Para recordar

Construye el marcador, no su valor.
