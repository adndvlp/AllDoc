---
titulo: Diferencias de excepciones y sesiones
orden: 30
busqueda:
  - Session
  - Client
  - RequestException
  - AsyncClient
plantilla: curso
---

## Explicación

HTTPX usa `HTTPError`, `RequestError` y `HTTPStatusError`; Client corresponde funcionalmente a Session de Requests. HTTPX ofrece AsyncClient nativo.

## Ejemplo [1] · Manejar una respuesta no exitosa

```python probar
with demo() as c:
    try:
        c.get("/status/404").raise_for_status()
    except httpx.HTTPError:
        print("error HTTP")
```

Revisa los bloques except durante una migración.

### Resultado

`error HTTP`.

## Para recordar

Revisa los bloques except durante una migración.
