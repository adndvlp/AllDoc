---
titulo: "Apache Spark: driver y executors"
orden: 50
busqueda:
  - spark
  - driver
  - executor
  - workers
  - jobs stages tasks
plantilla: curso
---

## Explicación

El driver coordina el trabajo; los executors procesan particiones. Una acción puede originar jobs, stages separados por dependencias y tasks por partición.

## Ejemplo [1] · Observar una acción de Spark

```python
df = spark.table('orders')
print(df.count())
```

### Resultado

8; en un compute que exponga Spark UI se pueden inspeccionar los jobs y tasks.

## Para recordar

El driver coordina; los executors trabajan sobre particiones.

## Nota

El número de stages y tasks depende del plan y el compute.
