---
titulo: Snowpark Python
orden: 10
busqueda:
  - Snowpark Python
  - Definición
  - abrir sesión y contar pedidos
plantilla: curso
---

## Explicación

Snowpark ofrece DataFrames y expresiones que se traducen en operaciones ejecutadas en Snowflake.

## Ejemplo [1] · Abrir sesión y contar pedidos

```python
from snowflake.snowpark import Session
session = Session.builder.config("connection_name", "alldoc").create()
try:
    print(session.table("ORDERS").count())
finally:
    session.close()
```

### Resultado

8\.

## Para recordar

No es pandas: una transformación Snowpark suele ser lazy, es decir, no ejecuta hasta una acción.

## Nota

Requiere conexión alldoc y paquete snowflake-snowpark-python.
