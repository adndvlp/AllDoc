---
titulo: Window, partitionBy y orderBy
orden: 120
busqueda:
  - Window
  - rank
  - row_number
  - lag
  - rowsBetween
plantilla: curso
---

## Explicación

Window define cómo se agrupan y ordenan las filas que usan funciones de ventana. Permite ranking, lag y agregados sin perder detalle.

## Ejemplo [1] · Numerar pedidos de cada cliente

```python
from pyspark.sql.window import Window
w=Window.partitionBy('customer_id').orderBy('order_date','order_id')
(spark.table('orders').withColumn('n',F.row_number().over(w)).select('customer_id','order_id','n').orderBy('customer_id','n').show())
```

La partición lógica por customer_id reinicia el número de pedido; la fecha y el ID determinan el orden.

### Resultado

Ana: 101→1, 102→2, 103→3; cada otro cliente reinicia en 1.

## Para recordar

El orden de Window no garantiza el orden de salida.
