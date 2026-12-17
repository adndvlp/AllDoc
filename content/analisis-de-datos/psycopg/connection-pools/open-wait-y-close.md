---
titulo: open, wait y close
orden: 40
busqueda:
  - open, wait y close
  - Iniciar y cerrar explícitamente
  - Connection pools
plantilla: curso
---

## Explicación

`open()` inicia el pool, `wait()` espera que alcance su tamaño mínimo y `close()` detiene la entrega de conexiones.

## Ejemplo [1] · Iniciar y cerrar explícitamente

```python
from psycopg_pool import ConnectionPool
pool = ConnectionPool(DSN, min_size=1, open=False)
try:
    pool.open()
    pool.wait(timeout=10)
    print(pool.closed)
finally:
    pool.close()
print(pool.closed)
```

`open=False` evita depender del comportamiento predeterminado de apertura.

### Resultado

`False`, luego `True`, con servidor disponible.

## Para recordar

`open=False` evita depender del comportamiento predeterminado de apertura.
