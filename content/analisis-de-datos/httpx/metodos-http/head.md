---
titulo: HEAD
orden: 70
busqueda:
  - httpx.head
  - metadatos
plantilla: curso
---

## Explicación

HEAD solicita los encabezados que corresponderían a GET sin el cuerpo de respuesta.

## Ejemplo [1] · Consultar un total anunciado

```python probar
with demo() as c:
    r = c.head("/echo")
    print(r.headers["X-Total"], r.content)
```

No uses `.json()` en una respuesta HEAD vacía.

### Resultado

`4 b''`.

## Para recordar

No uses `.json()` en una respuesta HEAD vacía.
