---
titulo: Airflow
orden: 60
busqueda:
  - Airflow
  - programar una comprobación de pedidos
plantilla: curso
---

## Explicación

Airflow orquesta tareas y dependencias; puede ejecutar SQL de Snowflake mediante providers y conexiones configuradas.

## Ejemplo [1] · Programar una comprobación de pedidos

```python
from airflow.providers.common.sql.operators.sql import SQLExecuteQueryOperator
check = SQLExecuteQueryOperator(
    task_id="check_orders", conn_id="snowflake_alldoc",
    sql="SELECT COUNT(*) FROM ALLDOC_LAB.PRACTICE.ORDERS"
)
```

### Resultado

Dentro de un DAG válido, la task ejecuta el conteo 8 y su estado refleja éxito o fallo.

## Para recordar

Airflow coordina; Snowflake procesa los datos. Evita reintentos de DML no idempotente.

## Nota

Requiere Airflow, provider Snowflake/common SQL y una conexión configurada; este fragmento es una tarea, no un DAG completo.
