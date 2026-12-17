---
titulo: HTTPAdapter y urllib3.Retry
orden: 30
busqueda:
  - adapter
  - mount
  - urllib3 Retry
plantilla: curso
---

## Explicación

HTTPAdapter configura el transporte de una sesión. Retry, de urllib3, define las condiciones de reintento automático.

## Ejemplo [1] · Recuperar un GET transitorio

```python probar
from requests.adapters import HTTPAdapter
from urllib3.util import Retry
retry = Retry(total=2, status_forcelist=[503], allowed_methods={"GET"})
with requests.Session() as s:
    s.mount(BASE, HTTPAdapter(max_retries=retry))
    r = s.get(BASE + "/flaky", params={"key": "adapter"}, timeout=5)
    r.raise_for_status()
    print(r.status_code)
```

Requests no reintenta códigos HTTP de forma predeterminada.

### Resultado

200; el adaptador repite el primer 503 si la clave es nueva.

## Para recordar

Requests no reintenta códigos HTTP de forma predeterminada.
