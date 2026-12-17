---
titulo: Compatibilidad con Requests
orden: 10
busqueda:
  - requests vs httpx
  - migración
plantilla: curso
---

## Explicación

HTTPX y Requests comparten muchas convenciones, pero difieren en opciones, excepciones y soporte asíncrono.

## Ejemplo [1] · Migrar una consulta con parámetros

```python probar
with demo() as c:
    print(c.get("/pedidos", params={"limit": 1}).json()["items"][0]["id"])
```

No reemplaces el import sin revisar el comportamiento.

### Resultado

`1`.

## Para recordar

No reemplaces el import sin revisar el comportamiento.
