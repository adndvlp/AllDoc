---
titulo: Fecha actual y zona horaria
orden: 60
busqueda:
  - Fecha actual y zona horaria
  - consultar zona y fecha actual
  - fechas y timestamps
plantilla: curso
---

## Explicación

current_date/current_timestamp se evalúan al ejecutar la consulta; la zona de sesión afecta timestamps. `from_utc_timestamp` y `to_utc_timestamp` convierten según zona.

## Ejemplo [1] · Consultar zona y fecha actual

```python
print(spark.conf.get("spark.sql.session.timeZone"))
spark.range(1).select(F.current_date().alias("today")).show()
```

### Resultado

UTC y la fecha de ejecución en UTC; no hay un día fijo.

## Para recordar

Fija UTC para reproducibilidad y evita conversiones dobles.
