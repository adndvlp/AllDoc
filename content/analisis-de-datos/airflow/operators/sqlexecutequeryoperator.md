---
titulo: SQLExecuteQueryOperator
orden: 50
busqueda:
  - SQLExecuteQueryOperator
  - Operators
  - Consultar un valor de prueba
plantilla: curso
---

## Explicación

Ejecuta SQL contra una conexión configurada mediante el provider de base de datos.

## Ejemplo [1] · Consultar un valor de prueba

```python
from airflow.providers.common.sql.operators.sql import SQLExecuteQueryOperator
SQLExecuteQueryOperator(task_id="consulta", conn_id="ventas_pg", sql="SELECT 2 + 3 AS total", do_xcom_push=True)
```

No necesita una tabla, pero sí conexión real.

### Resultado

La consulta devuelve una fila con 5 si PostgreSQL está disponible.

## Para recordar

conn_id identifica la conexión; la consulta se ejecuta en el motor externo.

## Nota

Instala provider postgres y crea ventas_pg en Connections.
