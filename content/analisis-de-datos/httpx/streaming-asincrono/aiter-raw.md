---
titulo: aiter_raw()
orden: 30
busqueda:
  - raw async
  - compresión
plantilla: curso
---

## Explicación

Itera los bytes del cuerpo sin decodificar compresión HTTP.

## Ejemplo [1] · Leer bloques crudos

```python probar
class Bloques(httpx.AsyncByteStream):
    async def __aiter__(self):
        yield b"abc"
async def main():
    async with httpx.AsyncClient(transport=httpx.MockTransport(lambda req: httpx.Response(200, stream=Bloques()))) as c:
        async with c.stream("GET", BASE) as r:
            print([b async for b in r.aiter_raw()])
asyncio.run(main())
```

El stream debe estar abierto y no consumido.

### Resultado

`[b'abc']`.

## Para recordar

El stream debe estar abierto y no consumido.
