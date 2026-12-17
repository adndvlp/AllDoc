---
titulo: StreamError
orden: 70
busqueda:
  - stream error
  - response not read
plantilla: curso
---

## Explicación

Agrupa errores de uso de streams: StreamConsumed, StreamClosed, ResponseNotRead y RequestNotRead.

## Ejemplo [1] · Consultar la jerarquía

```python probar
print(issubclass(httpx.ResponseNotRead, httpx.StreamError))
```

Lee el cuerpo dentro del contexto de streaming cuando lo necesites.

### Resultado

`True`.

## Para recordar

Lee el cuerpo dentro del contexto de streaming cuando lo necesites.
