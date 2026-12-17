---
titulo: build_request()
orden: 20
busqueda:
  - client.build_request
  - preparar request
plantilla: curso
---

## Explicación

Construye una petición aplicando la URL base y configuración compartida del cliente.

## Ejemplo [1] · Preparar una consulta con filtro

```python probar
with demo(params={"limit": 2}) as c:
    req = c.build_request("GET", "/pedidos", params={"estado": "completed"})
    print(req.url.params["limit"], req.url.params["estado"])
```

Es preferible a Request directo si necesitas heredar los ajustes del cliente.

### Resultado

`2 completed`.

## Para recordar

Es preferible a Request directo si necesitas heredar los ajustes del cliente.
