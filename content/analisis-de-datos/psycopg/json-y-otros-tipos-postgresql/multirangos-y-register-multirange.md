---
titulo: Multirangos y register_multirange
orden: 60
busqueda:
  - Multirangos y register_multirange
  - Consultar dos intervalos separados
  - JSON y otros tipos PostgreSQL
plantilla: curso
---

## Explicación

Un multirango contiene varios rangos. Los personalizados usan `MultirangeInfo` y `register_multirange`.

## Ejemplo [1] · Consultar dos intervalos separados

```python
from psycopg.types.multirange import Multirange
from psycopg.types.range import Range
r = Multirange([Range(1,3), Range(5,7)])
cur.execute("SELECT %s::int4multirange @> 4", (r,))
print(cur.fetchone())
```

PostgreSQL 14+ admite multirangos.

### Resultado

`(False,)`.

## Para recordar

PostgreSQL 14+ admite multirangos.
