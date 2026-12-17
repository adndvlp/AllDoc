---
titulo: Percentiles y aproximaciones
orden: 70
busqueda:
  - Percentiles y aproximaciones
  - obtener mediana y cuantil aproximado
  - agregacion
plantilla: curso
---

## Explicación

`median()` calcula la mediana; `percentile_approx` aproxima cuantiles; `approx_count_distinct` estima cardinalidad.

## Ejemplo [1] · Obtener mediana y cuantil aproximado

```python
orders.agg(F.median("amount").alias("median"), F.percentile_approx("amount",0.5).alias("p50")).show()
```

### Resultado

median=400.0; p50 aproximado normalmente 300 con esta muestra. La aproximación no tiene que coincidir con median().

## Para recordar

Las aproximaciones intercambian precisión por coste.
