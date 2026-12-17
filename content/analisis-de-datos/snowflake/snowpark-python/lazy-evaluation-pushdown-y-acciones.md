---
titulo: Lazy Evaluation, Pushdown y acciones
orden: 60
busqueda:
  - Lazy Evaluation, Pushdown y acciones
  - obtener un escalar y un dataframe local
plantilla: curso
---

## Explicación

Snowpark compone un plan lazy y envía operaciones compatibles al servidor (pushdown); collect, count, show y to_pandas materializan resultados de distintas formas.

## Ejemplo [1] · Obtener un escalar y un DataFrame local

```python
from snowflake.snowpark.functions import col
df = session.table("ORDERS").filter(col("STATUS")=="completed").select("ORDER_ID")
print(df.count())
print(df.to_pandas().shape)
```

### Resultado

6 y (6, 1); ambas son acciones.

## Para recordar

Filtra y agrega antes de traer datos a Python.

## Nota

Requiere sesión abierta y dependencias pandas.
