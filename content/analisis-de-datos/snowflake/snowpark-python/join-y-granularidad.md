---
titulo: join y granularidad
orden: 50
busqueda:
  - join y granularidad
  - traer el nombre de un comprador
plantilla: curso
---

## Explicación

join combina DataFrames por claves o expresiones; sus cardinalidades son las mismas que en SQL.

## Ejemplo [1] · Traer el nombre de un comprador

```python
from snowflake.snowpark.functions import col
o = session.table("ORDERS").select("ORDER_ID","CUSTOMER_ID")
c = session.table("CUSTOMERS").select("CUSTOMER_ID","NAME")
o.join(c,"CUSTOMER_ID").filter(col("ORDER_ID")==101).select("ORDER_ID","NAME").show()
```

### Resultado

101, Ana.

## Para recordar

Selecciona columnas explícitamente para evitar nombres ambiguos.

## Nota

Requiere sesión abierta.
