---
titulo: Diferencias y desplazamientos
orden: 40
busqueda:
  - Diferencias y desplazamientos
  - calcular plazo
  - fechas y timestamps
plantilla: curso
---

## Explicación

`datediff(fin,inicio)` calcula días; date_add/date_sub desplazan días; add_months y months_between trabajan con meses.

## Ejemplo [1] · Calcular plazo

```python
spark.range(1).select(F.datediff(F.lit("2026-09-10"), F.lit("2026-09-01")).alias("days"), F.add_months(F.lit("2026-01-31"),1).alias("next")).show()
```

### Resultado

days=9, next=2026-02-28.

## Para recordar

Los meses no tienen una duración fija en días.
