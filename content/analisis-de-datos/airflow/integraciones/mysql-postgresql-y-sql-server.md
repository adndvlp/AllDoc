---
titulo: MySQL, PostgreSQL y SQL Server
orden: 30
busqueda:
  - MySQL, PostgreSQL y SQL Server
  - Integraciones y providers
  - Consultar un motor MySQL
plantilla: curso
---

## Explicación

Los motores SQL usan providers y conexiones específicos, pero pueden compartir SQLExecuteQueryOperator.

## Ejemplo [1] · Consultar un motor MySQL

```python
from airflow.providers.common.sql.operators.sql import SQLExecuteQueryOperator
SQLExecuteQueryOperator(task_id="consulta_mysql", conn_id="ventas_mysql", sql="SELECT 1", do_xcom_push=True)
```

Para SQL Server usa una conexión MsSql y provider microsoft-mssql; para PostgreSQL, postgres.

### Resultado

Retorna una fila con 1 cuando MySQL está configurado.

## Para recordar

El SQL y las opciones de conexión dependen del motor.

## Nota

Instala el provider y registra la conexión correspondiente.
