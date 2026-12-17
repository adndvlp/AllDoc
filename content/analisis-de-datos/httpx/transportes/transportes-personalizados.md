---
titulo: Transportes personalizados
orden: 60
busqueda:
  - BaseTransport
  - AsyncBaseTransport
  - custom transport
plantilla: curso
---

## Explicación

Subclasifica BaseTransport o AsyncBaseTransport para implementar `handle_request` o `handle_async_request`.

## Ejemplo [1] · Devolver una respuesta fija

```python probar
class Fijo(httpx.BaseTransport):
    def handle_request(self, request):
        return httpx.Response(200, json={"ok": True})
with httpx.Client(transport=Fijo()) as c:
    print(c.get(BASE).json())
```

Si delegas a otro transporte, implementa su cierre también.

### Resultado

`{'ok': True}`.

## Para recordar

Si delegas a otro transporte, implementa su cierre también.
