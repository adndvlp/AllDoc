---
titulo: Thread safety
orden: 20
busqueda:
  - Thread safety
  - Procesar dos cursores de una sesión compartida
  - Concurrencia y cancelación
plantilla: curso
---

## Explicación

Las conexiones pueden compartirse entre hilos, pero los cursores no. Las operaciones de una misma conexión se serializan.

## Ejemplo [1] · Procesar dos cursores de una sesión compartida

```python
from concurrent.futures import ThreadPoolExecutor
def leer(n):
    with conn.cursor() as c:
        return c.execute("SELECT %s::int", (n,)).fetchone()[0]
with ThreadPoolExecutor(max_workers=2) as ex:
    print(list(ex.map(leer, [1,2])))
```

Usar cursores separados; una excepción de SQL afecta la transacción compartida.

### Resultado

`[1, 2]`; ambas consultas usan la misma transacción.

## Para recordar

Usar cursores separados; una excepción de SQL afecta la transacción compartida.
