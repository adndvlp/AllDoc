---
titulo: raise_for_status()
orden: 40
busqueda:
  - validar respuesta
  - error HTTP
plantilla: curso
---

## Explicación

Lanza `HTTPStatusError` si la respuesta no es 2xx; requiere que la respuesta esté asociada con una petición.

## Ejemplo [1] · Detectar un 404

```python probar
with demo() as c:
    try:
        c.get("/pedidos/99").raise_for_status()
    except httpx.HTTPStatusError as e:
        print(e.response.status_code)
```

En HTTPX también lanza ante 3xx no seguidos.

### Resultado

`404`.

## Para recordar

En HTTPX también lanza ante 3xx no seguidos.
