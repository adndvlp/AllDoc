---
titulo: HAVING y filtros
orden: 30
busqueda:
  - HAVING y filtros
  - encontrar clientes con gasto completado mayor a 700
  - group by y having
plantilla: curso
---

## Explicación

En DataFrame API, filtrar después de agg equivale a HAVING; filtrar antes equivale a WHERE.

## Ejemplo [1] · Encontrar clientes con gasto completado mayor a 700

```python
orders.where(F.col("status")=="completed").groupBy("customer_id").agg(F.sum("amount").alias("spent")).where(F.col("spent")>700).show()
```

### Resultado

(3,900).

## Para recordar

El filtro posterior trabaja sobre los agregados, no sobre cada pedido.
