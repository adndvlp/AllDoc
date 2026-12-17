---
titulo: Python Connector
orden: 10
busqueda:
  - Python Connector
  - Definición
  - abrir conexión y consultar conteo
plantilla: curso
---

## Explicación

snowflake-connector-python conecta Python con una cuenta y ejecuta SQL mediante la API DB-API.

## Ejemplo [1] · Abrir conexión y consultar conteo

```python
import snowflake.connector
with snowflake.connector.connect(connection_name="alldoc") as conn:
    with conn.cursor() as cur:
        cur.execute("SELECT COUNT(*) FROM ORDERS")
        print(cur.fetchone())
```

### Resultado

(8,).

## Para recordar

El servidor ejecuta SQL; Python recibe los resultados.

## Nota

Configura la conexión indicada en Datos compartidos.
