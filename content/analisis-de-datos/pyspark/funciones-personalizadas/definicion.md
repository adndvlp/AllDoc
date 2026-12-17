---
titulo: Funciones personalizadas
orden: 10
busqueda:
  - Funciones personalizadas
  - clasificar con una udf
  - funciones personalizadas
plantilla: curso
---

## Explicación

Una UDF permite aplicar una función Python a valores de columnas cuando no hay una expresión nativa adecuada.

## Ejemplo [1] · Clasificar con una UDF

```python
@F.udf("string")
def label(x):
    return "large" if x is not None and x >= 500 else "small"
orders.select("order_id",label("amount").alias("label")).orderBy("order_id").show(1)
```

### Resultado

101,large.

## Para recordar

Prefiere funciones Spark nativas: permiten optimización y evitan transferencias innecesarias.
