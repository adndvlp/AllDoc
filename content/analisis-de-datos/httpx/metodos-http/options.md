---
titulo: OPTIONS
orden: 80
busqueda:
  - httpx.options
  - Allow
plantilla: curso
---

## Explicación

OPTIONS solicita las opciones de comunicación disponibles para un recurso.

## Ejemplo [1] · Consultar métodos permitidos

```python probar
with demo() as c:
    print(c.options("/echo").headers["Allow"])
```

El servidor puede anunciar métodos en `Allow`.

### Resultado

`GET, POST, OPTIONS`.

## Para recordar

El servidor puede anunciar métodos en `Allow`.
