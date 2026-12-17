---
titulo: Tipos y conversiones
orden: 10
busqueda:
  - Tipos y conversiones
  - convertir importe a decimal
  - tipos y conversiones
plantilla: curso
---

## Explicación

`cast()` convierte una Column al tipo solicitado. La conversión puede fallar cuando el valor no es válido para el tipo.

## Ejemplo [1] · Convertir importe a decimal

```python
orders.select(F.col("amount").cast("decimal(10,2)").alias("amount")).orderBy("amount").show(1)
```

### Resultado

100.00.

## Para recordar

Comprueba el tipo original y la configuración ANSI.
