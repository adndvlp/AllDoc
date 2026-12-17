---
titulo: Registrar un rango personalizado
orden: 100
busqueda:
  - RangeInfo
  - MultirangeInfo
  - register_range
  - register_multirange
  - tipos de rango personalizados
plantilla: curso
---

## Explicación

`RangeInfo.fetch()` obtiene los metadatos de un rango PostgreSQL y `register_range()` instala su adaptación. `MultirangeInfo.fetch()` y `register_multirange()` hacen lo correspondiente para multirangos personalizados.

## Ejemplo [1] · Recuperar un rango de importes

```python
from psycopg.types.range import RangeInfo, register_range
cur.execute("CREATE TYPE importe_rango_demo AS RANGE (subtype=numeric)")
info = RangeInfo.fetch(conn, "importe_rango_demo")
register_range(info, conn)
with conn.cursor() as c:
    c.execute("SELECT '[10,20)'::importe_rango_demo")
    r = c.fetchone()[0]
    print(r.lower, r.upper, r.bounds)
```

El adaptador devuelve un objeto Range en lugar del texto de PostgreSQL.

### Resultado

`10 20 [)`.

## Para recordar

Registrar el tipo en la conexión antes de crear el cursor consumidor.

## Nota

Requiere permiso CREATE en el esquema de práctica. El rollback del envoltorio elimina los tipos creados.
