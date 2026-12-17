---
titulo: RESPX
orden: 30
busqueda:
  - respx
  - mock routes
  - testing
plantilla: curso
---

## Explicación

Biblioteca externa para interceptar peticiones HTTPX y verificar rutas y llamadas mediante mocks.

## Ejemplo [1] · Simular una ruta con RESPX

```python
import respx
with respx.mock:
    ruta = respx.get(BASE + "/pedidos/1").mock(return_value=httpx.Response(200, json={"id": 1}))
    print(httpx.get(BASE + "/pedidos/1").json(), ruta.called)
```

Instala una versión compatible de `respx`. Instala RESPX en tu entorno Python local.

### Resultado

`{'id': 1} True`.

## Para recordar

Instala una versión compatible de `respx`.

## Nota

Requiere `python -m pip install respx`.
