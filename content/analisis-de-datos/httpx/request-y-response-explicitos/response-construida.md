---
titulo: Response construida
orden: 40
busqueda:
  - Response
  - mock
  - status
  - json
plantilla: curso
---

## Explicación

`httpx.Response` permite crear una respuesta artificial con estado, headers y contenido.

## Ejemplo [1] · Construir una respuesta de prueba

```python probar
req = httpx.Request("GET", BASE)
r = httpx.Response(200, json={"total": 4}, request=req)
print(r.raise_for_status().json())
```

Asocia una Request si necesitas usar raise_for_status o response.request.

### Resultado

`{'total': 4}`.

## Para recordar

Asocia una Request si necesitas usar raise_for_status o response.request.
