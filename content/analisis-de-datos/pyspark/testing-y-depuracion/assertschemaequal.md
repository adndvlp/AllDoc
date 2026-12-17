---
titulo: assertSchemaEqual
orden: 20
busqueda:
  - assertSchemaEqual
  - comprobar tipos seleccionados
  - testing y depuracion
plantilla: curso
---

## Explicación

Compara la estructura del esquema; algunas opciones permiten ignorar nulabilidad, nombres u orden según la versión.

## Ejemplo [1] · Comprobar tipos seleccionados

```python
from pyspark.testing.utils import assertSchemaEqual
expected = spark.createDataFrame([],"order_id INT, amount INT")
assertSchemaEqual(orders.select("order_id","amount").schema,expected.schema)
```

### Resultado

La comparación termina sin error.

## Para recordar

Una prueba de esquema no comprueba valores.
