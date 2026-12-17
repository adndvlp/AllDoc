---
titulo: save_as_table y modos de escritura
orden: 70
busqueda:
  - save_as_table y modos de escritura
  - guardar un modelo de completados
plantilla: curso
---

## Explicación

DataFrame.write.save_as_table persiste resultados en Snowflake; mode determina si reemplaza, agrega o rechaza la existencia del destino.

## Ejemplo [1] · Guardar un modelo de completados

```python
from snowflake.snowpark.functions import col
session.table("ORDERS").filter(col("STATUS")=="completed").write.mode("overwrite").save_as_table("DEMO_SP_DONE")
print(session.table("DEMO_SP_DONE").count())
```

### Resultado

6 filas.

## Para recordar

overwrite puede sustituir datos: utiliza tablas de laboratorio.

## Nota

Requiere sesión abierta y permiso de escritura.
