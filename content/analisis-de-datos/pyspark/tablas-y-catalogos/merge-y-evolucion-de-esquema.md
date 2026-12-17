---
titulo: MERGE y evolución de esquema
orden: 40
busqueda:
  - MERGE y evolución de esquema
  - actualizar e insertar en una tabla compatible
  - tablas y catalogos
plantilla: curso
---

## Explicación

`mergeInto()` (Spark 4.0+) construye operaciones de actualización/inserción por condición; schema enforcement valida tipos y schema evolution permite cambios según el proveedor.

## Ejemplo [1] · Actualizar e insertar en una tabla compatible

```python
updates = orders.where("order_id = 101").withColumn("amount",F.lit(550))
updates.alias("s").mergeInto("demo.sales.orders",F.col("s.order_id")==F.col("orders.order_id")).whenMatched().updateAll().whenNotMatched().insertAll().merge()
```

### Resultado

El pedido 101 queda con amount=550 y no se duplica, si la tabla ya existía con clave única.

## Para recordar

Un DataFrame en memoria no admite UPDATE/DELETE persistente; el proveedor debe soportar operaciones por fila.

## Nota

Ejemplo externo: ejecutar después de crear la tabla V2 en un proveedor que implemente MERGE; no usar en el catálogo local Parquet por defecto.
