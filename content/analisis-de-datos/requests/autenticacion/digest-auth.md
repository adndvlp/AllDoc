---
titulo: HTTPDigestAuth
orden: 50
busqueda:
  - digest
  - auth challenge
plantilla: curso
---

## Explicación

Digest usa un reto del servidor para construir la autenticación. Requests dispone de HTTPDigestAuth.

## Ejemplo [1] · Configurar autenticación Digest

```python probar
from requests.auth import HTTPDigestAuth
auth = HTTPDigestAuth("demo", "secret")
print(type(auth).__name__)
```

Requiere un servidor compatible; no es Basic Auth.

### Resultado

HTTPDigestAuth; no hay envío.

## Para recordar

Requiere un servidor compatible; no es Basic Auth.

## Nota

La demo no implementa el reto Digest.
