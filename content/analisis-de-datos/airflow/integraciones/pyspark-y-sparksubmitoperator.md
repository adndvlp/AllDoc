---
titulo: PySpark y SparkSubmitOperator
orden: 80
busqueda:
  - PySpark y SparkSubmitOperator
  - Integraciones y providers
  - Enviar una aplicación de ventas
plantilla: curso
---

## Explicación

Airflow puede enviar una aplicación Spark a un motor de ejecución distribuido.

## Ejemplo [1] · Enviar una aplicación de ventas

```python
from airflow.providers.apache.spark.operators.spark_submit import SparkSubmitOperator
SparkSubmitOperator(task_id="spark_job", application="/opt/jobs/ventas.py", conn_id="spark_default")
```

Requiere provider apache-spark, spark-submit, script real y conexión al entorno Spark.

### Resultado

Se ejecuta el job y el estado refleja su resultado.

## Para recordar

Spark procesa los datos; el operator supervisa el job.
