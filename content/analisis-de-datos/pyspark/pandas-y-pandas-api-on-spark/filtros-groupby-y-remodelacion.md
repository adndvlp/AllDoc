---
titulo: Filtros, groupby y remodelación
orden: 30
busqueda:
  - Filtros
  - groupby y remodelación
  - agrupar con sintaxis pandas
  - pandas y pandas api on spark
plantilla: curso
---

## Explicación

La API ofrece selección, asignación, groupby/agg, transform, pivot, melt, stack y unstack. Algunos comportamientos no son idénticos a pandas local.

## Ejemplo [1] · Agrupar con sintaxis pandas

```python
old = spark.conf.get("spark.sql.ansi.enabled")
spark.conf.set("spark.sql.ansi.enabled","false")
try:
    psdf = orders.select("customer_id","amount").pandas_api()
    print(psdf.groupby("customer_id")["amount"].sum().sort_index().to_pandas())
finally:
    spark.conf.set("spark.sql.ansi.enabled",old)
```

### Resultado

Serie local con cliente 1=700, 2=1000, 3=900.

## Para recordar

Las operaciones con alineación entre DataFrames pueden generar joins o requerir opciones adicionales.

## Nota

Requiere pandas API on Spark; to_pandas solo en resultados pequeños.
