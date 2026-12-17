---
titulo: Concurrencia y asyncio
orden: 10
busqueda:
  - concurrencia
  - threadsafety
  - asyncio
plantilla: curso
---

## Explicación

Cada tarea concurrente debe usar su propia conexión o un préstamo exclusivo de un pool.

## Ejemplo [1] · Ejecutar dos lecturas en hilos

```python
from concurrent.futures import ThreadPoolExecutor
def nombre(key):
    with abrir() as cnx, cnx.cursor() as cur:
        cur.execute("SELECT name FROM customers WHERE customer_id=%s", (key,))
        return cur.fetchall()[0][0]
with ThreadPoolExecutor(max_workers=2) as ex:
    print(list(ex.map(nombre, [1,2])))
```

### Resultado

['Ana', 'Luis'].

## Para recordar

No compartas un cursor ni una conexión simultáneamente.
