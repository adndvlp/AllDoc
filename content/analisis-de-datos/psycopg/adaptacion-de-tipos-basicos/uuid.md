---
titulo: UUID
orden: 110
busqueda:
  - UUID
  - Recuperar un UUID
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

El tipo `uuid.UUID` se adapta directamente a UUID de PostgreSQL.

## Ejemplo [1] · Recuperar un UUID

```python
from uuid import UUID
u = UUID("00000000-0000-0000-0000-000000000001")
cur.execute("SELECT %s::uuid", (u,))
print(cur.fetchone()[0] == u)
```

No hace falta convertirlo en texto para transmitirlo.

### Resultado

`True`.

## Para recordar

No hace falta convertirlo en texto para transmitirlo.
