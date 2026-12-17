---
titulo: DataFrame, Series e Index
orden: 20
busqueda:
  - DataFrame
  - Series e Index
  - convertir y seleccionar
  - pandas y pandas api on spark
plantilla: curso
---

## Explicación

La API pandas on Spark usa DataFrame, Series e Index (incluido MultiIndex), con semántica de alineación de índices. `pandas_api()` y `to_spark()` convierten entre APIs.

## Ejemplo [1] · Convertir y seleccionar

```python
old = spark.conf.get("spark.sql.ansi.enabled")
spark.conf.set("spark.sql.ansi.enabled","false")
try:
    psdf = orders.select("order_id","amount").pandas_api(index_col="order_id")
    print(psdf.loc[101,"amount"])
finally:
    spark.conf.set("spark.sql.ansi.enabled",old)
```

### Resultado

500\.

## Para recordar

Un índice distribuido puede requerir operaciones costosas; no presupongas orden natural.

## Nota

Requiere pyspark[pandas_on_spark]. Si la sesión usa ANSI, configura temporalmente spark.sql.ansi.enabled=false o compute.fail_on_ansi_mode=false según la documentación; restaura la configuración después.
