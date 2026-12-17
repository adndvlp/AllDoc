---
titulo: requests.get()
orden: 20
busqueda:
  - GET
  - query params
  - timeout
  - status_code
plantilla: curso
---

## Explicación

`requests.get(url, params=..., timeout=...)` realiza una petición HTTP GET. `params` configura parámetros de consulta; `timeout` limita esperas de conexión y lectura.

## Ejemplo [1] · Consultar un endpoint de prueba

```python
import requests
r = requests.get("https://httpbin.org/get", params={"page": 1}, timeout=10)
r.raise_for_status()
print(r.json()["args"]["page"])
```

El servicio de prueba devuelve los parámetros recibidos. Ejecuta este ejemplo en un entorno con requests y acceso a internet.

### Resultado

`1` como texto, si el servicio está disponible.

## Para recordar

Una respuesta HTTP no garantiza éxito ni formato JSON.

## Nota

Requiere requests e internet. Endpoint externo; ejemplo no ejecutado en la revisión.
