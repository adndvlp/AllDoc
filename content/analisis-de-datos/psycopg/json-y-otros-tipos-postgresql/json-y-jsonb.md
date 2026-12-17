---
titulo: Json y Jsonb
orden: 20
busqueda:
  - Json y Jsonb
  - Extraer una clave del documento
  - JSON y otros tipos PostgreSQL
plantilla: curso
---

## Explicación

Los wrappers `Json` y `Jsonb` indican cómo serializar un objeto Python como JSON o JSONB.

## Ejemplo [1] · Extraer una clave del documento

```python
from psycopg.types.json import Json
cur.execute("SELECT %s::json ->> 'canal'", (Json({"canal":"web"}),))
print(cur.fetchone())
```

Un dict no se interpreta automáticamente como JSON.

### Resultado

`('web',)`.

## Para recordar

Un dict no se interpreta automáticamente como JSON.
