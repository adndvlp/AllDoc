---
titulo: Estados HTTP y validación
orden: 10
busqueda:
  - status codes
  - 2xx
  - 4xx
  - 5xx
plantilla: curso
---

## Explicación

Los estados HTTP distinguen respuestas informativas, exitosas, redirecciones y errores.

## Ejemplo [1] · Identificar éxito y error

```python probar
with demo() as c:
    print(c.get("/status/200").is_success)
    print(c.get("/status/503").is_error)
```

Un estado 200 no garantiza datos válidos para tu análisis.

### Resultado

`True` y `True`.

## Para recordar

Un estado 200 no garantiza datos válidos para tu análisis.
