---
titulo: Concurrencia y cancelación
orden: 10
busqueda:
  - Definición
  - Ejecutar dos consultas independientes
  - Concurrencia y cancelación
plantilla: curso
---

## Explicación

Concurrencia significa que varias tareas o hilos realizan trabajo solapado. Una conexión serializa las operaciones que se envían por ella; para paralelismo de consultas se usan varias conexiones.

## Ejemplo [1] · Ejecutar dos consultas independientes

```python
from concurrent.futures import ThreadPoolExecutor
def consultar(id):
    with psycopg.connect(DSN) as c:
        return c.execute("SELECT nombre FROM clientes WHERE id=%s", (id,)).fetchone()[0]
with ThreadPoolExecutor(max_workers=2) as ex:
    print(list(ex.map(consultar, [1,2])))
```

Compartir conexión implica compartir transacción.

### Resultado

`['Ana', 'Luis']`.

## Para recordar

Compartir conexión implica compartir transacción.

## Nota

En producción, utilizar un pool limitado en vez de abrir conexiones ilimitadas.
