---
titulo: CSV y opciones
orden: 20
busqueda:
  - CSV y opciones
  - inferir tipos de una muestra
  - lectura de datos
plantilla: curso
---

## Explicación

`header`, `sep`, `inferSchema` y `mode` controlan encabezados, delimitadores, inferencia y registros mal formados.

## Ejemplo [1] · Inferir tipos de una muestra

```python
spark.read.options(header=True, inferSchema=True).csv(str(base / "sample.csv")).printSchema()
```

### Resultado

id y amount de tipo integer.

## Para recordar

Inferir tipos puede requerir lectura adicional y producir tipos no deseados.
