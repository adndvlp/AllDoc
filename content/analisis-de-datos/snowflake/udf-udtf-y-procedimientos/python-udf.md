---
titulo: Python UDF
orden: 20
busqueda:
  - Python UDF
  - transformar texto con python
plantilla: curso
---

## Explicación

Una UDF Python ejecuta una función handler dentro de un runtime admitido por Snowflake.

## Ejemplo [1] · Transformar texto con Python

```sql
CREATE OR REPLACE FUNCTION DEMO_LABEL(s VARCHAR) RETURNS VARCHAR LANGUAGE PYTHON RUNTIME_VERSION='3.12' HANDLER='label' AS $$
def label(s):
    return s.upper() if s is not None else None
$$;
SELECT DEMO_LABEL('ana');
```

### Resultado

ANA.

## Para recordar

Elige runtime y dependencias soportados; evita acceso externo salvo integración autorizada.

## Nota

Requiere runtime 3.12 disponible y privilegios de creación.
