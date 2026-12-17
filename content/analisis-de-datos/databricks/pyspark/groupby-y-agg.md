---
titulo: groupBy y agg
orden: 80
busqueda:
  - groupBy
  - agg
  - sum
  - avg
  - countDistinct
plantilla: curso
---

## Explicación

groupBy define grupos y agg aplica expresiones de agregación. Las funciones se importan desde pyspark.sql.functions.

## Ejemplo [1] · Calcular gasto por cliente

```python
(spark.table('orders').filter("status='completed'").groupBy('customer_id')
 .agg(F.sum('amount').alias('total'),F.count('*').alias('n')).orderBy('customer_id').show())
```

Las dos expresiones dentro de agg calculan la suma y el número de filas para cada cliente.

### Resultado

(1,300,2), (2,450,2), (3,100,1), (4,100,1).

## Para recordar

agg permite varias métricas por grupo.
