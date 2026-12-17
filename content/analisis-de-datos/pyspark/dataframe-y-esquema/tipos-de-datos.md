---
titulo: Tipos de datos
orden: 40
busqueda:
  - Tipos de datos
  - crear un importe exacto
  - dataframe y esquema
plantilla: curso
---

## Explicación

Los tipos controlan qué operaciones son válidas y cómo se representan los valores: enteros, decimales, texto, booleanos, fechas y timestamps.

## Ejemplo [1] · Crear un importe exacto

```python
spark.createDataFrame([(Decimal("12.30"), True)], "amount DECIMAL(10,2), paid BOOLEAN").show()
```

### Resultado

amount=12.30, paid=true.

## Para recordar

Usa DecimalType para importes exactos; DoubleType para mediciones aproximadas.

## Nota

Para fechas y timestamps, usa date/datetime de Python o convierte columnas con funciones Spark.
