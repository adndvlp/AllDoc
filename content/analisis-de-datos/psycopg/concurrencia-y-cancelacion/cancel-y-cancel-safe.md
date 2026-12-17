---
titulo: cancel y cancel_safe
orden: 50
busqueda:
  - cancel y cancel_safe
  - Cancelar una consulta larga en una sesión dedicada
  - Concurrencia y cancelación
plantilla: curso
---

## Explicación

`cancel()` solicita interrumpir una operación; `cancel_safe()` ofrece una vía más robusta y con timeout en versiones compatibles. La cancelación puede llegar después de que finalice la consulta.

## Ejemplo [1] · Cancelar una consulta larga en una sesión dedicada

```python
from threading import Timer
with psycopg.connect(DSN) as c:
    timer = Timer(0.5, c.cancel)
    timer.start()
    try:
        c.execute("SELECT pg_sleep(5)")
    except psycopg.errors.QueryCanceled:
        c.rollback()
        print("Consulta cancelada")
    finally:
        timer.cancel()
        timer.join()
```

Tras QueryCanceled, revertir la transacción si no se usa autocommit.

### Resultado

Normalmente `Consulta cancelada`; si la cancelación llega tarde o falla, no se garantiza ese resultado.

## Para recordar

Tras QueryCanceled, revertir la transacción si no se usa autocommit.

## Nota

`cancel_safe()` está disponible desde 3.2 y aprovecha las capacidades de libpq 17; en async se puede esperar con await. No cancelar una sesión que otra tarea use sin coordinación.
