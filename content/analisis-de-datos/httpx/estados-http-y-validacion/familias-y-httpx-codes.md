---
titulo: Familias y httpx.codes
orden: 20
busqueda:
  - OK
  - NOT_FOUND
  - "429"
  - "500"
  - "401"
  - "403"
plantilla: curso
---

## Explicación

Los códigos 1xx informan, 2xx indican éxito, 3xx redirección u otro estado de esa familia, 4xx problemas del cliente y 5xx del servidor. `httpx.codes` da nombres a códigos comunes.

## Ejemplo [1] · Comparar un código por nombre

```python probar
with demo() as c:
    r = c.get("/pedidos/99")
    print(r.status_code == httpx.codes.NOT_FOUND)
```

401 y 403 no significan necesariamente lo mismo: autenticación frente a autorización.

### Resultado

`True`.

## Para recordar

401 y 403 no significan necesariamente lo mismo: autenticación frente a autorización.
