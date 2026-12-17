---
titulo: withColumn y withColumns
orden: 40
busqueda:
  - withColumn y withColumns
  - crear dos indicadores
  - seleccionar y modificar columnas
plantilla: curso
---

## Explicación

Añaden o sustituyen columnas mediante expresiones; `withColumns` permite definir varias a la vez.

## Ejemplo [1] · Crear dos indicadores

```python
orders.withColumns({"double": F.col("amount")*2, "paid": F.col("status")=="completed"}).select("order_id", "double", "paid").orderBy("order_id").show(1)
```

### Resultado

101,1000,true.

## Para recordar

Cada expresión de withColumns referencia el DataFrame de entrada.
