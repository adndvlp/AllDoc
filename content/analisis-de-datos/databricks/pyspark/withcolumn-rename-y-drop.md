---
titulo: withColumn, rename y drop
orden: 70
busqueda:
  - withColumn
  - withColumnRenamed
  - drop
plantilla: curso
---

## Explicación

withColumn crea o reemplaza una columna; withColumnRenamed cambia su nombre; drop la elimina del DataFrame resultante.

## Ejemplo [1] · Calcular el monto con descuento

```python
d = spark.table('orders').withColumn('neto',F.round(F.col('amount')*F.lit(0.9),2)).withColumnRenamed('order_id','id').drop('coupon_code')
d.select('id','neto').orderBy('id').show(2)
```

### Resultado

(101,90.00), (102,180.00).

## Para recordar

Los DataFrames son inmutables; guarda el nuevo resultado.
