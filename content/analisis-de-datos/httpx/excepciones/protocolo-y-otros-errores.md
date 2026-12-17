---
titulo: Protocolo y otros errores
orden: 50
busqueda:
  - ProtocolError
  - ProxyError
  - DecodingError
  - UnsupportedProtocol
plantilla: curso
---

## Explicación

ProtocolError agrupa LocalProtocolError y RemoteProtocolError; ProxyError y UnsupportedProtocol son errores de transporte; DecodingError y TooManyRedirects son RequestError.

## Ejemplo [1] · Identificar clases de error

```python probar
for cls in (httpx.RemoteProtocolError, httpx.ProxyError, httpx.DecodingError):
    print(cls.__name__, issubclass(cls, httpx.RequestError))
```

Registra la clase para distinguir una mala petición de un fallo remoto.

### Resultado

Las tres clases imprimen `True`.

## Para recordar

Registra la clase para distinguir una mala petición de un fallo remoto.
