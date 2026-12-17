---
titulo: Agotamiento de reintentos
orden: 70
busqueda:
  - RetryError
  - raise_on_status
plantilla: curso
---

## Explicación

Cuando se agotan reintentos por estado HTTP, el adaptador puede lanzar RetryError; con raise_on_status=False entrega la última respuesta.

## Ejemplo [1] · Obtener el último 503

```python probar
from requests.adapters import HTTPAdapter
from urllib3.util import Retry
with requests.Session() as s:
    retry = Retry(total=1, status_forcelist=[503], raise_on_status=False)
    s.mount(BASE, HTTPAdapter(max_retries=retry))
    r = s.get(BASE + "/status/503", timeout=5)
    print(r.status_code)
```

Comprueba siempre el estado final.

### Resultado

503 después de dos intentos.

## Para recordar

Comprueba siempre el estado final.
