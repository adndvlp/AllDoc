---
titulo: Python Stored Procedures
orden: 50
busqueda:
  - Python Stored Procedures
  - contar pedidos mediante snowpark
plantilla: curso
---

## Explicación

Un procedimiento Python usa un handler que recibe una sesión Snowpark y puede consultar o modificar objetos autorizados.

## Ejemplo [1] · Contar pedidos mediante Snowpark

```sql
CREATE OR REPLACE PROCEDURE DEMO_PY_COUNT() RETURNS NUMBER LANGUAGE PYTHON RUNTIME_VERSION='3.12' PACKAGES=('snowflake-snowpark-python') HANDLER='run' EXECUTE AS CALLER AS $$
def run(session):
    return session.table('ORDERS').count()
$$;
CALL DEMO_PY_COUNT();
```

### Resultado

8\.

## Para recordar

La sesión del handler la proporciona Snowflake; no abras otra conexión sin necesidad.

## Nota

Requiere runtime y paquete disponibles en la cuenta.
