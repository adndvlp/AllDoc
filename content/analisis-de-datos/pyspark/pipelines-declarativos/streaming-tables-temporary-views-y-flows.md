---
titulo: Streaming tables, temporary views y flows
orden: 20
busqueda:
  - Streaming tables
  - temporary views y flows
  - definir una tabla incremental
  - pipelines declarativos
plantilla: curso
---

## Explicación

Una streaming table recibe flujos incrementales; una materialized view deriva de una consulta batch; una temporary_view organiza cálculos internos. Un flow define escritura hacia un destino.

## Ejemplo [1] · Definir una tabla incremental

```python
from pyspark import pipelines as dp
@dp.table
def incoming_orders():
    return spark.readStream.schema("id INT, amount INT").json(events_path)
```

### Resultado

El pipeline ingiere los registros nuevos del directorio events_path, si el origen está configurado.

## Para recordar

No confundas las APIs de Apache Spark con extensiones específicas de Databricks.

## Nota

En un proyecto SDP define events_path con la ruta accesible a los datos de prueba; no llamar start() en la función.
