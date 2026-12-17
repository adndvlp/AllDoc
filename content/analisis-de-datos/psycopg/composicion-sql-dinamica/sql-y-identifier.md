---
titulo: SQL y Identifier
orden: 20
busqueda:
  - SQL y Identifier
  - Consultar una tabla por nombre
  - Composición SQL dinámica
plantilla: curso
---

## Explicación

`SQL()` representa sintaxis SQL confiable; `Identifier()` cita correctamente un nombre de tabla, columna o esquema.

## Ejemplo [1] · Consultar una tabla por nombre

```python
from psycopg import sql
tabla = sql.Identifier("alldoc_psycopg", "clientes")
cur.execute(sql.SQL("SELECT COUNT(*) FROM {}").format(tabla))
print(cur.fetchone())
```

No poner entrada del usuario directamente en `SQL()`.

### Resultado

`(4,)`.

## Para recordar

No poner entrada del usuario directamente en `SQL()`.

## Nota

Si los nombres proceden del usuario, validar además que pertenecen a una lista autorizada.
