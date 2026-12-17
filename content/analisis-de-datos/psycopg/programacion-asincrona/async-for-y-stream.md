---
titulo: async for y stream
orden: 30
busqueda:
  - async for y stream
  - Iterar números de forma asíncrona
  - Programación asíncrona
plantilla: curso
---

## Explicación

`async for` consume filas de un cursor o stream asíncrono sin bloquear el event loop durante E/S.

## Ejemplo [1] · Iterar números de forma asíncrona

```python
import asyncio
async def main():
    async with await psycopg.AsyncConnection.connect(DSN) as c:
        async with c.cursor() as s:
            async for (n,) in s.stream("SELECT generate_series(1,3)"):
                print(n)
asyncio.run(main())
```

La conexión permanece ocupada por el stream hasta agotarlo o cerrarlo.

### Resultado

`1`, `2`, `3`, uno por línea.

## Para recordar

La conexión permanece ocupada por el stream hasta agotarlo o cerrarlo.
