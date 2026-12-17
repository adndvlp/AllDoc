---
titulo: send()
orden: 30
busqueda:
  - client.send
  - stream
  - request preparado
plantilla: curso
---

## Explicación

Envía una petición ya construida; no vuelve a combinar todos los ajustes como build_request.

## Ejemplo [1] · Enviar una petición preparada

```python probar
with demo() as c:
    req = c.build_request("GET", "/pedidos/1")
    r = c.send(req)
    print(r.json()["id"])
```

Para enviar manualmente con streaming, cierra la respuesta.

### Resultado

`1`.

## Para recordar

Para enviar manualmente con streaming, cierra la respuesta.
