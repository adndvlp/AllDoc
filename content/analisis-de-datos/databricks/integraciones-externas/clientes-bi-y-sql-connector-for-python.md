---
titulo: Clientes BI y SQL Connector for Python
orden: 50
busqueda:
  - SQL connector
  - JDBC
  - ODBC
  - Python
  - Looker
plantilla: curso
---

## Explicación

Power BI, Tableau y Looker pueden usar conectores compatibles; SQL Connector for Python ejecuta consultas en un warehouse. JDBC/ODBC ofrecen interfaces estándar para otros clientes.

## Ejemplo [1] · Consultar desde Python externo

```python
import os
from databricks import sql
with sql.connect(server_hostname=os.environ['DATABRICKS_SERVER_HOSTNAME'],http_path=os.environ['DATABRICKS_HTTP_PATH'],access_token=os.environ['DATABRICKS_TOKEN']) as conn:
    with conn.cursor() as cur:
        cur.execute('SELECT 1 AS prueba')
        print(cur.fetchone()[0])
```

### Resultado

1, si el warehouse y credenciales son válidos.

## Para recordar

Usa el conector SQL para consultas; no es una sesión Spark distribuida.

## Nota

Requiere databricks-sql-connector; el ejemplo usa un token autorizado vía entorno, prefiere OAuth para producción.
