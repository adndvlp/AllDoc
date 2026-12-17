---
titulo: sequence
orden: 80
busqueda:
  - sequence
  - generar tres días
  - datos anidados
plantilla: curso
---

## Explicación

`sequence` construye arrays con valores consecutivos, incluidos los extremos.

## Ejemplo [1] · Generar tres días

```python
spark.range(1).select(F.explode(F.sequence(F.to_date(F.lit("2026-09-01")),F.to_date(F.lit("2026-09-03")))).alias("day")).show()
```

### Resultado

2026-09-01,2026-09-02,2026-09-03.

## Para recordar

Se puede combinar con explode para generar fechas o posiciones.
