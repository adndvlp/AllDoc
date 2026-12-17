---
titulo: Promedios móviles
orden: 90
busqueda:
  - Promedios móviles
  - promediar pedido actual y anterior
  - ventanas
plantilla: curso
---

## Explicación

Una ventana con marco deslizante permite calcular métricas sobre las últimas filas o un rango temporal.

## Ejemplo [1] · Promediar pedido actual y anterior

```python
w = Window.partitionBy("customer_id").orderBy("order_date","order_id").rowsBetween(-1,0)
orders.select("order_id",F.avg("amount").over(w).alias("moving_avg")).orderBy("order_id").show(2)
```

### Resultado

101=500.0,102=350.0.

## Para recordar

Dos filas no equivalen necesariamente a dos días.
