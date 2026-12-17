---
titulo: JSON y otros tipos PostgreSQL
orden: 10
busqueda:
  - Definición
  - Enviar un documento JSONB
  - JSON y otros tipos PostgreSQL
plantilla: curso
---

## Explicación

Psycopg también adapta tipos específicos de PostgreSQL. Algunos necesitan envoltorios o registrar metadatos del tipo en la conexión.

## Ejemplo [1] · Enviar un documento JSONB

```python
from psycopg.types.json import Jsonb
cur.execute("SELECT %s::jsonb", (Jsonb({"canal":"web"}),))
print(cur.fetchone()[0])
```

No todos los objetos Python se adaptan de forma automática.

### Resultado

`{'canal': 'web'}`.

## Para recordar

No todos los objetos Python se adaptan de forma automática.
