---
titulo: Bronze, Silver y Gold
orden: 40
busqueda:
  - Bronze
  - Silver y Gold
  - crear tres capas en rutas locales
  - etl y modelado
plantilla: curso
---

## Explicación

Bronze conserva datos crudos; Silver los limpia y valida; Gold publica métricas y entidades de consumo. Son convenciones arquitectónicas, no clases de PySpark.

## Ejemplo [1] · Crear tres capas en rutas locales

```python
bronze = spark.read.parquet(str(base / "orders.parquet"))
silver = bronze.where("amount > 0")
gold = silver.where("status = 'completed'").groupBy("customer_id").agg(F.sum("amount").alias("total"))
gold.write.mode("overwrite").parquet(str(base / "gold"))
```

### Resultado

Una salida Gold con 3 clientes y 2300 de ventas totales.

## Para recordar

Las capas deben tener contratos y controles de calidad.
