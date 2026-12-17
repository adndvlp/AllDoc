---
titulo: pandas con row_factory
orden: 20
busqueda:
  - pandas con row_factory
  - Transformar clientes en DataFrame
  - Integración con análisis de datos
plantilla: curso
---

## Explicación

Las filas tipo diccionario pueden convertirse a DataFrame sin obtener los nombres de columnas por separado.

## Ejemplo [1] · Transformar clientes en DataFrame

```python
import pandas as pd
from psycopg.rows import dict_row
with conn.cursor(row_factory=dict_row) as c:
    filas = c.execute("SELECT id,nombre FROM clientes ORDER BY id").fetchall()
df = pd.DataFrame(filas, columns=["id","nombre"])
print(df.shape)
```

Si no hay filas, indicar columns explícitamente para conservar el esquema esperado.

### Resultado

`(4, 2)`.

## Para recordar

Si no hay filas, indicar columns explícitamente para conservar el esquema esperado.
