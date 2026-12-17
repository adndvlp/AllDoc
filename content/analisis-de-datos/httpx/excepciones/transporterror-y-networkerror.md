---
titulo: TransportError y NetworkError
orden: 40
busqueda:
  - network
  - conexión
  - escritura
  - lectura
plantilla: curso
---

## Explicación

TransportError agrupa fallos del transporte. NetworkError incluye ConnectError, ReadError, WriteError y CloseError.

## Ejemplo [1] · Comprobar la jerarquía

```python probar
print(issubclass(httpx.ConnectError, httpx.NetworkError))
print(issubclass(httpx.NetworkError, httpx.TransportError))
```

No asumas que todos los errores son transitorios.

### Resultado

`True` y `True`.

## Para recordar

No asumas que todos los errores son transitorios.
