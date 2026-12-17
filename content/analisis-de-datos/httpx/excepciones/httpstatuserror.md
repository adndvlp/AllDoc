---
titulo: HTTPStatusError
orden: 20
busqueda:
  - e.response
  - e.request
  - status error
plantilla: curso
---

## Explicación

Se genera al llamar `raise_for_status()` sobre una respuesta no 2xx. Incluye request y response.

## Ejemplo [1] · Inspeccionar un error HTTP

```python probar
with demo() as c:
    try:
        c.get("/status/403").raise_for_status()
    except httpx.HTTPStatusError as e:
        print(e.response.status_code, e.request.url.path)
```

No se genera automáticamente por un 404.

### Resultado

`403 /status/403`.

## Para recordar

No se genera automáticamente por un 404.
