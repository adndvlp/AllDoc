---
titulo: elapsed y http_version
orden: 80
busqueda:
  - latencia
  - HTTP/2
  - tiempo
plantilla: curso
---

## Explicación

`elapsed` mide el tiempo hasta que se cierra la respuesta; `http_version` informa el protocolo de esa respuesta.

## Ejemplo [1] · Consultar metadatos temporales

```python probar
transport = httpx.MockTransport(lambda req: httpx.Response(200, stream=httpx.ByteStream(b"ok")))
with httpx.Client(transport=transport) as c:
    r = c.get(BASE)
    print(r.elapsed.total_seconds() >= 0, r.http_version)
```

En streaming lee elapsed después de cerrar; un mock no mide latencia de red.

### Resultado

`True HTTP/1.1` en la simulación.

## Para recordar

En streaming lee elapsed después de cerrar; un mock no mide latencia de red.
