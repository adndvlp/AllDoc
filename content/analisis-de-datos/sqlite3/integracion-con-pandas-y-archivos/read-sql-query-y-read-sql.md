---
titulo: read_sql_query() y read_sql()
orden: 20
busqueda:
  - pandas
  - read_sql_query
  - read_sql
  - dataframe
plantilla: curso
---

## Explicación

pandas puede leer el resultado de SQL directamente como DataFrame a partir de una conexión sqlite3.

## Ejemplo [1] · Crear un DataFrame

```python probar
import pandas as pd
df = pd.read_sql_query("SELECT id, nombre FROM clientes ORDER BY id", con)
print(df.to_dict("records")[:2])
```

pd.read_sql con esa misma consulta también funciona.

### Resultado

`[{'id': 1, 'nombre': 'Ana'}, {'id': 2, 'nombre': 'Luis'}]`; cuatro filas en total.

## Para recordar

Con sqlite3 usa una consulta SQL, no solo el nombre de tabla.

## Nota

Requiere pandas instalado: python -m pip install pandas.
