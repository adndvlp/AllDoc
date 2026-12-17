---
titulo: Fechas y timestamps
orden: 10
busqueda:
  - Fechas y timestamps
  - convertir una fecha
  - fechas y timestamps
plantilla: curso
---

## Explicación

DateType representa fechas; TimestampType representa instantes interpretados según la zona horaria de sesión al mostrarlos.

## Ejemplo [1] · Convertir una fecha

```python
spark.range(1).select(F.to_date(F.lit("2026-09-01")).alias("date")).printSchema()
```

### Resultado

date de tipo date.

## Para recordar

No analices fechas como texto si necesitas aritmética temporal.
