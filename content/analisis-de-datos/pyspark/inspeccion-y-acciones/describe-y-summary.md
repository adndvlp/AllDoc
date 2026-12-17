---
titulo: describe y summary
orden: 50
busqueda:
  - describe y summary
  - resumir importes
  - inspeccion y acciones
plantilla: curso
---

## Explicación

`describe()` resume count, mean, stddev, min y max; `summary()` admite estadísticas y percentiles adicionales.

## Ejemplo [1] · Resumir importes

```python
orders.select("amount").summary("count", "min", "max").show()
```

### Resultado

count=6, min=100, max=800 (como texto en summary).

## Para recordar

Son resúmenes exploratorios, no sustituyen validaciones.
