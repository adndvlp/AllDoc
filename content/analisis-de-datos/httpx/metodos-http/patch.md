---
titulo: PATCH
orden: 50
busqueda:
  - httpx.patch
  - actualizar
plantilla: curso
---

## Explicación

PATCH solicita una modificación parcial según el formato que acepta el servidor.

## Ejemplo [1] · Cambiar un estado

```python probar
with demo() as c:
    print(c.patch("/pedidos/2", json={"estado": "completed"}).json()["body"])
```

No asumas que todos los PATCH son idempotentes.

### Resultado

JSON con `estado: completed`.

## Para recordar

No asumas que todos los PATCH son idempotentes.
