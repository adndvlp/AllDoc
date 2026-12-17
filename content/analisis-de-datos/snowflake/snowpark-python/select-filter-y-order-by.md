---
titulo: select, filter y order_by
orden: 30
busqueda:
  - select, filter y order_by
  - obtener pedidos grandes
plantilla: curso
---

## Explicación

Estas operaciones proyectan, filtran y ordenan un DataFrame Snowpark mediante expresiones de columna.

## Ejemplo [1] · Obtener pedidos grandes

```python
from snowflake.snowpark.functions import col
df = session.table("ORDERS").filter((col("STATUS")=="completed") & (col("AMOUNT")>200)).select("ORDER_ID","AMOUNT").sort("ORDER_ID")
df.show()
```

### Resultado

103:300 y 107:400.

## Para recordar

Usa col para referenciar columnas; filter no equivale a filtrar una lista local.

## Nota

Requiere sesión abierta.
