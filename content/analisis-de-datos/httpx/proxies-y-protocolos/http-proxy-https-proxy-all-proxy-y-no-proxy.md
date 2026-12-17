---
titulo: HTTP_PROXY, HTTPS_PROXY, ALL_PROXY y NO_PROXY
orden: 20
busqueda:
  - proxy entorno
  - bypass
  - NO_PROXY
plantilla: curso
---

## Explicación

Las primeras tres variables definen proxies para esquemas concretos o para todos; NO_PROXY excluye destinos.

## Ejemplo [1] · Declarar configuración temporal

```python probar
import os
from unittest.mock import patch
with patch.dict(os.environ, {"HTTP_PROXY": "http://proxy.example:8080", "HTTPS_PROXY": "http://proxy.example:8080", "ALL_PROXY": "http://proxy.example:8080", "NO_PROXY": "localhost,127.0.0.1"}):
    with httpx.Client() as c:
        print(os.environ["NO_PROXY"])
```

Los valores solo se aplican cuando `trust_env=True`.

### Resultado

`localhost,127.0.0.1`; no se abre conexión.

## Para recordar

Los valores solo se aplican cuando `trust_env=True`.
