---
titulo: aiter_bytes(), aiter_text() y aiter_lines()
orden: 20
busqueda:
  - async for
  - chunks
  - bytes
  - texto
plantilla: curso
---

## Explicación

Son las variantes asíncronas de los iteradores de bytes, texto y líneas.

## Ejemplo [1] · Contar bytes de un CSV

```python probar
async def main():
    async with demo_async() as c, c.stream("GET", "/csv") as r:
        total = 0
        async for bloque in r.aiter_bytes():
            total += len(bloque)
        print(total)
asyncio.run(main())
```

Elige el iterador según el formato del recurso.

### Resultado

`23` bytes.

## Para recordar

Elige el iterador según el formato del recurso.
