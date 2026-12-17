---
titulo: next_request
orden: 30
busqueda:
  - redirect manual
  - next_request
plantilla: curso
---

## Explicación

Permite inspeccionar y enviar manualmente la petición que continuaría una redirección.

## Ejemplo [1] · Seguir un salto manualmente

```python probar
with demo() as c:
    r = c.get("/redirect")
    if r.next_request is not None:
        print(c.send(r.next_request).json()["id"])
```

Puede ser None cuando no hay redirección pendiente.

### Resultado

`1`.

## Para recordar

Puede ser None cuando no hay redirección pendiente.
