---
titulo: Enums y register_enum
orden: 40
busqueda:
  - Enums y register_enum
  - Recuperar un estado como Enum
  - JSON y otros tipos PostgreSQL
plantilla: curso
---

## Explicación

Un enum PostgreSQL puede asociarse a una enumeración Python mediante `EnumInfo` y `register_enum`.

## Ejemplo [1] · Recuperar un estado como Enum

```python
from psycopg.types.enum import EnumInfo, register_enum
cur.execute("CREATE TYPE estado_demo AS ENUM ('nuevo','cerrado')")
info = EnumInfo.fetch(conn, "estado_demo")
register_enum(info, conn)
with conn.cursor() as c:
    c.execute("SELECT 'cerrado'::estado_demo")
    print(c.fetchone()[0].name)
```

Registrar el tipo en la conexión donde se utilizará.

### Resultado

`cerrado`.

## Para recordar

Registrar el tipo en la conexión donde se utilizará.

## Nota

Requiere permiso CREATE en el esquema; rollback elimina el tipo. Puede pasarse una clase Enum propia y un mapping.
