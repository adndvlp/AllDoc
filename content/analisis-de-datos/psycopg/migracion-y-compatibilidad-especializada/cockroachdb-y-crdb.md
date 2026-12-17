---
titulo: CockroachDB y crdb
orden: 50
busqueda:
  - CockroachDB y crdb
  - Importar el adaptador de CockroachDB
  - Migración y compatibilidad especializada
plantilla: curso
---

## Explicación

`psycopg.crdb` ofrece clases de conexión y ajustes específicos para CockroachDB, que implementa parte del protocolo PostgreSQL.

## Ejemplo [1] · Importar el adaptador de CockroachDB

```python
from psycopg.crdb import connect
print(callable(connect))
```

No asumir compatibilidad completa con PostgreSQL.

### Resultado

`True` si el módulo está disponible.

## Para recordar

No asumir compatibilidad completa con PostgreSQL.

## Nota

Para consultar CockroachDB se requiere un servidor y DSN propios y revisar diferencias de funciones, tipos y transacciones. El dataset anterior se diseñó para PostgreSQL.
