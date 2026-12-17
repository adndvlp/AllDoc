---
titulo: write_pandas
orden: 50
busqueda:
  - write_pandas
  - cargar dos filas en una tabla aislada
plantilla: curso
---

## Explicación

write_pandas carga un DataFrame pandas en una tabla Snowflake usando archivos y carga administrada por el conector.

## Ejemplo [1] · Cargar dos filas en una tabla aislada

```python
import pandas as pd
import snowflake.connector
from snowflake.connector.pandas_tools import write_pandas
with snowflake.connector.connect(connection_name="alldoc") as conn:
    with conn.cursor() as cur:
        cur.execute("CREATE OR REPLACE TABLE DEMO_PD(ID NUMBER, AMOUNT NUMBER)")
    df = pd.DataFrame({"ID":[1,2], "AMOUNT":[10,20]})
    success, chunks, rows, output = write_pandas(conn, df, "DEMO_PD")
    print(success, rows)
```

### Resultado

True 2 si la carga termina correctamente.

## Para recordar

Revisa nombres, tipos, quoting, éxito y conteos; no sobrescribe por defecto.

## Nota

Requiere permisos de tabla y staging y dependencias pandas.
