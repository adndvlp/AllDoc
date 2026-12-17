---
titulo: Adaptación personalizada
orden: 10
busqueda:
  - Definición
  - Consultar el registro de una conexión
  - Adaptación personalizada
plantilla: curso
---

## Explicación

La adaptación se configura mediante registros de dumpers (Python a PostgreSQL) y loaders (PostgreSQL a Python). Se pueden ajustar por cursor, conexión o globalmente.

## Ejemplo [1] · Consultar el registro de una conexión

```python
from psycopg.adapt import AdaptersMap
print(isinstance(conn.adapters, AdaptersMap))
```

Registrar en el contexto más pequeño que necesites.

### Resultado

`True`.

## Para recordar

Registrar en el contexto más pequeño que necesites.
