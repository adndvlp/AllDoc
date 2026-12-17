---
titulo: allowed_methods y status_forcelist
orden: 50
busqueda:
  - retry GET
  - status forcelist
plantilla: curso
---

## Explicación

allowed_methods limita métodos que pueden reintentarse según el tipo de fallo; status_forcelist indica códigos HTTP elegidos.

## Ejemplo [1] · Seleccionar métodos y estados

```python probar
from urllib3.util import Retry
retry = Retry(total=3, allowed_methods={"GET", "HEAD"}, status_forcelist=[429, 502, 503, 504])
print("POST" in retry.allowed_methods, 503 in retry.status_forcelist)
```

Una escritura puede haberse aplicado aunque el cliente no reciba respuesta.

### Resultado

False True.

## Para recordar

Una escritura puede haberse aplicado aunque el cliente no reciba respuesta.
