---
titulo: ASGITransport
orden: 50
busqueda:
  - ASGI
  - FastAPI
  - Starlette
  - pruebas
plantilla: curso
---

## Explicación

Conecta AsyncClient a una aplicación ASGI sin servidor de red.

## Ejemplo [1] · Consultar una aplicación ASGI mínima

```python probar
async def app(scope, receive, send):
    await send({"type": "http.response.start", "status": 200, "headers": []})
    await send({"type": "http.response.body", "body": b"ventas"})
async def main():
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as c:
        print((await c.get("/")).text)
asyncio.run(main())
```

HTTPX no ejecuta por sí solo los eventos lifespan de ASGI.

### Resultado

`ventas`.

## Para recordar

HTTPX no ejecuta por sí solo los eventos lifespan de ASGI.
