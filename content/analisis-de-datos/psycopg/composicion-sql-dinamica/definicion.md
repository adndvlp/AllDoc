---
titulo: Composición SQL dinámica
orden: 10
busqueda:
  - Definición
  - Seleccionar una columna variable
  - Composición SQL dinámica
plantilla: curso
---

## Explicación

`psycopg.sql` permite construir instrucciones con fragmentos de sintaxis e identificadores variables sin confundirlos con los valores.

## Ejemplo [1] · Seleccionar una columna variable

```python
from psycopg import sql
query = sql.SQL("SELECT {} FROM clientes ORDER BY id").format(sql.Identifier("nombre"))
cur.execute(query)
print(cur.fetchall())
```

Los nombres de tablas y columnas no son parámetros de datos.

### Resultado

`[('Ana',), ('Luis',), ('Marta',), ('Diego',)]`.

## Para recordar

Los nombres de tablas y columnas no son parámetros de datos.
