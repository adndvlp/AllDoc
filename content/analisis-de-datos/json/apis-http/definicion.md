---
titulo: APIs HTTP
orden: 10
busqueda:
  - API
  - HTTP
  - requests
  - response.json
plantilla: curso
---

## Explicación

Muchas APIs entregan documentos JSON como respuestas HTTP. La biblioteca externa `requests` permite pedirlos y convertirlos en objetos Python.

## Ejemplo [1] · Simular una respuesta JSON

```python
from requests import Response
r = Response()
r.status_code = 200
r._content = b'{"total":3}'
print(r.json()["total"])
```

La respuesta simulada permite practicar sin internet. Ejecuta este ejemplo en un entorno con requests.

### Resultado

`3`.

## Para recordar

Revisa estado HTTP y formato de respuesta antes de confiar en los datos.

## Nota

Requiere `pip install requests`. Las respuestas simuladas usan `_content` solo para preparar la demostración.
