---
titulo: response.json() y errores HTTP
orden: 30
busqueda:
  - response.json
  - raise_for_status
  - HTTPError
  - JSONDecodeError
plantilla: curso
---

## Explicación

`response.json()` deserializa el cuerpo. Puede fallar si el cuerpo no es JSON, y puede devolver JSON aun cuando el estado HTTP indique un error.

## Ejemplo [1] · Distinguir estado y contenido

```python
from requests import Response, exceptions
r = Response()
r.status_code = 404
r._content = b'{"error":"Not found"}'
print(r.json()["error"])
try:
    r.raise_for_status()
except exceptions.HTTPError:
    print("Error HTTP")
```

El cuerpo es JSON válido, aunque la solicitud falló. Requiere requests en tu entorno de Python.

### Resultado

`Not found` y `Error HTTP`.

## Para recordar

`raise_for_status()` antes de procesar una respuesta de éxito esperada.

## Nota

`requests.exceptions.JSONDecodeError` identifica respuestas no interpretables como JSON.
