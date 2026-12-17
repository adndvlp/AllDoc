---
titulo: Pipelines declarativos
orden: 10
busqueda:
  - Pipelines declarativos
  - definir una vista materializada
  - pipelines declarativos
plantilla: curso
---

## Explicación

Spark Declarative Pipelines (SDP) define datasets y dependencias como funciones, delegando al motor la planificación del flujo batch/streaming. En Apache Spark se incorpora en 4.1.

## Ejemplo [1] · Definir una vista materializada

```python
from pyspark import pipelines as dp
from pyspark.sql import functions as F
@dp.materialized_view
def customer_totals():
    return spark.read.table("orders_input").groupBy("customer_id").agg(F.sum("amount").alias("total"))
```

### Resultado

Al ejecutar el pipeline, se publica customer_totals con una fila por cliente. Para los orders compartidos: 700,1000,900.

## Para recordar

Una función declarativa devuelve un DataFrame; no debe ejecutar acciones ni escrituras manuales.

## Nota

Ejemplo de módulo de pipeline, no notebook aislado; requiere proyecto SDP y tabla persistente orders_input con los datos compartidos. El entorno SDP proporciona spark.
