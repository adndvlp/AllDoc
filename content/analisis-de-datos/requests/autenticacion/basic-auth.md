---
titulo: Basic Auth y HTTPBasicAuth
orden: 40
busqueda:
  - auth tuple
  - basic auth
plantilla: curso
---

## Explicación

Basic Auth transmite usuario y contraseña codificados en base64. Requests acepta una tupla o HTTPBasicAuth.

## Ejemplo [1] · Acceder con usuario y contraseña

```python probar
from requests.auth import HTTPBasicAuth
r = requests.get(BASE + "/private", auth=HTTPBasicAuth("demo", "secret"), timeout=5)
print(r.status_code)
```

Base64 no cifra; requiere HTTPS en producción.

### Resultado

200\. auth=("demo", "secret") es equivalente en este caso.

## Para recordar

Base64 no cifra; requiere HTTPS en producción.
