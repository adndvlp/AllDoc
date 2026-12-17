---
titulo: when, otherwise y cast
orden: 110
busqueda:
  - when
  - otherwise
  - cast
  - case when
plantilla: curso
---

## Explicación

when construye condiciones; otherwise define el valor alternativo. cast convierte el tipo de una columna.

## Ejemplo [1] · Clasificar montos

```python
(spark.table('orders').withColumn('nivel',F.when(F.col('amount')>=200,'alto').otherwise('normal'))
 .select('order_id','nivel').orderBy('order_id').show())
```

### Resultado

102 y 104 son alto; el resto normal.

## Para recordar

Sin otherwise, una condición no satisfecha produce NULL.
