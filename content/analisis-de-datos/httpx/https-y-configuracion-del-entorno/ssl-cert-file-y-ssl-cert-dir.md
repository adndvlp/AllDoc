---
titulo: SSL_CERT_FILE y SSL_CERT_DIR
orden: 50
busqueda:
  - SSL_CERT_FILE
  - SSL_CERT_DIR
  - CA bundle
plantilla: curso
---

## Explicación

Permiten señalar un archivo de CA o un directorio preparado para OpenSSL cuando se confía en el entorno.

## Ejemplo [1] · Configurar un archivo CA temporalmente

```python probar
import os, ssl
from unittest.mock import patch
import certifi
with patch.dict(os.environ, {"SSL_CERT_FILE": certifi.where()}):
    with httpx.Client(trust_env=True) as c:
        print(os.path.isfile(os.environ["SSL_CERT_FILE"]))
```

No configures rutas inventadas en un entorno de producción.

### Resultado

`True`; solo se configura el cliente.

## Para recordar

No configures rutas inventadas en un entorno de producción.

## Nota

certifi es una dependencia de HTTPX. SSL_CERT_DIR requiere un directorio con enlaces hash de OpenSSL.
