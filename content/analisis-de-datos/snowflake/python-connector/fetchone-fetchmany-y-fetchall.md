---
titulo: fetchone, fetchmany y fetchall
orden: 30
busqueda:
  - fetchone, fetchmany y fetchall
  - leer resultados por lotes
plantilla: curso
---

## Explicación

fetchone recupera una fila, fetchmany un lote y fetchall todas las filas restantes.

## Ejemplo [1] · Leer resultados por lotes

```python
import snowflake.connector
with snowflake.connector.connect(connection_name="alldoc") as conn:
    with conn.cursor() as cur:
        cur.execute("SELECT ORDER_ID FROM ORDERS ORDER BY ORDER_ID")
        print(cur.fetchmany(2))
        print(cur.fetchone())
```

### Resultado

[(101,), (102,)] y después (103,).

## Para recordar

Cada llamada avanza el cursor; evita fetchall para resultados que no caben en memoria.
