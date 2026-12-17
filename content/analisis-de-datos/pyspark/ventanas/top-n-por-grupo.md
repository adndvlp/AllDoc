---
titulo: Top N por grupo
orden: 80
busqueda:
  - Top N por grupo
  - obtener pedido mayor por cliente
  - ventanas
plantilla: curso
---

## Explicación

Calcula una función de ranking dentro de cada clave y luego filtra el resultado.

## Ejemplo [1] · Obtener pedido mayor por cliente

```python
w = Window.partitionBy("customer_id").orderBy(F.desc("amount"),"order_id")
orders.withColumn("rn",F.row_number().over(w)).where("rn = 1").select("customer_id","order_id").orderBy("customer_id").show()
```

### Resultado

(1,101),(2,103),(3,106).

## Para recordar

El ranking debe existir antes de filtrarlo.
