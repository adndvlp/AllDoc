---
titulo: Unix Domain Sockets
orden: 30
busqueda:
  - uds
  - socket Unix
  - transporte
plantilla: curso
---

## Explicación

`uds` permite conectar a un servicio local mediante un socket Unix en lugar de TCP.

## Ejemplo [1] · Configurar un socket local

```python probar
with httpx.Client(transport=httpx.HTTPTransport(uds="/tmp/ventas.sock")) as c:
    print(c.is_closed)
```

Requiere un servicio HTTP escuchando en ese socket.

### Resultado

`False`; para hacer una petición debe existir el socket.

## Para recordar

Requiere un servicio HTTP escuchando en ese socket.
