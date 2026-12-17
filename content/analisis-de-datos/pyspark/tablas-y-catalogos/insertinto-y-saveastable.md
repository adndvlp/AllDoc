---
titulo: insertInto y saveAsTable
orden: 20
busqueda:
  - insertInto y saveAsTable
  - añadir una fila a una tabla aislada
  - tablas y catalogos
plantilla: curso
---

## Explicación

`insertInto` escribe en una tabla existente y resuelve columnas por posición; `saveAsTable` al añadir permite alinear por nombre.

## Ejemplo [1] · Añadir una fila a una tabla aislada

```python
orders.limit(0).write.mode("overwrite").saveAsTable("alldoc_insert")
orders.where("order_id = 101").write.insertInto("alldoc_insert")
print(spark.table("alldoc_insert").count())
```

### Resultado

1\.

## Para recordar

Para insertInto, revisa el orden y tipos del destino.
