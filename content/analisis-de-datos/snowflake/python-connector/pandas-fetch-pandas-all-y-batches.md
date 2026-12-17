---
titulo: "Pandas: fetch_pandas_all y batches"
orden: 40
busqueda:
  - "Pandas: fetch_pandas_all y batches"
  - llevar un resumen a pandas
plantilla: curso
---

## Explicación

El conector puede convertir resultados a pandas mediante fetch_pandas_all o iterar DataFrames con fetch_pandas_batches.

## Ejemplo [1] · Llevar un resumen a pandas

```python
import snowflake.connector
with snowflake.connector.connect(connection_name="alldoc") as conn:
    with conn.cursor() as cur:
        cur.execute("SELECT CUSTOMER_ID,SUM(AMOUNT) AS TOTAL FROM ORDERS WHERE STATUS='completed' GROUP BY 1 ORDER BY 1")
        df = cur.fetch_pandas_all()
        print(df.shape)
```

### Resultado

(4, 2), con columnas CUSTOMER_ID y TOTAL.

## Para recordar

El procesamiento pandas es local y consume memoria del cliente.

## Nota

Instala el extra pandas del conector.
