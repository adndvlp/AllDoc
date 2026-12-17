---
titulo: params y parse_dates
orden: 30
busqueda:
  - read_sql_query params parse_dates
plantilla: curso
---

## Explicación

params pasa parámetros a SQL; parse_dates convierte columnas a fechas de pandas.

## Ejemplo [1] · Cargar pedidos con fecha tipada

```python probar
import pandas as pd
df = pd.read_sql_query("SELECT fecha, monto FROM pedidos WHERE id = ?", con, params=(101,), parse_dates=["fecha"])
print(df.loc[0, "fecha"].strftime("%Y-%m-%d"), df.loc[0, "monto"])
```

fecha es un timestamp de pandas.

### Resultado

`2026-08-01 12000`.

## Para recordar

Mantén los parámetros separados de la consulta.
