---
titulo: params, index_col y parse_dates
orden: 30
busqueda:
  - params, index_col y parse_dates
  - Leer pedidos con fecha e índice
plantilla: curso
---

## Explicación

params transmite valores de filtro; index_col define el índice del DataFrame; parse_dates convierte columnas temporales.

## Ejemplo [1] · Leer pedidos con fecha e índice

```python probar
import pandas as pd
s=text("SELECT id, fecha, monto FROM pedidos WHERE monto >= :m ORDER BY id")
df=pd.read_sql_query(s,engine,params={"m":200},index_col="id",parse_dates=["fecha"])
print(df.to_string())
print(str(df.fecha.dtype))
```

No construyas SQL mediante concatenación de parámetros.

### Resultado · Ver resultado

```text
fecha  monto
id                   
102 2026-02-03    200
103 2026-02-03    200
105 2026-03-01    300
datetime64[us]
```

## Para recordar

No construyas SQL mediante concatenación de parámetros.
