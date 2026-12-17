---
titulo: TypeInfo y OID
orden: 50
busqueda:
  - TypeInfo y OID
  - Consultar un tipo del servidor
  - Adaptación personalizada
plantilla: curso
---

## Explicación

`TypeInfo` describe un tipo PostgreSQL, incluido su OID (identificador interno) y el OID de su arreglo.

## Ejemplo [1] · Consultar un tipo del servidor

```python
from psycopg.types import TypeInfo
info = TypeInfo.fetch(conn, "int4")
print(info.name, info.oid)
```

No fijar OID de tipos personalizados entre servidores.

### Resultado

`int4 23`.

## Para recordar

No fijar OID de tipos personalizados entre servidores.
