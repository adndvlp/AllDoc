---
titulo: min_size, max_size y resize
orden: 50
busqueda:
  - min_size, max_size y resize
  - Cambiar el tamaño del pool
  - Connection pools
plantilla: curso
---

## Explicación

Los límites determinan cuántas conexiones mantiene o puede crear el pool. resize ajusta el rango.

## Ejemplo [1] · Cambiar el tamaño del pool

```python
from psycopg_pool import ConnectionPool
with ConnectionPool(DSN, min_size=1, max_size=2, open=False) as pool:
    pool.resize(1, 3)
    print(pool.min_size, pool.max_size)
```

Dimensionar según capacidad del servidor, no solo según cantidad de solicitudes.

### Resultado

`1 3`.

## Para recordar

Dimensionar según capacidad del servidor, no solo según cantidad de solicitudes.
