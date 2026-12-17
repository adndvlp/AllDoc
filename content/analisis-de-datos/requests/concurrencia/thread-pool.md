---
titulo: ThreadPoolExecutor
orden: 20
busqueda:
  - threads
  - concurrent futures
  - max_workers
plantilla: curso
---

## Explicación

ThreadPoolExecutor ejecuta tareas independientes en varios hilos. Limita trabajadores y conserva el manejo de excepciones.

## Ejemplo [1] · Consultar dos pedidos en paralelo

```python
from concurrent.futures import ThreadPoolExecutor
def fetch(i):
    r = requests.get(f"{BASE}/orders/{i}", timeout=5)
    r.raise_for_status()
    return r.json()["amount"]
with ThreadPoolExecutor(max_workers=2) as pool:
    print(list(pool.map(fetch, [101, 103])))
```

Evita compartir una Session mutable entre hilos sin coordinación. Ejecuta este ejemplo en Python local con soporte de hilos.

### Resultado

[800, 1200]; map conserva el orden de entrada.

## Para recordar

Evita compartir una Session mutable entre hilos sin coordinación.
