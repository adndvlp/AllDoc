---
titulo: Tracing
orden: 30
busqueda:
  - trace
  - httpcore events
  - debug red
plantilla: curso
---

## Explicación

La extensión trace permite observar eventos internos de httpcore cuando el transporte lo soporta.

## Ejemplo [1] · Registrar eventos de una conexión real

```python
def trace(name, info):
    print(name)
with httpx.Client() as c:
    req = c.build_request("GET", "https://example.com", extensions={"trace": trace})
    c.send(req)
```

Los eventos pueden variar; el callback asíncrono debe ser async. Ejecuta las trazas en Python local con acceso a Internet.

### Resultado

Nombres de eventos de red y protocolo; dependen de la conexión.

## Para recordar

Los eventos pueden variar; el callback asíncrono debe ser async.

## Nota

Requiere Internet; MockTransport no genera estos eventos.
