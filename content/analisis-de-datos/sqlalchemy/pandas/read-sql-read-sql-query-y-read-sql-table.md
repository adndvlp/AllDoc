---
titulo: read_sql(), read_sql_query() y read_sql_table()
orden: 20
busqueda:
  - read_sql(), read_sql_query() y read_sql_table()
  - Leer una tabla y seleccionar un subconjunto
plantilla: curso
---

## Explicación

read_sql() admite consulta o nombre de tabla; las otras dos expresan cada intención explícitamente.

## Ejemplo [1] · Leer una tabla y seleccionar un subconjunto

```python probar
import pandas as pd
df=pd.read_sql_table("productos",engine,columns=["id","precio"])
print(df.sort_values("id").to_string(index=False))
```

read_sql_table() requiere conexión SQLAlchemy o compatible, no una conexión sqlite3 directa.

### Resultado · Ver resultado

```text
id  precio
  1     100
  2     200
  3     300
```

## Para recordar

read_sql_table() requiere conexión SQLAlchemy o compatible, no una conexión sqlite3 directa.
