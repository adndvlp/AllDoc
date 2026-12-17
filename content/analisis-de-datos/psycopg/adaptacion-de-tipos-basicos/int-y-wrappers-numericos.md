---
titulo: int y wrappers numéricos
orden: 20
busqueda:
  - int y wrappers numéricos
  - Forzar un INTEGER de 32 bits
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

Los enteros Python se adaptan a tipos enteros PostgreSQL según el valor; los wrappers como `Int4` fijan el tipo de parámetro.

## Ejemplo [1] · Forzar un INTEGER de 32 bits

```python
from psycopg.types.numeric import Int4
print(cur.execute("SELECT pg_typeof(%s)::text", (Int4(42),)).fetchone())
```

El tipo del parámetro no siempre es INTEGER.

### Resultado

`('integer',)`.

## Para recordar

El tipo del parámetro no siempre es INTEGER.

## Nota

También existen `Int2`, `Int8`, `IntNumeric`, `Float4` y `Float8`; respeta sus límites.
