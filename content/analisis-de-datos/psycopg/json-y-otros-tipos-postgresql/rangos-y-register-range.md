---
titulo: Rangos y register_range
orden: 50
busqueda:
  - Rangos y register_range
  - Enviar un rango entero
  - JSON y otros tipos PostgreSQL
plantilla: curso
---

## Explicación

Los rangos representan intervalos con límites abiertos o cerrados. Los tipos personalizados se registran con `RangeInfo` y `register_range`.

## Ejemplo [1] · Enviar un rango entero

```python
from psycopg.types.range import Range
cur.execute("SELECT %s::int4range @> 3", (Range(1,5,"[)"),))
print(cur.fetchone())
```

`[)` incluye el extremo inferior y excluye el superior.

### Resultado

`(True,)`.

## Para recordar

`[)` incluye el extremo inferior y excluye el superior.
