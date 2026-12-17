---
titulo: request.extensions y response.extensions
orden: 20
busqueda:
  - http_version
  - reason_phrase
  - network_stream
plantilla: curso
---

## Explicación

Permiten acceder a información de bajo nivel como timeout, versión HTTP y metadatos específicos del transporte.

## Ejemplo [1] · Crear una respuesta con metadato de protocolo

```python probar
r = httpx.Response(200, extensions={"http_version": b"HTTP/2"})
print(r.http_version)
```

No todas las claves están presentes en todos los transportes.

### Resultado

`HTTP/2`; metadato simulado, no negociación real.

## Para recordar

No todas las claves están presentes en todos los transportes.
