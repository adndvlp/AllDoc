---
titulo: group_by y agg
orden: 40
busqueda:
  - group_by y agg
  - calcular ventas por cliente
plantilla: curso
---

## Explicación

group_by forma grupos y agg aplica agregaciones usando funciones Snowpark.

## Ejemplo [1] · Calcular ventas por cliente

```python
from snowflake.snowpark.functions import col, sum as sf_sum
df = session.table("ORDERS").filter(col("STATUS")=="completed").group_by("CUSTOMER_ID").agg(sf_sum("AMOUNT").alias("TOTAL")).sort("CUSTOMER_ID")
df.show()
```

### Resultado

1:300,2:300,3:300,4:400.

## Para recordar

Se ejecuta en Snowflake, no necesita descargar filas primero.

## Nota

Requiere sesión abierta.
