---
titulo: Databricks
orden: 90
busqueda:
  - Databricks
  - Integraciones y providers
  - Ejecutar un job existente
plantilla: curso
---

## Explicación

El provider de Databricks inicia o supervisa jobs en un workspace.

## Ejemplo [1] · Ejecutar un job existente

```python
from airflow.providers.databricks.operators.databricks import DatabricksRunNowOperator
DatabricksRunNowOperator(task_id="job", databricks_conn_id="databricks_demo", job_id=123)
```

123 es un identificador de ejemplo; sustituye por un job autorizado real.

### Resultado

Se solicita una ejecución del job y se supervisa según configuración.

## Para recordar

Define permisos del job y usa una conexión con autenticación apropiada.
