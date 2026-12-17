---
titulo: Métodos HTTP
orden: 10
busqueda:
  - get
  - post
  - put
  - patch
  - delete
  - request
plantilla: curso
---

## Explicación

Los métodos indican qué operación deseas realizar sobre un recurso. HTTPX ofrece funciones directas (`httpx.get`, `httpx.post`, `httpx.put`, `httpx.patch`, `httpx.delete`, `httpx.head`, `httpx.options`, `httpx.request`) y métodos equivalentes de Client.

## Ejemplo [1] · Enviar una petición genérica

```python probar
with demo() as c:
    print(c.request("GET", "/pedidos/1").status_code)
```

El método y la URL identifican la operación.

### Resultado

`200`.

## Para recordar

El método y la URL identifican la operación.
