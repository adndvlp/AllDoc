---
titulo: Spark SQL, pandas y Arrow
orden: 160
busqueda:
  - spark.sql
  - temp view
  - toPandas
  - Arrow
plantilla: curso
---

## Explicación

createOrReplaceTempView expone un DataFrame a SQL de sesión. toPandas recoge los datos en el cliente/driver y Arrow puede optimizar la transferencia.

## Ejemplo [1] · Cruzar la API Python y SQL

```python
spark.table('orders').createOrReplaceTempView('tmp_orders')
print(spark.sql('SELECT COUNT(*) AS n FROM tmp_orders').toPandas()['n'].iloc[0])
```

### Resultado

8\.

## Para recordar

Solo convierte a pandas datos suficientemente pequeños.
