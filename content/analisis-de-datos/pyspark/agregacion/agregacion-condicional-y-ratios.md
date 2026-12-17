---
titulo: Agregación condicional y ratios
orden: 40
busqueda:
  - Agregación condicional y ratios
  - medir tasa de completados
  - agregacion
plantilla: curso
---

## Explicación

Combina `when` con `sum` o `count` para calcular métricas de un subconjunto sin perder el denominador total.

## Ejemplo [1] · Medir tasa de completados

```python
orders.agg(F.round(100*F.avg(F.when(F.col("status")=="completed",1).otherwise(0)),2).alias("pct")).show()
```

### Resultado

83.33.

## Para recordar

No filtres antes si el denominador necesita todas las filas.
