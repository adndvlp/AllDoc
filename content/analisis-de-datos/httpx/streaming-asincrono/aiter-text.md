---
titulo: aiter_text()
orden: 50
busqueda:
  - aiter_text
  - async for
  - texto
plantilla: curso
---

## Explicación

Itera texto decodificado de una respuesta asíncrona.

## Ejemplo [1] · Leer texto de un CSV

```python probar
async def main():
    async with demo_async() as c, c.stream("GET", "/csv") as r:
        async for bloque in r.aiter_text():
            print(bloque.splitlines()[0])
asyncio.run(main())
```

Consume el stream dentro del contexto asíncrono.

### Resultado

`id,importe` con el mock.

## Para recordar

Consume el stream dentro del contexto asíncrono.
