---
titulo: PySpark
orden: 10
busqueda:
  - PySpark
  - SparkSession
  - DataFrame
  - Spark SQL
plantilla: curso
---

## Explicación

PySpark es la API Python de Apache Spark. Un DataFrame representa un conjunto distribuido con columnas y un esquema; SparkSession inicia el acceso al motor.

## Ejemplo [1] · Cargar pedidos desde el catálogo

```python
df = spark.table('orders')
df.show(2)
```

### Resultado

Se muestran dos filas (sin garantizar su orden).

## Para recordar

Un DataFrame no es una lista local de Python.

## Nota

En notebooks Databricks, spark suele estar disponible; usa las importaciones del anexo.
