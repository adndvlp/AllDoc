---
titulo: Streaming asíncrono
orden: 10
busqueda:
  - async stream
  - aiter
  - descargar async
plantilla: curso
---

## Explicación

Los métodos de streaming asíncronos entregan bloques con `async for` y mantienen abierta la respuesta con `async with`.

## Ejemplo [1] · Leer líneas asíncronamente

```python probar
async def main():
    async with demo_async() as c, c.stream("GET", "/ndjson") as r:
        async for linea in r.aiter_lines():
            print(json.loads(linea)["id"])
asyncio.run(main())
```

No olvides cerrar las respuestas si usas streaming manual.

### Resultado

`1` y `3`.

## Para recordar

No olvides cerrar las respuestas si usas streaming manual.
