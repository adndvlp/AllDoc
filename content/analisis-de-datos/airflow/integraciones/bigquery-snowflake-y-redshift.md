---
titulo: BigQuery, Snowflake y Redshift
orden: 50
busqueda:
  - BigQuery, Snowflake y Redshift
  - Integraciones y providers
  - Ejecutar una comprobación en Snowflake
plantilla: curso
---

## Explicación

Los warehouses ejecutan consultas y cargas dentro de sus propios motores; Airflow controla su secuencia y estado.

## Ejemplo [1] · Ejecutar una comprobación en Snowflake

```python
from airflow.providers.common.sql.operators.sql import SQLExecuteQueryOperator
SQLExecuteQueryOperator(task_id="warehouse", conn_id="snowflake_demo", sql="SELECT 1", do_xcom_push=True)
```

Requiere provider snowflake. BigQuery tiene BigQueryInsertJobOperator; Redshift dispone de operadores/hooks según conexión y API.

### Resultado

Una fila con 1 si la conexión funciona.

## Para recordar

Evita descargar tablas completas al worker para transformarlas si el motor puede hacerlo.
