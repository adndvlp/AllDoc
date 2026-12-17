---
titulo: verify, CA bundles y certifi
orden: 20
busqueda:
  - verify
  - certifi
  - CA bundle
plantilla: curso
---

## Explicación

verify=True valida certificados y nombre del servidor en HTTPS; verify también acepta la ruta de un bundle de autoridades de confianza.

## Ejemplo [1] · Consultar el bundle predeterminado

```python probar
from pathlib import Path
print(Path(requests.certs.where()).is_file())
```

verify=False desactiva la validación y permite ataques de intermediario.

### Resultado

True en una instalación normal; no se realiza una conexión TLS.

## Para recordar

verify=False desactiva la validación y permite ataques de intermediario.

## Nota

REQUESTS_CA_BUNDLE puede seleccionar otro bundle; CURL_CA_BUNDLE es alternativa cuando corresponde.
