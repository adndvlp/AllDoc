---
titulo: mount y tamaño del pool
orden: 30
busqueda:
  - mount
  - pool_connections
  - pool_maxsize
  - pool_block
plantilla: curso
---

## Explicación

mount selecciona un adaptador por prefijo de URL. pool_connections controla pools conservados, pool_maxsize conexiones conservadas por pool, pool_block la espera cuando se agotan.

## Ejemplo [1] · Configurar un pool

```python probar
from requests.adapters import HTTPAdapter
with requests.Session() as s:
    adapter = HTTPAdapter(pool_connections=4, pool_maxsize=8, pool_block=True)
    s.mount(BASE, adapter)
    print(s.get_adapter(BASE + "/orders") is adapter)
```

pool_maxsize no limita conexiones simultáneas si pool_block=False.

### Resultado

True.

## Para recordar

pool_maxsize no limita conexiones simultáneas si pool_block=False.
