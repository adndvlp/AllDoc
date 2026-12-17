---
titulo: MockTransport
orden: 20
busqueda:
  - mock handler
  - response falsa
  - offline
plantilla: curso
---

## Explicación

Recibe una función que transforma Request en Response, o que lanza errores de prueba.

## Ejemplo [1] · Simular un error de servidor

```python probar
def responder(req):
    assert req.method == "GET"
    return httpx.Response(503, json={"error": "temporal"})
with httpx.Client(transport=httpx.MockTransport(responder)) as c:
    print(c.get(BASE).status_code)
```

No simula automáticamente toda la semántica de red.

### Resultado

`503`.

## Para recordar

No simula automáticamente toda la semántica de red.
